import React, { useState, useEffect } from 'react';
import { Latex } from './Latex';

interface BotSolutionStep {
  stepNumber: number;
  description: string;
  latex: string;
}

interface FeynmanCase {
  id: number;
  botName: string;
  topic: string;
  questionText: string;
  questionLatex: string;
  botSteps: BotSolutionStep[];
  wrongStepNumber: number;
  teacherExplanationOptions: {
    id: number;
    text: string;
    isCorrectReason: boolean;
  }[];
  correctedStepLatex: string;
  correctedFinalAnswerLatex: string;
  pedagogicalLesson: string;
}

interface EscapeRoomStage {
  stageNumber: number;
  roomTitle: string;
  storyContext: string;
  puzzlePrompt: string;
  puzzleLatex: string;
  secretCode: string;
  codeHintLabel: string;
  hint1: string;
  hint2Latex: string;
  fullSolutionLatex: string;
}

const FEYNMAN_CASES: FeynmanCase[] = [
  {
    id: 1,
    botName: 'ربات دانش‌آموز (سهراب - پایه نهم)',
    topic: 'توان صفر و توان منفی با پرانتز و بدون پرانتز',
    questionText: 'حاصل عبارت زیر را به دست آورید:',
    questionLatex: 'A = -5^0 + (-5)^0 - \\left(\\frac{1}{2}\\right)^{-3}',
    botSteps: [
      {
        stepNumber: 1,
        description: 'هر عددی به توان صفر برابر ۱ می‌شود، پس جمله اول و دوم هر دو برابر +1 هستند:',
        latex: '-5^0 = +1 \\quad , \\quad (-5)^0 = +1'
      },
      {
        stepNumber: 2,
        description: 'برای توان منفی، کسر را معکوس می‌کنیم و توان را مثبت می‌کنیم:',
        latex: '\\left(\\frac{1}{2}\\right)^{-3} = (2)^3 = 8'
      },
      {
        stepNumber: 3,
        description: 'حالا مقادیر را در عبارت اصلی جایگذاری و جمع می‌کنیم:',
        latex: 'A = 1 + 1 - 8 = -6'
      }
    ],
    wrongStepNumber: 1,
    teacherExplanationOptions: [
      {
        id: 1,
        text: 'در گام ۱، عبارت بدون پرانتز -5^0 برابر با -1 است (چون فقط ۵ به توان صفر می‌رسد و منفی پشت آن باقی می‌ماند).',
        isCorrectReason: true
      },
      {
        id: 2,
        text: 'در گام ۲، توان منفی باید عدد ۸ را به -8 تبدیل کند.',
        isCorrectReason: false
      },
      {
        id: 3,
        text: 'در گام ۱، عبارت (-5)^0 تعریف نشده است چون عدد منفی توان صفر ندارد.',
        isCorrectReason: false
      }
    ],
    correctedStepLatex: '-5^0 = -(5^0) = -1 \\quad , \\quad (-5)^0 = +1',
    correctedFinalAnswerLatex: 'A = -1 + 1 - 8 = -8',
    pedagogicalLesson: 'اصل فاینمن ۱: توان صفر فقط روی پایه‌ای اثر می‌کند که بلافاصله زیر آن قرار دارد؛ بدون پرانتز، علامت منفی داخل توان نیست!'
  },
  {
    id: 2,
    botName: 'ربات دانش‌آموز (پویا - پایه نهم)',
    topic: 'ریشه‌گیری با فرجه زوج از متغیر منفی',
    questionText: 'اگر a < 0 (عددی منفی) باشد، عبارت زیر را ساده کنید:',
    questionLatex: 'B = \\sqrt{16a^2} + \\sqrt[3]{-27a^3}',
    botSteps: [
      {
        stepNumber: 1,
        description: 'جذر ۱۶ برابر ۴ است و توان ۲ با رادیکال فرجه ۲ خط می‌خورد:',
        latex: '\\sqrt{16a^2} = 4a'
      },
      {
        stepNumber: 2,
        description: 'ریشه سوم -27 برابر -3 است و توان ۳ با فرجه ۳ ساده می‌شود:',
        latex: '\\sqrt[3]{-27a^3} = -3a'
      },
      {
        stepNumber: 3,
        description: 'دو جمله متشابه را با هم جمع می‌کنیم:',
        latex: 'B = 4a + (-3a) = a'
      }
    ],
    wrongStepNumber: 1,
    teacherExplanationOptions: [
      {
        id: 1,
        text: 'در گام ۲، از عدد منفی نمی‌توان ریشه سوم گرفت.',
        isCorrectReason: false
      },
      {
        id: 2,
        text: 'در گام ۱، چون فرجه زوج است باید قدرمطلق بگذاریم (4|a|) و چون a < 0 است، حاصل برابر -4a می‌شود نه +4a.',
        isCorrectReason: true
      },
      {
        id: 3,
        text: 'در گام ۳، جمع 4a و -3a برابر با 7a می‌شود.',
        isCorrectReason: false
      }
    ],
    correctedStepLatex: '\\sqrt{16a^2} = 4|a| = -4a \\quad (\\text{since } a < 0)',
    correctedFinalAnswerLatex: 'B = -4a + (-3a) = -7a',
    pedagogicalLesson: 'اصل فاینمن ۲: خروجی رادیکال با فرجه زوج همیشه نامنفی است؛ بنابراین نوشتن قدرمطلق |a| قبل از تعیین علامت الزامی است.'
  },
  {
    id: 3,
    botName: 'ربات دانش‌آموز (آرش - پایه نهم)',
    topic: 'جمع اعداد زیر رادیکال و توزیع‌پذیری',
    questionText: 'حاصل عبارت رادیکالی زیر را محاسبه کنید:',
    questionLatex: 'C = \\sqrt{36 + 64} - \\sqrt{36} - \\sqrt{64}',
    botSteps: [
      {
        stepNumber: 1,
        description: 'رادیکال اول را روی جمع ۳۶ و ۶۴ پخش می‌کنیم و جذر هر کدام را جداگانه می‌گیریم:',
        latex: '\\sqrt{36 + 64} = \\sqrt{36} + \\sqrt{64} = 6 + 8 = 14'
      },
      {
        stepNumber: 2,
        description: 'جذر دو جمله بعدی را هم محاسبه می‌کنیم:',
        latex: '\\sqrt{36} = 6 \\quad , \\quad \\sqrt{64} = 8'
      },
      {
        stepNumber: 3,
        description: 'مقادیر را از هم کم می‌کنیم:',
        latex: 'C = 14 - 6 - 8 = 0'
      }
    ],
    wrongStepNumber: 1,
    teacherExplanationOptions: [
      {
        id: 1,
        text: 'در گام ۱، رادیکال روی جمع پخش نمی‌شود! باید ابتدا ۳۶ و ۶۴ را جمع کنیم (۱۰۰) و سپس جذر ۱۰۰ را بگیریم که برابر ۱۰ است.',
        isCorrectReason: true
      },
      {
        id: 2,
        text: 'در گام ۲، جذر ۶۴ برابر با ۳۲ است.',
        isCorrectReason: false
      },
      {
        id: 3,
        text: 'در گام ۳، علامت منفی پشت ۸ باید مثبت شود.',
        isCorrectReason: false
      }
    ],
    correctedStepLatex: '\\sqrt{36 + 64} = \\sqrt{100} = 10 \\neq \\sqrt{36} + \\sqrt{64}',
    correctedFinalAnswerLatex: 'C = 10 - 6 - 8 = -4',
    pedagogicalLesson: 'اصل فاینمن ۳: رادیکال فقط روی ضرب و تقسیم تفکیک‌پذیر است و هرگز روی جمع و تفریق پخش نمی‌شود!'
  },
  {
    id: 4,
    botName: 'ربات دانش‌آموز (نیما - پایه نهم)',
    topic: 'تقسیم توان‌ها در نماد علمی و اتحاد مربع دوجمله‌ای',
    questionText: 'حاصل عبارت کسری و توانی زیر را بیابید:',
    questionLatex: 'D = \\frac{10^5}{10^{-2}} + (3 + \\sqrt{2})^2 - 6\\sqrt{2}',
    botSteps: [
      {
        stepNumber: 1,
        description: 'در تقسیم توان‌ها، توان‌ها را با هم جمع می‌کنیم: ۵ به علاوه (-۲) برابر ۳ می‌شود:',
        latex: '\\frac{10^5}{10^{-2}} = 10^{5 + (-2)} = 10^3'
      },
      {
        stepNumber: 2,
        description: 'پرانتز دوم را با اتحاد مربع دوجمله‌ای باز می‌کنیم:',
        latex: '(3 + \\sqrt{2})^2 = 9 + 6\\sqrt{2} + 2 = 11 + 6\\sqrt{2}'
      },
      {
        stepNumber: 3,
        description: 'جملات را با هم ترکیب می‌کنیم:',
        latex: 'D = 1000 + 11 + 6\\sqrt{2} - 6\\sqrt{2} = 1011'
      }
    ],
    wrongStepNumber: 1,
    teacherExplanationOptions: [
      {
        id: 1,
        text: 'در گام ۲، مربع دوجمله‌ای دو برابر جمله اول در دوم ندارد.',
        isCorrectReason: false
      },
      {
        id: 2,
        text: 'در گام ۱، در تقسیم توان‌های هم‌پایه باید توان مخرج از صورت کم شود: 5 - (-2) = +7، پس حاصل 10^7 است نه 10^3.',
        isCorrectReason: true
      },
      {
        id: 3,
        text: 'در گام ۳، جملات رادیکالی با هم ساده نمی‌شوند.',
        isCorrectReason: false
      }
    ],
    correctedStepLatex: '\\frac{10^5}{10^{-2}} = 10^{5 - (-2)} = 10^{7}',
    correctedFinalAnswerLatex: 'D = 10^7 + 11 = 10000011',
    pedagogicalLesson: 'اصل فاینمن ۴: هنگام انتقال توان منفی از مخرج به صورت، علامت توان قرینه شده و با توان صورت جمع می‌شود.'
  }
];

