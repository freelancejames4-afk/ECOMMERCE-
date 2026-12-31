import { useEffect, useRef } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

const N8N_CHAT_WEBHOOK_URL =
  'https://n8n-production-36bf0e29.up.railway.app/webhook/9b457018-d8dd-4cf2-bcae-ba28855a4da0/chat';

export function N8nChatBubble() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chatAppRef = useRef<{ unmount: () => void } | null>(null);

  useEffect(() => {
    const target = containerRef.current;
    if (!target || chatAppRef.current) return;

    const app = createChat({
      target,
      webhookUrl: N8N_CHAT_WEBHOOK_URL,
      loadPreviousSession: false,
      initialMessages: [
        'Hi! Ask me in English or Dutch.',
        'Hoi! Stel je vraag gerust in het Nederlands.',
      ],
      i18n: {
        en: {
          title: 'PayLTR',
          subtitle:
            "You are chatting with an AI. Please don't share passwords or bank details.",
          footer: '',
          getStarted: 'New Conversation',
          inputPlaceholder: 'Type your question...',
          closeButtonTooltip: 'Close chat',
        },
      },
    });

    chatAppRef.current = app;

    return () => {
      if (chatAppRef.current) {
        chatAppRef.current.unmount();
        chatAppRef.current = null;
      }
      target.innerHTML = '';
    };
  }, []);

  return <div id="n8n-chat-root" ref={containerRef} />;
}
