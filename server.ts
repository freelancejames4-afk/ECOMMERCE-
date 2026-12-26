import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import { createServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Modality } from '@google/genai';
import type { LiveServerMessage } from '@google/genai';
import { WebSocketServer, WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Dedicated module-scope Live API client (BidiGenerateContent requires v1beta)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ALLOWED_TARGET_LANGS = new Set([
  'en',
  'nl',
  'de',
  'fr',
  'es',
  'it',
  'pt',
  'pl',
  'sv',
  'da',
  'nb',
  'ja',
  'zh',
  'ar',
]);

const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);

interface StartMessage {
  type: 'start';
  targetLanguageCode?: string;
  voiceName?: string;
}

interface AudioMessage {
  type: 'audio';
  data?: string;
}

interface StopMessage {
  type: 'stop';
}

type ClientMessage = StartMessage | AudioMessage | StopMessage;

interface LiveSessionHandle {
  sendRealtimeInput: (params: { audio: { data: string; mimeType: string } }) => void;
  close: () => void;
}

function safeSend(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: '/ws/live-translate' });

  wss.on('connection', (clientWs: WebSocket) => {
    let session: LiveSessionHandle | null = null;
    let isClosed = false;
    let isStarting = false;

    const closeLiveSession = (): void => {
      if (session) {
        try {
          session.close();
        } catch {
          // Ignore close errors if already disconnected
        }
        session = null;
      }
    };

    clientWs.on('message', async (rawData) => {
      let msg: ClientMessage;
      try {
        msg = JSON.parse(rawData.toString()) as ClientMessage;
      } catch {
        safeSend(clientWs, { type: 'error', message: 'Invalid message format.' });
        return;
      }

      if (msg.type === 'stop') {
        closeLiveSession();
        safeSend(clientWs, { type: 'stopped' });
        return;
      }

      if (msg.type === 'start') {
        if (isStarting) return;
        closeLiveSession();

        if (!process.env.GEMINI_API_KEY) {
          safeSend(clientWs, {
            type: 'error',
            message: 'Missing server API key configuration.',
          });
          return;
        }

        const requestedLang = String(msg.targetLanguageCode || 'en').toLowerCase().trim();
        const targetLanguageCode = ALLOWED_TARGET_LANGS.has(requestedLang)
          ? requestedLang
          : 'en';

        const requestedVoice = String(msg.voiceName || '').trim();
        const voiceName = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : '';

        isStarting = true;

        try {
          const config: Record<string, unknown> = {
            responseModalities: [Modality.AUDIO],
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            translationConfig: {
              targetLanguageCode,
              echoTargetLanguage: false,
            },
          };

          if (voiceName) {
            config.speechConfig = {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName },
              },
            };
          }

          const connectedSession = await liveAi.live.connect({
            model: 'gemini-4-live-translate',
            config: config as never,
            callbacks: {
              onmessage: (message: LiveServerMessage) => {
                if (isClosed) return;
                const content = message.serverContent;
                if (content?.inputTranscription?.text) {
                  safeSend(clientWs, {
                    type: 'inputTranscript',
                    text: content.inputTranscription.text,
                  });
                }
                if (content?.outputTranscription?.text) {
                  safeSend(clientWs, {
                    type: 'outputTranscript',
                    text: content.outputTranscription.text,
                  });
                }
                if (content?.interrupted) {
                  safeSend(clientWs, { type: 'interrupted' });
                }
                for (const part of content?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data) {
                    safeSend(clientWs, {
                      type: 'audio',
                      data: part.inlineData.data,
                    });
                  }
                }
              },
              onerror: (event: ErrorEvent) => {
                if (isClosed) return;
                safeSend(clientWs, {
                  type: 'error',
                  message: event?.message || 'Live translation stream error.',
                });
              },
              onclose: () => {
                session = null;
                if (!isClosed) {
                  safeSend(clientWs, { type: 'stopped' });
                }
              },
            },
          });

          if (isClosed) {
            connectedSession.close();
            return;
          }

          session = connectedSession as LiveSessionHandle;
          safeSend(clientWs, { type: 'ready', targetLanguageCode });
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Unable to connect to live translation.';
          safeSend(clientWs, { type: 'error', message });
        } finally {
          isStarting = false;
        }
        return;
      }

      if (msg.type === 'audio' && typeof msg.data === 'string' && msg.data.length > 0) {
        if (!session) return;
        try {
          session.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } catch (err) {
          const message =
            err instanceof Error ? err.message : 'Failed to stream audio chunk.';
          safeSend(clientWs, { type: 'error', message });
        }
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      closeLiveSession();
    });

    clientWs.on('error', () => {
      isClosed = true;
      closeLiveSession();
    });
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