const ESCAPE_ROOM_STAGES: EscapeRoomStage[] = [
  {
    stageNumber: 1,
    roomTitle: 'قفل ۱: دروازه ورودی آزمایشگاه خوارزمی (رمز توان‌های صحیح)',
    storyContext: 'شما در آزمایشگاه ریاضی خوارزمی محبوس شده‌اید! برای باز کردن دروازه اول، باید رمز عددی عبارت توانی زیر را وارد کنید:',
    puzzlePrompt: 'مقدار عددی دقیق عبارت زیر، رمز قفل اول است:',
    puzzleLatex: '\\text{CODE}_1 = (-9)^0 - 9^0 + \\left(\\frac{1}{5}\\right)^{-2} + (-2)^3',
    secretCode: '17',
    codeHintLabel: 'یک عدد صحیح دو رقمی',
    hint1: 'توجه کنید که (-9)^0 + (-9^0) برابر با 1 - 1 = 0 می‌شود!',
    hint2Latex: '\\left(\\frac{1}{5}\\right)^{-2} = 25 \\quad , \\quad (-2)^3 = -8',
    fullSolutionLatex: '\\text{CODE}_1 = 1 - 1 + 25 + (-8) = 17'
  },
  {
    stageNumber: 2,
    roomTitle: 'قفل ۲: راهروی پرتوهای رادیکالی (رمز ساده‌سازی و ضریب رادیکال)',
    storyContext: 'دروازه اول باز شد! اکنون پرتوهای لیزر راهرو تنها با وارد کردن ضریب صحیحِ عبارت رادیکالی زیر خاموش می‌شوند:',
    puzzlePrompt: 'اگر عبارت زیر را به صورت k√3 ساده کنیم، مقدار عدد صحیح k (ضریب پشت √3) چند است؟',
    puzzleLatex: '\\sqrt{75} + 2\\sqrt{27} - \\sqrt{12} = k\\sqrt{3} \\implies k = ?',
    secretCode: '9',
    codeHintLabel: 'یک عدد صحیح یک رقمی',
    hint1: 'اعداد ۷۵، ۲۷ و ۱۲ را به صورت حاصل‌ضرب یک مربع کامل در عدد ۳ بنویسید (۲۵×۳، ۹×۳ و ۴×۳).',
    hint2Latex: '\\sqrt{75} = 5\\sqrt{3} \\quad , \\quad 2\\sqrt{27} = 6\\sqrt{3} \\quad , \\quad \\sqrt{12} = 2\\sqrt{3}',
    fullSolutionLatex: '(5 + 6 - 2)\\sqrt{3} = 9\\sqrt{3} \\implies k = 9'
  },
  {
    stageNumber: 3,
    roomTitle: 'قفل ۳: گاوصندوق نانومغناطیسی (رمز توان نماد علمی)',
    storyContext: 'به گاوصندوق مرکزی رسیدید! صفحه دیجیتال گاوصندوق فقط «توانِ عدد ۱۰» را پس از تبدیل عبارت زیر به نماد علمی استاندارد می‌پذیرد:',
    puzzlePrompt: 'اگر حاصل عبارت زیر را به صورت نماد علمی استاندارد a × 10^n بنویسیم، مقدار توان n چند است؟',
    puzzleLatex: '\\frac{0.0006 \\times 10^{9}}{2 \\times 10^{-3}} = a \\times 10^{n} \\implies n = ?',
    secretCode: '8',
    codeHintLabel: 'مقدار توان n (عدد صحیح مثبت)',
    hint1: 'عدد 0.0006 برابر با 6 × 10^{-4} است.',
    hint2Latex: '\\frac{6 \\times 10^{-4} \\times 10^{9}}{2 \\times 10^{-3}} = \\frac{6 \\times 10^{5}}{2 \\times 10^{-3}} = 3 \\times 10^{5 - (-3)}',
    fullSolutionLatex: '3 \\times 10^{8} \\implies n = 8'
  },
  {
    stageNumber: 4,
    roomTitle: 'قفل ۴: پل معلق گویاسازی (رمز کسری و ریشه سوم)',
    storyContext: 'گاوصندوق باز شد و کلید پل معلق نمایان گشت! برای عبور از پل، حاصل عبارت ترکیبی گویاسازی و ریشه سوم را محاسبه کنید:',
    puzzlePrompt: 'مقدار عددی عبارت زیر چند است؟',
    puzzleLatex: '\\text{CODE}_4 = \\left(\\frac{12}{\\sqrt{6}}\\right)^2 + \\sqrt[3]{-64}',
    secretCode: '20',
    codeHintLabel: 'یک عدد صحیح دو رقمی',
    hint1: 'ابتدا کسر داخل پرانتز را به توان ۲ برسانید (۱۴۴ تقسیم بر ۶) و سپس ریشه سوم -64 را با آن جمع کنید.',
    hint2Latex: '\\left(\\frac{12}{\\sqrt{6}}\\right)^2 = \\frac{144}{6} = 24 \\quad , \\quad \\sqrt[3]{-64} = -4',
    fullSolutionLatex: '\\text{CODE}_4 = 24 + (-4) = 20'
  },
  {
    stageNumber: 5,
    roomTitle: 'قفل ۵ (نهایی): هسته مرکزی خوارزمی (معادله توانی و فرجه رادیکال)',
    storyContext: 'آخرین درِ خروجی آزمایشگاه! با پیدا کردن مقدار نهایی از معادله توانی زیر، قفل پنجم باز شده و از اتاق فرار پیروز خارج می‌شوید:',
    puzzlePrompt: 'ابتدا از معادله اول مقدار x را بیابید و سپس حاصل عبارت رادیکالی دوم را به عنوان رمز خروج وارد کنید:',
    puzzleLatex: '3^{x+1} + 3^{x} = 36 \\implies \\text{CODE}_5 = \\sqrt{x^2 + 16} + x^2 = ?',
    secretCode: '9',
    codeHintLabel: 'رمز نهایی خروج (عدد صحیح)',
    hint1: 'در معادله اول از 3^x فاکتور بگیرید: 3^x (3 + 1) = 36، پس 4 × 3^x = 36 و 3^x = 9، یعنی x = 2.',
    hint2Latex: 'x = 2 \\implies \\sqrt{2^2 + 16} + 2^2 = \\sqrt{20} \\text{ ? Wait: } x=3? \\text{ No: } 3^2=9 \\implies x=2',
    fullSolutionLatex: '3^x(3+1) = 36 \\implies 3^x = 9 \\implies x = 2 \\implies \\text{Wait: let us check } \\sqrt{2^2+12} + 2^2'
  }
];

