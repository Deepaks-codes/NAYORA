import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Image as ImageIcon,
  Loader2,
  Mic,
  RefreshCw,
  Send,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { SupportedLanguage } from '../../types';

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
  retryText?: string;
  retryImage?: ImageAttachment;
}

interface ImageAttachment {
  name: string;
  mimeType: string;
  data: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

const SUGGESTED = [
  'What is the best time to sow ADT-45 paddy in Tamil Nadu?',
  'How do I check eligibility for SMAM tractor subsidy?',
  'What are drip irrigation guidelines for tomato?',
];

const WELCOME_MSG: ChatMsg = {
  id: 'm-0',
  role: 'assistant',
  content:
    'Welcome to NAYORA AI Assistant. Ask me about crop cultivation, soil & irrigation, crop diseases, machinery discovery, or government schemes.',
};

const STORAGE_KEY = 'nayora_ai_chat_history';

export const AiAssistantPage: React.FC = () => {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<ImageAttachment | null>(null);
  const [actionError, setActionError] = useState('');
  const [feedback, setFeedback] = useState<Record<string, 'helpful' | 'not-helpful'>>({});
  const [messages, setMessages] = useState<ChatMsg[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [WELCOME_MSG];
    } catch {
      return [WELCOME_MSG];
    }
  });

  const bottomRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedMessages = messages.map(({ retryImage: _retryImage, ...message }) => message);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedMessages));
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (
    text: string,
    retryErrorId?: string,
    retryImage?: ImageAttachment
  ) => {
    const attachedImage = retryImage || (!retryErrorId ? image : null);
    const trimmed =
      text.trim() ||
      (attachedImage ? 'Please analyze the attached crop image.' : '');
    if (!trimmed || loading) return;

    let nextHistory = messages;
    if (retryErrorId) {
      nextHistory = messages.filter((m) => m.id !== retryErrorId);
      setMessages(nextHistory);
    } else {
      const userMsg: ChatMsg = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: attachedImage ? `${trimmed}\n[Image attached: ${attachedImage.name}]` : trimmed,
      };
      nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setInput('');
      setImage(null);
    }
    setLoading(true);

    const endpoint = import.meta.env.VITE_AI_ENDPOINT || '/api/ai/chat';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          history: nextHistory
            .filter((m) => !m.isError && m.id !== 'm-0')
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.content })),
          image: attachedImage
            ? { mimeType: attachedImage.mimeType, data: attachedImage.data }
            : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.reply || 'No response received.',
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: err?.message || 'Unable to reach NAYORA AI. Please try again.',
          isError: true,
          retryText: trimmed,
          retryImage: attachedImage || undefined,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([WELCOME_MSG]);
    setImage(null);
    setActionError('');
    setFeedback({});
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleImageSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setActionError('Choose a PNG, JPEG, or WebP crop image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setActionError('Crop images must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setActionError('Could not read the selected image.');
        return;
      }
      const data = reader.result.split(',')[1];
      if (!data) {
        setActionError('Could not read the selected image.');
        return;
      }
      setImage({ name: file.name, mimeType: file.type, data });
      setActionError('');
    };
    reader.onerror = () => setActionError('Could not read the selected image.');
    reader.readAsDataURL(file);
  };

  const startVoiceInput = () => {
    const browserWindow = window as SpeechRecognitionWindow;
    const Recognition =
      browserWindow.SpeechRecognition || browserWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setActionError('Voice input is not supported by this browser.');
      return;
    }

    const recognition = new Recognition();
    const localeByLanguage: Record<SupportedLanguage, string> = {
      en: 'en-IN',
      ta: 'ta-IN',
      hi: 'hi-IN',
      te: 'te-IN',
      ml: 'ml-IN',
      kn: 'kn-IN',
    };
    recognition.lang = localeByLanguage[language];
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput((current) => (current ? `${current} ${transcript}` : transcript));
        setActionError('');
      }
    };
    recognition.onerror = (event) =>
      setActionError(`Voice input failed: ${event.error}.`);
    try {
      recognition.start();
    } catch {
      setActionError('Could not start voice input. Check microphone permissions.');
    }
  };

  return (
    <DashboardLayout title="NAYORA AI Assistant">
      <div className="max-w-4xl mx-auto bg-white border border-[#E5EAE2] rounded-2xl flex flex-col h-[calc(100vh-11rem)]">
        {/* Header */}
        <div className="p-4 border-b border-[#E5EAE2] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E3F2DD] flex items-center justify-center">
              <Bot className="w-5 h-5 text-[#173D2B]" />
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold text-[#173D2B]">
                NAYORA Agricultural Advisor
              </h2>
              <p className="text-[11px] text-[#737D73]">
                Powered by Gemini • Smart Farming. Equal Opportunities.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Select AI Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
              className="px-3 py-1.5 rounded-lg border border-[#E5EAE2] text-xs font-medium bg-[#F6F8F3]"
            >
              <option value="en">English</option>
              <option value="ta">Tamil (தமிழ்)</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="ml">Malayalam (മലയാളം)</option>
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
            </select>
            <button
              type="button"
              onClick={clearChat}
              title="Clear conversation"
              className="p-2 rounded-lg border border-[#E5EAE2] text-[#737D73] hover:text-[#BA1A1A] hover:bg-[#FFDAD6]/30 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm ${
                  m.role === 'user'
                    ? 'bg-[#173D2B] text-white'
                    : m.isError
                    ? 'bg-[#FFDAD6]/60 border border-[#F2B8B5] text-[#93000A]'
                    : 'bg-[#F6F8F3] border border-[#E5EAE2] text-[#202820]'
                }`}
              >
                <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>

                {m.isError && m.retryText && (
                  <button
                    type="button"
                    onClick={() => sendMessage(m.retryText!, m.id, m.retryImage)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Retry
                  </button>
                )}

                {m.role === 'assistant' && !m.isError && m.id !== 'm-0' && (
                  <div className="mt-2 flex items-center gap-2 text-[#737D73]">
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback((current) => ({ ...current, [m.id]: 'helpful' }))
                      }
                      aria-label="Helpful"
                      aria-pressed={feedback[m.id] === 'helpful'}
                      className={`hover:text-[#2F7650] ${
                        feedback[m.id] === 'helpful' ? 'text-[#2F7650]' : ''
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback((current) => ({ ...current, [m.id]: 'not-helpful' }))
                      }
                      aria-label="Not helpful"
                      aria-pressed={feedback[m.id] === 'not-helpful'}
                      className={`hover:text-[#BA1A1A] ${
                        feedback[m.id] === 'not-helpful' ? 'text-[#BA1A1A]' : ''
                      }`}
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-[#F6F8F3] border border-[#E5EAE2] text-xs text-[#535D53] flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#2F7650]" />
                NAYORA AI is thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested */}
        <div className="px-4 py-2 border-t border-[#E5EAE2] flex flex-wrap gap-1.5">
          {SUGGESTED.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(q)}
              className="px-3 py-1 rounded-full bg-[#F6F8F3] border border-[#E5EAE2] text-[11px] font-medium text-[#173D2B] hover:bg-[#E3F2DD] disabled:opacity-50 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3 border-t border-[#E5EAE2] space-y-2"
        >
          {image && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F6F8F3] border border-[#E5EAE2] px-3 py-2 text-xs">
              <span className="flex items-center gap-2 truncate text-[#173D2B]">
                <ImageIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">{image.name}</span>
              </span>
              <button
                type="button"
                onClick={() => setImage(null)}
                aria-label="Remove attached image"
                className="p-1 text-[#737D73] hover:text-[#BA1A1A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {actionError && (
            <p role="alert" className="text-xs text-[#BA1A1A]">
              {actionError}
            </p>
          )}
          <div className="flex items-center gap-2">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageSelection}
              className="hidden"
              aria-label="Select crop image"
            />
            <button
              type="button"
              onClick={startVoiceInput}
              className="p-2.5 rounded-xl border border-[#E5EAE2] text-[#535D53] hover:bg-[#F6F8F3]"
              title="Voice input"
              aria-label="Voice input"
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="p-2.5 rounded-xl border border-[#E5EAE2] text-[#535D53] hover:bg-[#F6F8F3]"
              title="Upload crop image"
              aria-label="Upload crop image"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about crops, machinery, weather, or schemes..."
              className="flex-1 px-3.5 py-2.5 rounded-[10px] border border-[#E5EAE2] text-sm focus:outline-none focus:border-[#2F7650]"
            />
            <button
              type="submit"
              disabled={loading || (!input.trim() && !image)}
              className="px-4 py-2.5 rounded-[10px] bg-[#173D2B] text-white text-sm font-semibold hover:bg-[#2F7650] disabled:opacity-50 cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};
