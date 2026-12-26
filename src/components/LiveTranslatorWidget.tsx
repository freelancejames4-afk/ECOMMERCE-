import { useCallback, useEffect, useRef, useState } from 'react';
import { Languages, Mic, Square, X } from 'lucide-react';
import type { CopyDictionary, Lang } from '../config/translations';

interface LiveTranslatorWidgetProps {
  dict: CopyDictionary;
  lang: Lang;
}

type SessionState = 'idle' | 'connecting' | 'live';

const TARGET_LANGUAGES = [
  { code: 'nl', label: 'Nederlands (NL)' },
  { code: 'en', label: 'English (EN)' },
  { code: 'de', label: 'Deutsch (DE)' },
  { code: 'fr', label: 'Français (FR)' },
  { code: 'es', label: 'Español (ES)' },
  { code: 'it', label: 'Italiano (IT)' },
  { code: 'pt', label: 'Português (PT)' },
  { code: 'pl', label: 'Polski (PL)' },
  { code: 'sv', label: 'Svenska (SV)' },
  { code: 'da', label: 'Dansk (DA)' },
  { code: 'nb', label: 'Norsk (NB)' },
  { code: 'ja', label: '日本語 (JA)' },
  { code: 'zh', label: '中文 (ZH)' },
  { code: 'ar', label: 'العربية (AR)' },
];

const PRESET_VOICES = [
  { id: '', labelKey: 'mirror' as const },
  { id: 'Kore', label: 'Kore' },
  { id: 'Zephyr', label: 'Zephyr' },
  { id: 'Puck', label: 'Puck' },
  { id: 'Charon', label: 'Charon' },
  { id: 'Fenrir', label: 'Fenrir' },
];

function resampleTo16k(input: Float32Array, sourceRate: number): Float32Array {
  if (sourceRate === 16000) return input;
  const ratio = sourceRate / 16000;
  const outputLength = Math.floor(input.length / ratio);
  const result = new Float32Array(outputLength);
  for (let i = 0; i < outputLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(Math.floor((i + 1) * ratio), input.length);
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += input[j];
      count++;
    }
    result[i] = count > 0 ? sum / count : 0;
  }
  return result;
}