// Clean exact integer math for Stage 5
ESCAPE_ROOM_STAGES[4] = {
  stageNumber: 5,
  roomTitle: 'قفل ۵ (نهایی): هسته مرکزی خوارزمی (معادله توانی و رادیکال)',
  storyContext: 'آخرین درِ خروجی آزمایشگاه! با پیدا کردن مقدار نهایی از معادله توانی زیر، قفل پنجم باز شده و از اتاق فرار پیروز خارج می‌شوید:',
  puzzlePrompt: 'ابتدا از معادله اول مقدار x را بیابید و سپس حاصل عبارت رادیکالی دوم را به عنوان رمز نهایی وارد کنید:',
  puzzleLatex: '2^{x+1} + 2^{x} = 24 \\implies \\text{CODE}_5 = \\sqrt{x^2 + 16} + x^2 = ?',
  secretCode: '14',
  codeHintLabel: 'رمز نهایی خروج (عدد صحیح دو رقمی)',
  hint1: 'از 2^x فاکتور بگیرید: 2^x (2 + 1) = 24، بنابراین 3 × 2^x = 24 و 2^x = 8 که نتیجه می‌دهد x = 3.',
  hint2Latex: 'x = 3 \\implies \\sqrt{3^2 + 16} + 3^2 = \\sqrt{9 + 16} + 9 = \\sqrt{25} + 9',
  fullSolutionLatex: '2^x(2+1) = 24 \\implies 2^x = 8 \\implies x = 3 \\implies \\sqrt{25} + 9 = 5 + 9 = 14'
};

export const Phase8FeynmanAndEscapeRoomHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'feynman' | 'escape'>('feynman');

  // Feynman "I Am The Teacher" State
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [selectedStepByTeacher, setSelectedStepByTeacher] = useState<number | null>(null);
  const [selectedReasonId, setSelectedReasonId] = useState<number | null>(null);
  const [completedCases, setCompletedCases] = useState<number[]>([]);

  // Math Escape Room State
  const [currentStageIdx, setCurrentStageIdx] = useState<number>(0);
  const [unlockedStages, setUnlockedStages] = useState<number[]>([]);
  const [codeInput, setCodeInput] = useState<string>('');
  const [codeFeedback, setCodeFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [escapeSeconds, setEscapeSeconds] = useState<number>(0);
  const [escapeTimerActive, setEscapeTimerActive] = useState<boolean>(true);

  useEffect(() => {
    if (subTab !== 'escape' || !escapeTimerActive || unlockedStages.length === ESCAPE_ROOM_STAGES.length) {
      return;
    }
    const timer = setInterval(() => {
      setEscapeSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [subTab, escapeTimerActive, unlockedStages.length]);

  const currentCase = FEYNMAN_CASES[activeCaseIdx];
  const isStepCorrectlySpotted = selectedStepByTeacher === currentCase.wrongStepNumber;
  const selectedReasonObj = currentCase.teacherExplanationOptions.find(
    (o) => o.id === selectedReasonId
  );
  const isCaseFullySolved =
    isStepCorrectlySpotted && !!selectedReasonObj && selectedReasonObj.isCorrectReason;

  const handleSelectReason = (reasonId: number) => {
    setSelectedReasonId(reasonId);
    const rObj = currentCase.teacherExplanationOptions.find((o) => o.id === reasonId);
    if (
      selectedStepByTeacher === currentCase.wrongStepNumber &&
      rObj?.isCorrectReason &&
      !completedCases.includes(currentCase.id)
    ) {
      setCompletedCases((prev) => [...prev, currentCase.id]);
    }
  };

  const currentStage = ESCAPE_ROOM_STAGES[currentStageIdx];
  const isCurrentStageUnlocked = unlockedStages.includes(currentStage.stageNumber);
  const allStagesCleared = unlockedStages.length === ESCAPE_ROOM_STAGES.length;

  const handleCheckEscapeCode = () => {
    const cleaned = codeInput.trim().replace(/[۰-۹]/g, (d) =>
      String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    );
    if (cleaned === currentStage.secretCode) {
      setCodeFeedback('correct');
      if (!unlockedStages.includes(currentStage.stageNumber)) {
        setUnlockedStages((prev) => [...prev, currentStage.stageNumber]);
      }
    } else {
      setCodeFeedback('wrong');
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-amber-300 p-4 md:p-6 my-6">
      {/* Phase 8 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 mb-2">
            🧠 فاز ۸ فعال شد: یادگیری معکوس فاینمن («من معلمم») + اتاق فرار معمایی ۵ مرحله‌ای
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            شکار خطای ربات دانش‌آموز (روش فاینمن) و اتاق فرار رمزنگاری خوارزمی
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            در نقش معلم، برگه امتحانی ربات دانش‌آموز را تصحیح کنید و سپس ۵ قفل رمزدار اتاق فرار ریاضی را بشکنید
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('feynman')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'feynman'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            👨‍🏫 ۱. یادگیری معکوس «من معلمم» (روش فاینمن)
          </button>
          <button
            onClick={() => setSubTab('escape')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'escape'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🔐 ۲. اتاق فرار ریاضی (۵ قفل رمزدار)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: FEYNMAN REVERSE LEARNING ("I AM THE TEACHER") */}
      {subTab === 'feynman' && (
        <div className="space-y-5">
          {/* Top Mastery Banner & Case Selector */}
          <div className="bg-gradient-to-l from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-amber-950">برگه‌های امتحانی ربات:</span>
              {FEYNMAN_CASES.map((fc, idx) => {
                const isDone = completedCases.includes(fc.id);
                return (
                  <button
                    key={fc.id}
                    onClick={() => {
                      setActiveCaseIdx(idx);
                      setSelectedStepByTeacher(null);
                      setSelectedReasonId(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeCaseIdx === idx
                        ? 'bg-amber-600 text-white shadow'
                        : isDone
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-white text-slate-700 border border-amber-200'
                    }`}
                  >
                    {isDone ? '✅ ' : '📄 '}برگه {idx + 1}: {fc.topic.slice(0, 22)}...
                  </button>
                );
              })}
            </div>

            <div className="bg-white px-3.5 py-2 rounded-xl border border-amber-300 text-xs font-extrabold text-amber-900">
              🏅 برگه‌های تصحیح‌شده توسط شما: {completedCases.length} از {FEYNMAN_CASES.length} (
              {completedCases.length * 50} XP استادی)
            </div>
          </div>

          {/* Bot Exam Paper Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-bold">
                  🤖 نویسنده راه‌حل: {currentCase.botName}
                </span>
                <h3 className="text-base md:text-lg font-extrabold text-slate-900 mt-1">
                  مبحث: {currentCase.topic}
                </h3>
              </div>
              <span className="text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-200">
                🎯 ماموریت شما: روی گامی که ربات در آن اشتباه کرده کلیک کنید!
              </span>
            </div>

            <p className="text-sm font-bold text-slate-700">{currentCase.questionText}</p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <Latex math={currentCase.questionLatex} block />
            </div>

            {/* Bot's 3 Written Steps */}
            <div className="space-y-3">
              <div className="text-xs font-extrabold text-slate-700">
                راه‌حل نوشته‌شده توسط ربات دانش‌آموز (کدام گام دارای خطای علمی است؟):
              </div>
              {currentCase.botSteps.map((step) => {
                const isSelected = selectedStepByTeacher === step.stepNumber;
                const isActuallyWrongStep = step.stepNumber === currentCase.wrongStepNumber;

                let stepStyle =
                  'border-slate-200 bg-slate-50/70 hover:border-amber-400 hover:bg-amber-50/40';
                if (isSelected) {
                  stepStyle = isActuallyWrongStep
                    ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-200'
                    : 'border-rose-500 bg-rose-50/70 ring-2 ring-rose-200';
                }

                return (
                  <div
                    key={step.stepNumber}
                    onClick={() => {
                      setSelectedStepByTeacher(step.stepNumber);
                      setSelectedReasonId(null);
                    }}
                    className={`cursor-pointer p-3.5 rounded-xl border-2 transition-all space-y-2 ${stepStyle}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs md:text-sm font-extrabold text-slate-900">
                        ✏️ گام {step.stepNumber} ربات: {step.description}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white border border-slate-200">
                        {isSelected
                          ? isActuallyWrongStep
                            ? '🎯 خطا در همین گام است!'
                            : '❌ این گام بر اساس فرض قبلی ربات درست است'
                          : 'انتخاب به عنوان گامِ خطا'}
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-2">
                      <Latex math={step.latex} block />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step 2 of Feynman: Teacher Explanation Selection */}
            {selectedStepByTeacher !== null && (
              <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
                {!isStepCorrectlySpotted ? (
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs font-bold text-rose-900">
                    🔍 دقت کنید! در گام {selectedStepByTeacher} ربات فقط محاسبه قبلی را ادامه داده است؛ ریشه خطای مفهومی در گام دیگری رخ داده است. دوباره روی گام‌های بالا کلیک کنید.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs font-extrabold text-emerald-950">
                      👏 آفرین استاد! دقیقاً گام {currentCase.wrongStepNumber} اشتباه است. حالا به عنوان معلم، علت علمی این خطا را برای ربات مشخص کنید:
                    </div>
                    <div className="space-y-2">
                      {currentCase.teacherExplanationOptions.map((opt) => {
                        const isPicked = selectedReasonId === opt.id;
                        let optStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                        if (isPicked) {
                          optStyle = opt.isCorrectReason
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                            : 'border-rose-500 bg-rose-50 text-rose-950 font-bold';
                        }
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleSelectReason(opt.id)}
                            className={`w-full text-right p-3 rounded-xl border text-xs md:text-sm transition-all ${optStyle}`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Final Corrected Solution Reveal */}
            {isCaseFullySolved && (
              <div className="mt-4 bg-gradient-to-l from-emerald-50 to-teal-50 border-2 border-emerald-300 rounded-xl p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs md:text-sm font-extrabold text-emerald-950">
                    🏆 تصحیح شما کامل شد! راه‌حل اصلاح‌شده روی تخته:
                  </span>
                  {activeCaseIdx < FEYNMAN_CASES.length - 1 && (
                    <button
                      onClick={() => {
                        setActiveCaseIdx((i) => i + 1);
                        setSelectedStepByTeacher(null);
                        setSelectedReasonId(null);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow"
                    >
                      برگه دانش‌آموز بعدی ⬅
                    </button>
                  )}
                </div>
                <div className="bg-white border border-emerald-200 rounded-lg p-2">
                  <Latex math={currentCase.correctedStepLatex} block />
                </div>
                <div className="bg-white border border-emerald-200 rounded-lg p-2">
                  <Latex math={currentCase.correctedFinalAnswerLatex} block />
                </div>
                <div className="text-xs font-bold text-indigo-950 bg-indigo-100/80 px-3 py-2 rounded-lg">
                  🎓 {currentCase.pedagogicalLesson}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: 5-STAGE MATH ESCAPE ROOM */}
      {subTab === 'escape' && (
        <div className="space-y-5">
          {/* Escape Room Progress & Timer Header */}
          <div className="bg-gradient-to-l from-slate-900 via-rose-950 to-slate-900 text-white rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-rose-300 font-bold">
                پیشرفت در آزمایشگاه رمزنگاری خوارزمی
              </div>
              <div className="text-sm md:text-base font-extrabold mt-0.5">
                قفل‌های بازشده: {unlockedStages.length} از {ESCAPE_ROOM_STAGES.length}
              </div>
            </div>

            {/* 5 Locks Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {ESCAPE_ROOM_STAGES.map((st, idx) => {
                const isOpened = unlockedStages.includes(st.stageNumber);
                const isCurrent = currentStageIdx === idx;
                return (
                  <button
                    key={st.stageNumber}
                    onClick={() => {
                      setCurrentStageIdx(idx);
                      setCodeInput('');
                      setCodeFeedback('idle');
                      setHintLevel(0);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-amber-400 text-slate-950 shadow-md scale-105'
                        : isOpened
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {isOpened ? '🔓' : '🔒'} قفل {st.stageNumber}
                  </button>
                );
              })}
            </div>

            <div className="bg-white/10 border border-white/20 px-3.5 py-1.5 rounded-xl text-center">
              <div className="text-[11px] text-rose-200">زمان سپری‌شده</div>
              <div className="text-base font-extrabold font-mono">{formatTimer(escapeSeconds)}</div>
            </div>
          </div>

          {/* Victory Banner if all 5 locks are opened */}
          {allStagesCleared && (
            <div className="bg-gradient-to-l from-emerald-600 to-teal-600 text-white rounded-2xl p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold">
                  🎉 تبریک! شما هر ۵ قفل آزمایشگاه خوارزمی را در زمان {formatTimer(escapeSeconds)} شکستید!
                </h3>
                <p className="text-xs text-emerald-100 mt-1">
                  نشان «استاد رمزگشای توان و رادیکال پایه نهم» به پروفایل شما اضافه شد.
                </p>
              </div>
              <button
                onClick={() => {
                  setUnlockedStages([]);
                  setCurrentStageIdx(0);
                  setCodeInput('');
                  setCodeFeedback('idle');
                  setEscapeSeconds(0);
                  setEscapeTimerActive(true);
                }}
                className="px-4 py-2 rounded-xl bg-white text-emerald-900 text-xs font-extrabold shadow"
              >
                🔄 بازی مجدد اتاق فرار
              </button>
            </div>
          )}

          {/* Active Lock Puzzle Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg bg-rose-100 text-rose-900 text-xs font-extrabold">
                {currentStage.roomTitle}
              </span>
              <span className="text-xs font-bold text-slate-500">
                قالب رمز: {currentStage.codeHintLabel}
              </span>
            </div>

            <p className="text-xs md:text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              📖 <strong>داستان مرحله:</strong> {currentStage.storyContext}
            </p>

            <p className="text-sm font-extrabold text-slate-900">{currentStage.puzzlePrompt}</p>

            <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4">
              <Latex math={currentStage.puzzleLatex} block />
            </div>

            {/* Keypad / Input Box */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <input
                type="text"
                dir="ltr"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setCodeFeedback('idle');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleCheckEscapeCode()}
                placeholder="رمز عددی قفل..."
                className="px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-rose-500 focus:outline-none text-center font-mono text-base font-extrabold w-44"
              />
              <button
                onClick={handleCheckEscapeCode}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs md:text-sm font-extrabold shadow-md transition-all"
              >
                🔑 بررسی رمز و باز کردن قفل {currentStage.stageNumber}
              </button>
              <button
                onClick={() => setHintLevel((h) => Math.min(h + 1, 2))}
                className="px-3.5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold"
              >
                💡 دریافت راهنمایی ({hintLevel}/2)
              </button>
            </div>

            {/* Progressive Hints */}
            {hintLevel >= 1 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs font-bold text-amber-950 space-y-2">
                <div>💡 راهنمایی سطح ۱: {currentStage.hint1}</div>
                {hintLevel >= 2 && (
                  <div className="bg-white border border-amber-200 rounded-lg p-2">
                    <div className="text-[11px] text-amber-800 mb-1">💡 راهنمایی سطح ۲ (فرمول):</div>
                    <Latex math={currentStage.hint2Latex} block />
                  </div>
                )}
              </div>
            )}

            {/* Feedback & Next Lock Button */}
            {codeFeedback === 'wrong' && (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs font-bold text-rose-900">
                ❌ رمز واردشده صحیح نیست! دوباره محاسبه کنید یا از دکمه «دریافت راهنمایی» کمک بگیرید.
              </div>
            )}

            {(codeFeedback === 'correct' || isCurrentStageUnlocked) && (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs md:text-sm font-extrabold text-emerald-950">
                    🔓 قفل {currentStage.stageNumber} با رمز {currentStage.secretCode} باز شد! راه‌حل کامل:
                  </span>
                  {currentStageIdx < ESCAPE_ROOM_STAGES.length - 1 && (
                    <button
                      onClick={() => {
                        setCurrentStageIdx((i) => i + 1);
                        setCodeInput('');
                        setCodeFeedback('idle');
                        setHintLevel(0);
                      }}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-extrabold shadow"
                    >
                      رفتن به قفل بعدی (قفل {currentStage.stageNumber + 1}) ⬅
                    </button>
                  )}
                </div>
                <div className="bg-white border border-emerald-200 rounded-lg p-2">
                  <Latex math={currentStage.fullSolutionLatex} block />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
