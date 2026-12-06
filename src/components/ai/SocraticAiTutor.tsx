import React, { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MathRenderer } from '@/components/math/MathRenderer';
import {
  generateOfflineRagResponse,
  TutorChatMessage,
  TutorMode,
} from '@/services/aiTutorService';
import { ExplanationTone } from '@/types/curriculum';
import {
  AlertTriangle,
  Bot,
  BrainCircuit,
  HelpCircle,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Trash2,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';

const QUICK_QUESTIONS: { label: string; query: string }[] = [
  {
    label: '⚡ چرا توان منفی عدد را منفی نمی‌کند؟',
    query: 'توضیح بده قانون توان منفی و معکوس کردن کسر چگونه کار می‌کند؟',
  },
  {
    label: '🎯 تفاوت (-3)^2 با -3^2 چیست؟',
    query: 'تفاوت پرانتز در توان زوج و توان صفر مثل (-3)^2 و -3^2 چیست؟',
  },
  {
    label: '🔬 چطور عدد را به نماد علمی تبدیل کنم؟',
    query: 'روش تبدیل اعداد بسیار بزرگ و کوچک به نماد علمی و جهت حرکت ممیز را بگو.',
  },
  {
    label: '🛡️ چرا رادیکال فرجه زوج قدرمطلق دارد؟',
    query: 'چرا در ریشه‌گیری با فرجه زوج حاصل قدرمطلق است ولی در فرجه فرد نیست؟',
  },
  {
    label: '✨ چطور مخرج رادیکالی را گویا کنم؟',
    query: 'روش گویا کردن مخرج کسرها و ضرب در مزدوج رادیکالی و جمع رادیکال‌ها چیست؟',
  },
];

export const SocraticAiTutor: React.FC = () => {
  const {
    explanationTone,
    setExplanationTone,
    schoolLevel,
    addXp,
  } = useAppStore();

  const [tutorMode, setTutorMode] = useState<TutorMode>('socratic');
  const [inputText, setInputText] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);

  const [messages, setMessages] = useState<TutorChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'سلام! من معلم خصوصی هوشمند فصل ۴ (توان و ریشه) هستم. می‌توانی سوالت را تایپ کنی، با میکروفون بپرسی یا روی یکی از سوالات آماده زیر بزنی. در «حالت سقراطی» با پرسش‌های مرحله‌ای کمکت می‌کنم خودت به جواب برسی و در «حالت مستقیم» راه‌حل کامل را تحویل می‌دهم!',
      formulaLatex: 'a^{\\frac{m}{n}} = \\sqrt[n]{a^m} \\quad , \\quad \\sqrt{a^2} = |a|',
      socraticQuestion:
        'برای شروع، به نظرت چرا حاصل عبارت $(-4)^0$ برابر با $+1$ است اما حاصل $-4^0$ برابر با $-1$ می‌شود؟',
      timestamp: 'هم‌اکنون',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Text-to-Speech (TTS) with animated avatar sync
  const speakText = (textToSpeak: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const cleanText = textToSpeak.replace(/[*#$\\_]/g, ' ');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'fa-IR';
    utterance.rate = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Speech-to-Text (STT) using Web Speech API
  const handleToggleVoiceInput = () => {
    const SpeechRecognitionAPI =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setInputText('چرا در فرجه زوج باید از قدرمطلق استفاده کنیم؟');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognitionAPI as any)();
      recognition.lang = 'fa-IR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSendMessage = (customQuery?: string) => {
    const query = (customQuery ?? inputText).trim();
    if (!query) return;

    const userMsg: TutorChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const ragOutput = generateOfflineRagResponse(
      query,
      tutorMode,
      explanationTone,
      schoolLevel
    );

    const assistantMsg: TutorChatMessage = {
      id: `ai-${Date.now() + 1}`,
      role: 'assistant',
      text: ragOutput.text,
      formulaLatex: ragOutput.formulaLatex,
      socraticQuestion: ragOutput.socraticQuestion,
      examTrapWarning: ragOutput.examTrapWarning,
      timestamp: new Date().toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    if (!customQuery) {
      setInputText('');
    }
    addXp(10);

    if (autoSpeak) {
      speakText(
        `${ragOutput.text} ${ragOutput.socraticQuestion || ''} ${ragOutput.examTrapWarning}`
      );
    }
  };

  const tones: { id: ExplanationTone; label: string }[] = [
    { id: 'simple', label: '⚽ ساده و فوتبالی' },
    { id: 'standard', label: '📘 استاندارد امتحانی' },
    { id: 'advanced', label: '🧠 مفهومی و پیشرفته' },
  ];

  return (
    <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Banner: Animated Avatar + Tutor Mode & Tone Controls */}
      <div className="p-4 sm:p-5 bg-gradient-to-l from-indigo-600 via-indigo-700 to-purple-700 text-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Animated AI Avatar */}
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div
                className={`w-14 h-14 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center border-2 transition-all ${
                  isSpeaking
                    ? 'border-emerald-300 scale-105 shadow-lg shadow-emerald-400/30'
                    : 'border-white/30'
                }`}
              >
                <Bot className="w-8 h-8 text-white" />
              </div>
              <span
                className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                  isSpeaking ? 'bg-emerald-400 text-slate-950 animate-pulse' : 'bg-indigo-950 text-indigo-200'
                }`}
              >
                {isSpeaking ? 'در حال صحبت...' : 'آنلاین + آفلاین'}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black">
                  معلم خصوصی هوشمند ریاضی نهم (مجهز به Offline RAG)
                </h3>
              </div>
              <p className="text-xs text-indigo-100 mt-0.5">
                پاسخ‌گویی ۲۴ ساعته حتی بدون اینترنت، هماهنگ با سطح{' '}
                <strong className="underline">
                  {schoolLevel === 'normal'
                    ? 'مدارس عادی'
                    : schoolLevel === 'nemooneh'
                    ? 'نمونه دولتی'
                    : 'تیزهوشان (سمپاد)'}
                </strong>
              </p>
            </div>
          </div>

          {/* Socratic vs Direct Toggle + Voice Output Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-white/15 p-1 rounded-2xl text-xs font-bold">
              <button
                onClick={() => setTutorMode('socratic')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl transition ${
                  tutorMode === 'socratic'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <BrainCircuit className="w-3.5 h-3.5" />
                حالت سقراطی (هدایتگر)
              </button>
              <button
                onClick={() => setTutorMode('direct')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl transition ${
                  tutorMode === 'direct'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                حل مستقیم گام‌به‌گام
              </button>
            </div>

            <button
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                }
                setAutoSpeak((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition ${
                autoSpeak
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {autoSpeak ? 'سخنگو: روشن' : 'سخنگو: خاموش'}
            </button>
          </div>
        </div>

        {/* Tone Switcher Bar inside Tutor */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/15 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-indigo-100">لحن تدریس معلم هوشمند:</span>
            {tones.map((t) => (
              <button
                key={t.id}
                onClick={() => setExplanationTone(t.id)}
                className={`px-2.5 py-1 rounded-xl font-bold transition ${
                  explanationTone === t.id
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            onClick={() =>
              setMessages((prev) => [prev[0]])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold"
          >
            <Trash2 className="w-3.5 h-3.5" />
            پاکسازی گفتگو
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800">
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2">
          💡 سوالات پرتکرار فصل ۴ (با یک لمس بپرسید):
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_QUESTIONS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(item.query)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="p-4 sm:p-5 space-y-4 max-h-[460px] overflow-y-auto bg-slate-50/40 dark:bg-slate-950/30">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-purple-600/15 text-purple-600 dark:text-purple-400 border border-purple-500/30'
              }`}
            >
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div
              className={`max-w-3xl rounded-2xl p-4 space-y-3 ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-4 text-[11px] opacity-75">
                <span className="font-bold">
                  {msg.role === 'user' ? 'شما (دانش‌آموز نهم)' : 'معلم هوشمند ریاضی‌یار'}
                </span>
                <div className="flex items-center gap-2">
                  <span>{msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => speakText(msg.text)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold"
                      title="خواندن صوتی پیام"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      پخش صوتی
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                {msg.text}
              </div>

              {msg.formulaLatex && (
                <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-3 border border-slate-200/80 dark:border-slate-800 text-center overflow-x-auto text-slate-900 dark:text-slate-100">
                  <MathRenderer latex={msg.formulaLatex} block />
                </div>
              )}

              {msg.socraticQuestion && (
                <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-3 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200 space-y-1.5">
                  <div className="font-extrabold flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                    <HelpCircle className="w-4 h-4" />
                    پرسش هدایتگر سقراطی (فکر کن و جواب بده):
                  </div>
                  <p>{msg.socraticQuestion}</p>
                </div>
              )}

              {msg.examTrapWarning && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-2.5 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{msg.examTrapWarning}</span>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input Bar with Voice STT & Send */}
      <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleVoiceInput}
            className={`p-3 rounded-2xl font-bold transition shrink-0 ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
            title="پرسش صوتی با میکروفون"
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="سوال ریاضی خود از فصل ۴ را بنویسید یا دکمه میکروفون را بزنید..."
            className="w-full px-4 py-3 rounded-2xl text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-950 focus:outline-none"
          />

          <button
            onClick={() => handleSendMessage()}
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black bg-indigo-600 text-white hover:bg-indigo-500 transition shrink-0 shadow-sm"
          >
            <Send className="w-4 h-4" />
            ارسال
          </button>
        </div>
      </div>
    </div>
  );
};