function pcmFloatToBase64(floatData: Float32Array): string {
  const pcm16 = new Int16Array(floatData.length);
  for (let i = 0; i < floatData.length; i++) {
    const clamped = Math.max(-1, Math.min(1, floatData[i]));
    pcm16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToFloat32Pcm(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(new ArrayBuffer(sampleCount * 4));
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 0x8000;
  }
  return float32;
}

export function LiveTranslatorWidget({ dict, lang }: LiveTranslatorWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [targetLang, setTargetLang] = useState<string>(lang === 'en' ? 'nl' : 'en');
  const [voiceName, setVoiceName] = useState<string>('');
  const [sessionState, setSessionState] = useState<SessionState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [inputTranscript, setInputTranscript] = useState<string>('');
  const [outputTranscript, setOutputTranscript] = useState<string>('');

  // Refs prevent stale closures inside WebSocket and audio callbacks
  const wsRef = useRef<WebSocket | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const isStreamingRef = useRef(false);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);

  const clearAudioQueue = useCallback(() => {
    activeSourcesRef.current.forEach((node) => {
      try {
        node.stop();
      } catch {
        // Ignore already stopped sources
      }
    });
    activeSourcesRef.current = [];
    nextStartTimeRef.current = 0;
  }, []);

  const stopSession = useCallback(() => {
    isStreamingRef.current = false;

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      processorRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      sourceNodeRef.current = null;
    }

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }

    if (inputCtxRef.current) {
      void inputCtxRef.current.close().catch(() => undefined);
      inputCtxRef.current = null;
    }

    clearAudioQueue();

    if (outputCtxRef.current) {
      void outputCtxRef.current.close().catch(() => undefined);
      outputCtxRef.current = null;
    }

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      if (ws.readyState === WebSocket.OPEN) {
        try {
          ws.send(JSON.stringify({ type: 'stop' }));
        } catch {
          // Ignore send failure on closing
        }
      }
      try {
        ws.close();
      } catch {
        // Ignore close errors
      }
    }

    setSessionState('idle');
  }, [clearAudioQueue]);

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, [stopSession]);

  const scheduleAudioChunk = useCallback((base64Data: string) => {
    const outputCtx = outputCtxRef.current;
    if (!outputCtx) return;

    const pcmSamples = base64ToFloat32Pcm(base64Data);
    if (pcmSamples.length === 0) return;

    const audioBuffer = outputCtx.createBuffer(1, pcmSamples.length, 24000);
    audioBuffer.copyToChannel(pcmSamples, 0);

    const bufferSource = outputCtx.createBufferSource();
    bufferSource.buffer = audioBuffer;
    bufferSource.connect(outputCtx.destination);

    const now = outputCtx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    bufferSource.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;

    activeSourcesRef.current.push(bufferSource);
    bufferSource.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((n) => n !== bufferSource);
    };
  }, []);

  const startSession = async () => {
    if (sessionState !== 'idle') return;
    setErrorMessage('');
    setInputTranscript('');
    setOutputTranscript('');
    setSessionState('connecting');

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setErrorMessage(dict.translator.micDenied);
      setSessionState('idle');
      return;
    }

    micStreamRef.current = stream;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const inputCtx = new AudioCtx({ sampleRate: 16000 });
    const outputCtx = new AudioCtx({ sampleRate: 24000 });
    inputCtxRef.current = inputCtx;
    outputCtxRef.current = outputCtx;

    await inputCtx.resume().catch(() => undefined);
    await outputCtx.resume().catch(() => undefined);

    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${wsProtocol}//${window.location.host}/ws/live-translate`);
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: 'start',
          targetLanguageCode: targetLang,
          voiceName: voiceName || undefined,
        })
      );
    };

    ws.onmessage = (event) => {
      let msg: {
        type?: string;
        data?: string;
        text?: string;
        message?: string;
      };
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }

      if (msg.type === 'ready') {
        isStreamingRef.current = true;
        setSessionState('live');

        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        sourceNodeRef.current = source;
        processorRef.current = processor;

        processor.onaudioprocess = (audioEvent) => {
          if (!isStreamingRef.current) return;
          const activeWs = wsRef.current;
          if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;

          const channelData = audioEvent.inputBuffer.getChannelData(0);
          const samples16k = resampleTo16k(channelData, inputCtx.sampleRate);
          const base64Audio = pcmFloatToBase64(samples16k);
          activeWs.send(JSON.stringify({ type: 'audio', data: base64Audio }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
        return;
      }

      if (msg.type === 'audio' && msg.data) {
        scheduleAudioChunk(msg.data);
        return;
      }

      if (msg.type === 'interrupted') {
        clearAudioQueue();
        return;
      }

      if (msg.type === 'inputTranscript' && msg.text) {
        setInputTranscript((prev) => `${prev}${prev ? ' ' : ''}${msg.text}`.trim());
        return;
      }

      if (msg.type === 'outputTranscript' && msg.text) {
        setOutputTranscript((prev) => `${prev}${prev ? ' ' : ''}${msg.text}`.trim());
        return;
      }

      if (msg.type === 'error') {
        setErrorMessage(`${dict.translator.errorPrefix}${msg.message || 'Stream error'}`);
        stopSession();
        return;
      }

      if (msg.type === 'stopped') {
        stopSession();
      }
    };

    ws.onerror = () => {
      setErrorMessage(`${dict.translator.errorPrefix}WebSocket disconnected`);
      stopSession();
    };

    ws.onclose = () => {
      if (isStreamingRef.current || wsRef.current) {
        stopSession();
      }
    };
  };

  const handleClose = () => {
    stopSession();
    setIsOpen(false);
  };

  const statusLabel =
    sessionState === 'live'
      ? dict.translator.listening
      : sessionState === 'connecting'
        ? dict.translator.connecting
        : dict.translator.idle;

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="translator-fab"
          id="translator-open-btn"
          onClick={() => setIsOpen(true)}
          aria-label={dict.translator.openLabel}
        >
          <Languages size={18} aria-hidden="true" />
          <span>{dict.translator.openLabel}</span>
        </button>
      )}

      {isOpen && (
        <aside
          className="translator-panel"
          id="translator-panel"
          role="dialog"
          aria-label={dict.translator.title}
        >
          <div className="translator-header">
            <div>
              <h3 className="translator-title">{dict.translator.title}</h3>
              <p className="translator-subtitle">{dict.translator.subtitle}</p>
            </div>
            <button
              type="button"
              className="translator-close-btn"
              onClick={handleClose}
              aria-label={dict.translator.closeAria}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="translator-body">
            <div className="translator-controls">
              <div>
                <label className="translator-label" htmlFor="translator-target-lang">
                  {dict.translator.targetLangLabel}
                </label>
                <select
                  id="translator-target-lang"
                  className="translator-select"
                  value={targetLang}
                  disabled={sessionState !== 'idle'}
                  onChange={(e) => setTargetLang(e.target.value)}
                >
                  {TARGET_LANGUAGES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="translator-label" htmlFor="translator-voice">
                  {dict.translator.voiceLabel}
                </label>
                <select
                  id="translator-voice"
                  className="translator-select"
                  value={voiceName}
                  disabled={sessionState !== 'idle'}
                  onChange={(e) => setVoiceName(e.target.value)}
                >
                  {PRESET_VOICES.map((voice) => (
                    <option key={voice.id || 'mirror'} value={voice.id}>
                      {voice.labelKey === 'mirror' ? dict.translator.mirrorVoice : voice.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="translator-action-row">
              <span
                className={`translator-status${
                  sessionState === 'live'
                    ? ' is-live'
                    : sessionState === 'connecting'
                      ? ' is-connecting'
                      : ''
                }`}
              >
                <span className="translator-dot" aria-hidden="true" />
                {statusLabel}
              </span>

              {sessionState === 'idle' ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    void startSession();
                  }}
                >
                  <Mic size={16} className="mr-1.5" aria-hidden="true" />
                  <span>{dict.translator.startBtn}</span>
                </button>
              ) : (
                <button type="button" className="btn btn-secondary" onClick={stopSession}>
                  <Square size={14} className="mr-1.5" aria-hidden="true" />
                  <span>{dict.translator.stopBtn}</span>
                </button>
              )}
            </div>

            {errorMessage && (
              <div className="translator-error" role="alert">
                {errorMessage}
              </div>
            )}

            <div className="translator-transcripts">
              {!inputTranscript && !outputTranscript ? (
                <p className="translator-box-text translator-box-muted">
                  {dict.translator.emptyTranscript}
                </p>
              ) : (
                <>
                  {inputTranscript && (
                    <div>
                      <div className="translator-box-label">{dict.translator.inputHeading}</div>
                      <p className="translator-box-text">{inputTranscript}</p>
                    </div>
                  )}
                  {outputTranscript && (
                    <div>
                      <div className="translator-box-label">{dict.translator.outputHeading}</div>
                      <p className="translator-box-text">{outputTranscript}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
