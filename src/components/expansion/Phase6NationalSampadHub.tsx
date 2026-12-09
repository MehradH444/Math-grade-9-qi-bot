import React, { useState, useEffect } from 'react';
import { Latex } from './Latex';

interface RubricStep {
  id: string;
  title: string;
  formula: string;
  points: number;
  commonMistakeHint: string;
}

interface FinalExamQuestion {
  id: number;
  title: string;
  totalPoints: number;
  topic: string;
  promptText: string;
  promptLatex: string;
  finalAnswerLatex: string;
  steps: RubricStep[];
}

interface SampadQuestion {
  id: number;
  source: string;
  difficulty: 'تیزهوشان (سمپاد)' | 'نمونه دولتی ممتاز';
  promptText: string;
  promptLatex: string;
  options: { id: number; latex: string; isTrap?: boolean; trapReason?: string }[];
  correctOptionId: number;
  detailedSolution: string;
  detailedSolutionLatex: string;
  shortcutTip: string;
}

const FINAL_EXAM_QUESTIONS: FinalExamQuestion[] = [
  {
    id: 1,
    title: 'سوال ۱ امتحان نهایی (ساده‌سازی توان‌های صحیح و منفی)',
    totalPoints: 1.5,
    topic: 'توان صحیح، توان صفر و توان منفی (صفحه ۵۸ تا ۶۳ کتاب)',
    promptText: 'حاصل عبارت زیر را به ساده‌ترین صورت و با نوشتن تمام مراحل محاسبه کنید:',
    promptLatex: 'A = (-7)^0 - 7^0 + \\left(\\frac{2}{3}\\right)^{-2} - (-2)^{-3}',
    finalAnswerLatex: 'A = 1 - 1 + \\frac{9}{4} - \\left(-\\frac{1}{8}\\right) = \\frac{19}{8}',
    steps: [
      {
        id: 'q1-s1',
        title: 'تشخیص تفاوت پرانتز در توان صفر',
        formula: '(-7)^0 = +1 \\quad , \\quad -7^0 = -1',
        points: 0.5,
        commonMistakeHint: 'تله رایج: در عبارت بدون پرانتز فقط عدد ۷ به توان صفر می‌رسد و منفی پشت آن باقی می‌ماند.'
      },
      {
        id: 'q1-s2',
        title: 'معکوس کردن پایه در توان منفی کسری',
        formula: '\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^{2} = \\frac{9}{4}',
        points: 0.5,
        commonMistakeHint: 'تله رایج: توان منفی علامت عدد را منفی نمی‌کند، بلکه جای صورت و مخرج را عوض می‌کند.'
      },
      {
        id: 'q1-s3',
        title: 'محاسبه توان منفیِ عدد منفی و مخرج مشترک نهایی',
        formula: '-(-2)^{-3} = -\\left(-\\frac{1}{8}\\right) = +\\frac{1}{8} \\implies \\frac{18}{8} + \\frac{1}{8} = \\frac{19}{8}',
        points: 0.5,
        commonMistakeHint: 'تله رایج: منفیِ پشت پرانتز در منفیِ داخل پرانتز ضرب شده و علامت مثبت می‌سازد.'
      }
    ]
  },
  {
    id: 2,
    title: 'سوال ۲ امتحان نهایی (ریشه‌گیری زوج، فرد و قانون قدرمطلق)',
    totalPoints: 1.5,
    topic: 'ریشه‌گیری و خاصیت رادیکال با فرجه زوج و فرد (صفحه ۶۷ تا ۷۱ کتاب)',
    promptText: 'اگر x < 0 و y > 0 باشد، عبارت زیر را بدون نماد رادیکال و قدرمطلق ساده کنید:',
    promptLatex: 'B = \\sqrt{9x^2} + \\sqrt[3]{-8x^3} - \\sqrt{16y^2}',
    finalAnswerLatex: 'B = 3|x| + (-2x) - 4|y| = -3x - 2x - 4y = -5x - 4y',
    steps: [
      {
        id: 'q2-s1',
        title: 'نوشتن قدرمطلق برای فرجه زوج (اجباری در کلید نهایی)',
        formula: '\\sqrt{9x^2} = 3|x| \\quad , \\quad \\sqrt{16y^2} = 4|y|',
        points: 0.5,
        commonMistakeHint: 'طبق کلید تصحیح آموزش و پرورش، حذف مستقیم رادیکال زوج بدون نوشتن قدرمطلق ۰.۲۵ نمره کسر دارد.'
      },
      {
        id: 'q2-s2',
        title: 'ساده‌سازی مستقیم فرجه فرد بدون قدرمطلق',
        formula: '\\sqrt[3]{-8x^3} = \\sqrt[3]{(-2x)^3} = -2x',
        points: 0.5,
        commonMistakeHint: 'در فرجه فرد (۳) نیازی به قدرمطلق نیست و منفی از زیر رادیکال خارج می‌شود.'
      },
      {
        id: 'q2-s3',
        title: 'تعیین علامت داخل قدرمطلق با توجه به x < 0 و جمع جملات متشابه',
        formula: 'x < 0 \\implies 3|x| = -3x \\implies B = -3x - 2x - 4y = -5x - 4y',
        points: 0.5,
        commonMistakeHint: 'چون x منفی است، خروجی قدرمطلق آن باید قرینه شود تا مثبت گردد (-3x).'
      }
    ]
  },
  {
    id: 3,
    title: 'سوال ۳ امتحان نهایی (جمع و تفریق رادیکال‌ها و گویا کردن مخرج)',
    totalPoints: 1.5,
    topic: 'ساده‌سازی رادیکال‌ها و گویا کردن مخرج کسر (صفحه ۷۲ تا ۷۶ کتاب)',
    promptText: 'ابتدا هر رادیکال را به ساده‌ترین صورت نوشته، مخرج کسر را گویا کنید و حاصل نهایی را بیابید:',
    promptLatex: 'C = 2\\sqrt{45} - \\sqrt{20} + \\frac{15}{\\sqrt{5}}',
    finalAnswerLatex: 'C = 6\\sqrt{5} - 2\\sqrt{5} + 3\\sqrt{5} = 7\\sqrt{5}',
    steps: [
      {
        id: 'q3-s1',
        title: 'تجزیه اعداد زیر رادیکال به حاصل‌ضرب مربع کامل',
        formula: '2\\sqrt{9 \\times 5} = 6\\sqrt{5} \\quad , \\quad \\sqrt{4 \\times 5} = 2\\sqrt{5}',
        points: 0.5,
        commonMistakeHint: 'عدد خارج‌شده از رادیکال باید در ضریب پشت رادیکال ضرب شود (۲ ضربدر ۳ برابر ۶).'
      },
      {
        id: 'q3-s2',
        title: 'گویا کردن مخرج کسر با ضرب در عامل گویاکننده',
        formula: '\\frac{15}{\\sqrt{5}} \\times \\frac{\\sqrt{5}}{\\sqrt{5}} = \\frac{15\\sqrt{5}}{5} = 3\\sqrt{5}',
        points: 0.5,
        commonMistakeHint: 'فراموش نکنید بعد از گویا کردن، عدد ۱۵ در صورت را با ۵ در مخرج ساده کنید.'
      },
      {
        id: 'q3-s3',
        title: 'فاکتورگیری از رادیکال متشابه و محاسبه ضریب نهایی',
        formula: '(6 - 2 + 3)\\sqrt{5} = 7\\sqrt{5}',
        points: 0.5,
        commonMistakeHint: 'در جمع رادیکال‌ها فقط ضرایب با هم جمع می‌شوند و عدد زیر رادیکال (۵) تغییر نمی‌کند.'
      }
    ]
  },
  {
    id: 4,
    title: 'سوال ۴ امتحان نهایی (نماد علمی در محاسبات کسری)',
    totalPoints: 1.5,
    topic: 'نماد علمی اعداد بسیار بزرگ و بسیار کوچک (صفحه ۶۴ تا ۶۶ کتاب)',
    promptText: 'حاصل عبارت زیر را محاسبه کرده و پاسخ نهایی را حتماً به صورت نماد علمی استاندارد بنویسید:',
    promptLatex: 'D = \\frac{0.00048 \\times 10^{7}}{1.2 \\times 10^{-3}}',
    finalAnswerLatex: 'D = \\frac{4.8 \\times 10^{3}}{1.2 \\times 10^{-3}} = 4 \\times 10^{6}',
    steps: [
      {
        id: 'q4-s1',
        title: 'تبدیل صورت کسر به نماد علمی یا توان پایه ۱۰',
        formula: '0.00048 = 4.8 \\times 10^{-4} \\implies 4.8 \\times 10^{-4} \\times 10^{7} = 4.8 \\times 10^{3}',
        points: 0.5,
        commonMistakeHint: 'در حرکت ممیز به سمت راست (۴ رقم)، توان ۱۰ به اندازه ۴ واحد کاهش می‌یابد.'
      },
      {
        id: 'q4-s2',
        title: 'تقسیم بخش عددی و اعمال قانون تقسیم توان‌ها با پایه یکسان',
        formula: '\\frac{4.8}{1.2} = 4 \\quad , \\quad \\frac{10^{3}}{10^{-3}} = 10^{3 - (-3)} = 10^{6}',
        points: 0.5,
        commonMistakeHint: 'در تقسیم توان‌ها، توان مخرج از توان صورت کم می‌شود: ۳ منهای (منفی ۳) برابر +۶ است، نه صفر!'
      },
      {
        id: 'q4-s3',
        title: 'بررسی شرط استاندارد بودن نماد علمی نهایی (۱ تا ۱۰)',
        formula: 'D = 4 \\times 10^{6} \\quad (1 \\le 4 < 10)',
        points: 0.5,
        commonMistakeHint: 'بخش عددی نماد علمی باید بزرگ‌تر یا مساوی ۱ و اکیداً کوچک‌تر از ۱۰ باشد.'
      }
    ]
  }
];

const SAMPAD_QUESTIONS: SampadQuestion[] = [
  {
    id: 101,
    source: 'آزمون ورودی تیزهوشان (سمپاد) - تیپ رادیکال‌های مرکب',
    difficulty: 'تیزهوشان (سمپاد)',
    promptText: 'حاصل عبارت رادیکالی تو در توی زیر کدام است؟',
    promptLatex: '\\sqrt{7 + 4\\sqrt{3}} - \\sqrt{7 - 4\\sqrt{3}} = ?',
    options: [
      { id: 1, latex: '4', isTrap: true, trapReason: 'تله جمع دو عبارت به‌جای تفریق آن‌ها: (2+√3) + (2-√3) = 4.' },
      { id: 2, latex: '2\\sqrt{3}' },
      { id: 3, latex: '0', isTrap: true, trapReason: 'تله فرض برابر بودن دو رادیکال مزدوج.' },
      { id: 4, latex: '4\\sqrt{3}', isTrap: true, trapReason: 'تله فراموش کردن جذر گرفتن از جملات اتحاد مربع کامل.' }
    ],
    correctOptionId: 2,
    detailedSolution: 'عبارت زیر هر رادیکال را به اتحاد مربع دوجمله‌ای تبدیل می‌کنیم:',
    detailedSolutionLatex: '7 \\pm 4\\sqrt{3} = 4 + 3 \\pm 2(2)(\\sqrt{3}) = (2 \\pm \\sqrt{3})^2 \\implies |2+\\sqrt{3}| - |2-\\sqrt{3}| = (2+\\sqrt{3}) - (2-\\sqrt{3}) = 2\\sqrt{3}',
    shortcutTip: 'تکنیک ۱۰ ثانیه‌ای سمپاد: عدد ۷ را به جمع دو عدد (۴ و ۳) بشکنید که ضربشان برابر مربعِ ضریب رادیکال (۱۲) شود!'
  },
  {
    id: 102,
    source: 'آزمون ورودی تیزهوشان (سمپاد) - تیپ مجموع تلسکوپی گویاسازی',
    difficulty: 'تیزهوشان (سمپاد)',
    promptText: 'حاصل مجموع ۹۹ کسر رادیکالی زیر برابر با کدام گزینه است؟',
    promptLatex: 'S = \\frac{1}{\\sqrt{1}+\\sqrt{2}} + \\frac{1}{\\sqrt{2}+\\sqrt{3}} + \\frac{1}{\\sqrt{3}+\\sqrt{4}} + \\dots + \\frac{1}{\\sqrt{99}+\\sqrt{100}}',
    options: [
      { id: 1, latex: '10', isTrap: true, trapReason: 'تله فراموش کردن جمله اول (√1 = 1) در حذف تلسکوپی.' },
      { id: 2, latex: '11', isTrap: true, trapReason: 'تله جمع کردن کران بالا و کران پایین (10 + 1) به‌جای تفریق.' },
      { id: 3, latex: '9' },
      { id: 4, latex: '\\sqrt{100} - \\sqrt{99}', isTrap: true, trapReason: 'تله در نظر گرفتن فقط آخرین جمله سری.' }
    ],
    correctOptionId: 3,
    detailedSolution: 'با ضرب صورت و مخرج هر کسر در مزدوج مخرج، جملات میانی به صورت تلسکوپی حذف می‌شوند:',
    detailedSolutionLatex: '\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt{k} \\implies S = (\\sqrt{2}-\\sqrt{1}) + (\\sqrt{3}-\\sqrt{2}) + \\dots + (\\sqrt{100}-\\sqrt{99}) = \\sqrt{100} - \\sqrt{1} = 10 - 1 = 9',
    shortcutTip: 'فرمول طلایی مجموع تلسکوپی رادیکالی با گام ۱: همیشه برابر است با (بزرگ‌ترین رادیکال منهای کوچک‌ترین رادیکال).'
  },
  {
    id: 103,
    source: 'آزمون ورودی نمونه دولتی و سمپاد - معادله نمایی و توان',
    difficulty: 'نمونه دولتی ممتاز',
    promptText: 'اگر معادله توانی زیر برقرار باشد، مقدار عبارت رادیکالی خواسته شده کدام است؟',
    promptLatex: '2^{x+2} + 2^{x+1} + 2^{x} = 56 \\implies \\sqrt[x]{64} = ?',
    options: [
      { id: 1, latex: '4' },
      { id: 2, latex: '8', isTrap: true, trapReason: 'تله به دست آوردن x=2 به علت اشتباه در فاکتورگیری از 2^x.' },
      { id: 3, latex: '2', isTrap: true, trapReason: 'تله محاسبه ریشه ششم ۶۴ به‌جای ریشه سوم.' },
      { id: 4, latex: '3', isTrap: true, trapReason: 'تله نوشتن خود مقدار x=3 به‌جای جایگذاری در فرجه رادیکال!' }
    ],
    correctOptionId: 1,
    detailedSolution: 'از کوچک‌ترین توان یعنی 2^x فاکتور می‌گیریم:',
    detailedSolutionLatex: '2^x (2^2 + 2^1 + 1) = 56 \\implies 2^x (4 + 2 + 1) = 56 \\implies 7 \\times 2^x = 56 \\implies 2^x = 8 \\implies x = 3 \\implies \\sqrt[3]{64} = 4',
    shortcutTip: 'در جمع توان‌های هم‌پایه، همیشه از کوچک‌ترین توان فاکتور بگیرید؛ هرگز پایه‌ها را با هم جمع نکنید!'
  },
  {
    id: 104,
    source: 'آزمون ورودی تیزهوشان (سمپاد) - تعداد ارقام و نماد علمی پیشرفته',
    difficulty: 'تیزهوشان (سمپاد)',
    promptText: 'عدد بزرگ زیر در مبنای ده چند رقمی است؟',
    promptLatex: 'N = 8^{5} \\times 25^{7}',
    options: [
      { id: 1, latex: '14', isTrap: true, trapReason: 'تله شمارش فقط تعداد صفرها (10^14) و فراموش کردن رقم ۵ پشت آن.' },
      { id: 2, latex: '15' },
      { id: 3, latex: '16', isTrap: true, trapReason: 'تله جمع کردن توان‌های اولیه (5 + 14) بدون ساختن جفت‌های 2×5.' },
      { id: 4, latex: '13', isTrap: true, trapReason: 'تله اشتباه در تبدیل 8^5 به 2^15.' }
    ],
    correctOptionId: 2,
    detailedSolution: 'پایه‌ها را به عوامل اول ۲ و ۵ تجزیه می‌کنیم تا توان‌های ۱۰ ساخته شوند:',
    detailedSolutionLatex: 'N = (2^3)^5 \\times (5^2)^7 = 2^{15} \\times 5^{14} = 2^1 \\times (2^{14} \\times 5^{14}) = 2 \\times 10^{14} \\implies 1 + 14 = 15 \\text{ digits}',
    shortcutTip: 'تعداد ارقام عدد a × 10^n برابر است با (تعداد ارقام عدد صحیح a) به علاوه n.'
  }
];

export const Phase6NationalSampadHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'national' | 'sampad' | 'printable'>('national');

  // State for Sub-tab 1: National Final Exam Rubric Grader
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({
    'q1-s1': true,
    'q1-s2': true,
    'q2-s1': true,
  });
  const [studentNotes, setStudentNotes] = useState<Record<number, string>>({});
  const [showOfficialKey, setShowOfficialKey] = useState<Record<number, boolean>>({ 1: true });

  // State for Sub-tab 2: SAMPAD Simulator with 1-to-3 Negative Marking
  const [sampadAnswers, setSampadAnswers] = useState<Record<number, number | null>>({});
  const [sampadTimerRunning, setSampadTimerRunning] = useState(false);
  const [sampadSecondsLeft, setSampadSecondsLeft] = useState(480); // 8 minutes for 4 SAMPAD questions
  const [sampadSubmitted, setSampadSubmitted] = useState(false);

  // State for Sub-tab 3: Printable Exam Sheet config
  const [schoolName, setSchoolName] = useState('دبیرستان دوره اول نمونه دولتی / استعدادهای درخشان');
  const [studentName, setStudentName] = useState('دانش‌آموز پایه نهم');
  const [includeAnswerKeyInPrint, setIncludeAnswerKeyInPrint] = useState(true);

  useEffect(() => {
    if (!sampadTimerRunning || sampadSubmitted) return;
    const timer = setInterval(() => {
      setSampadSecondsLeft((prev) => {
        if (prev <= 1) {
          setSampadTimerRunning(false);
          setSampadSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [sampadTimerRunning, sampadSubmitted]);

  const toggleRubricStep = (stepId: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  // Calculate National Final Exam Score out of 6.0 (and scaled to 20)
  const totalRubricPossible = FINAL_EXAM_QUESTIONS.reduce((acc, q) => acc + q.totalPoints, 0);
  const earnedRubricScore = FINAL_EXAM_QUESTIONS.reduce((acc, q) => {
    const qEarned = q.steps.reduce((sAcc, step) => sAcc + (checkedSteps[step.id] ? step.points : 0), 0);
    return acc + qEarned;
  }, 0);
  const scaledTo20 = ((earnedRubricScore / totalRubricPossible) * 20).toFixed(2);

  // Calculate SAMPAD Negative Marking Stats (1-to-3 formula)
  const sampadStats = React.useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    SAMPAD_QUESTIONS.forEach((q) => {
      const ans = sampadAnswers[q.id];
      if (!ans) blank++;
      else if (ans === q.correctOptionId) correct++;
      else wrong++;
    });
    const total = SAMPAD_QUESTIONS.length;
    const rawPercent = ((correct / total) * 100).toFixed(1);
    const netPercentNum = (((3 * correct - wrong) / (3 * total)) * 100);
    const netPercent = netPercentNum.toFixed(1);
    return { correct, wrong, blank, total, rawPercent, netPercent, netPercentNum };
  }, [sampadAnswers]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-indigo-200 p-4 md:p-6 my-6">
      {/* Phase 6 Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-indigo-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 mb-2">
            ✨ ماژول تخصصی: سنجش رسمی نهایی و تیزهوشان (بدون تغییر در ماژول‌های تخصصی)
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            شبیه‌ساز امتحان نهایی کشوری (بارم ۰.۲۵) و آزمون ورودی تیزهوشان (سمپاد)
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            تصحیح گام‌به‌گام تشریحی بر اساس کلید رسمی آموزش و پرورش + محاسبه‌گر درصد خالص سمپاد با نمره منفی (۱ به ۳) و برگه امتحانی قابل چاپ
          </p>
        </div>

        {/* Sub-tab Selector */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('national')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'national'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📝 ۱. تصحیح تشریحی نهایی (بارم ۰.۲۵)
          </button>
          <button
            onClick={() => setSubTab('sampad')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'sampad'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🏆 ۲. شبیه‌ساز سمپاد (با نمره منفی ۱ به ۳)
          </button>
          <button
            onClick={() => setSubTab('printable')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'printable'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🖨️ ۳. برگه رسمی امتحان نهایی (PDF/چاپ)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: NATIONAL FINAL EXAM RUBRIC GRADER */}
      {subTab === 'national' && (
        <div className="space-y-6">
          {/* Live Scoreboard Banner */}
          <div className="bg-gradient-to-l from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm md:text-base font-bold text-indigo-950">
                کارنامه زنده بارم‌بندی تشریحی (مقیاس ۰.۲۵ نمره‌ای خردادماه)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                گام‌هایی که در راه‌حل تشریحی خود رعایت کرده‌اید را تیک بزنید تا نمره دقیق شما طبق کلید مصحح آموزش و پرورش محاسبه شود.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white px-4 py-2 rounded-xl border border-indigo-200 text-center">
                <div className="text-xs text-slate-500">نمره بارم فصل ۴</div>
                <div className="text-lg font-extrabold text-indigo-700">
                  {earnedRubricScore.toFixed(2)} از {totalRubricPossible.toFixed(2)}
                </div>
              </div>
              <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow text-center">
                <div className="text-xs text-indigo-100">معادل از ۲۰ نمره نهایی</div>
                <div className="text-lg font-extrabold">{scaledTo20} / 20</div>
              </div>
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-5">
            {FINAL_EXAM_QUESTIONS.map((q) => {
              const qEarned = q.steps.reduce(
                (acc, step) => acc + (checkedSteps[step.id] ? step.points : 0),
                0
              );
              return (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-2xl p-4 md:p-5 bg-slate-50/60 hover:bg-white transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-800 ml-2">
                        بارم کل: {q.totalPoints} نمره
                      </span>
                      <span className="text-xs text-slate-500">{q.topic}</span>
                      <h4 className="text-base font-extrabold text-slate-900 mt-1">{q.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                        نمره مکتسبه شما: {qEarned.toFixed(2)} از {q.totalPoints}
                      </span>
                      <button
                        onClick={() =>
                          setShowOfficialKey((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800"
                      >
                        {showOfficialKey[q.id] ? 'مخفی کردن کلید مصحح' : 'مشاهده کلید مصحح'}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 mb-2">{q.promptText}</p>
                  <div className="bg-white border border-slate-200 rounded-xl p-3 my-2">
                    <Latex math={q.promptLatex} block />
                  </div>

                  {/* Student Scratch Textarea */}
                  <div className="my-3">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      پیش‌نویس راه‌حل تشریحی شما (اختیاری - برای مقایسه با کلید بارم‌بندی):
                    </label>
                    <input
                      type="text"
                      value={studentNotes[q.id] || ''}
                      onChange={(e) =>
                        setStudentNotes((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="مراحل راه‌حل یا پاسخ نهایی خود را اینجا بنویسید و سپس گام‌های زیر را بررسی کنید..."
                      className="w-full text-xs md:text-sm px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 bg-white"
                    />
                  </div>

                  {/* Rubric Steps Breakdown */}
                  {showOfficialKey[q.id] && (
                    <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-3">
                      <div className="text-xs font-bold text-indigo-900 mb-1">
                        ریز بارم‌بندی رسمی مصحح آموزش و پرورش (روی هر گام کلیک کنید تا وضعیت تسلط تغییر کند):
                      </div>
                      {q.steps.map((step) => {
                        const isChecked = !!checkedSteps[step.id];
                        return (
                          <div
                            key={step.id}
                            onClick={() => toggleRubricStep(step.id)}
                            className={`cursor-pointer p-3 rounded-xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300'
                                : 'bg-rose-50/60 border-rose-200'
                            }`}
                          >
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => {}}
                                  className="w-4 h-4 accent-emerald-600"
                                />
                                <span className="text-xs md:text-sm font-bold text-slate-900">
                                  {step.title}
                                </span>
                                <span
                                  className={`text-xs font-extrabold px-2 py-0.5 rounded ${
                                    isChecked
                                      ? 'bg-emerald-200 text-emerald-900'
                                      : 'bg-rose-200 text-rose-900'
                                  }`}
                                >
                                  {isChecked ? `+${step.points} نمره` : `۰ از ${step.points} نمره`}
                                </span>
                              </div>
                              <div className="text-xs text-slate-600 pr-6">
                                ⚠️ {step.commonMistakeHint}
                              </div>
                            </div>
                            <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 self-end md:self-center">
                              <Latex math={step.formula} />
                            </div>
                          </div>
                        );
                      })}
                      <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-2.5 flex flex-wrap items-center justify-between text-xs font-bold text-indigo-950">
                        <span>پاسخ کامل کلید نهایی:</span>
                        <Latex math={q.finalAnswerLatex} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SAMPAD / TIZHOOSHAN NEGATIVE MARKING SIMULATOR */}
      {subTab === 'sampad' && (
        <div className="space-y-6">
          {/* SAMPAD Control & Negative Marking Formula Header */}
          <div className="bg-gradient-to-l from-purple-50 to-fuchsia-50 border border-purple-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-purple-600 text-white text-xs font-bold">
                  قانون نمره منفی ۱ به ۳
                </span>
                <h3 className="text-sm md:text-base font-extrabold text-purple-950">
                  شبیه‌ساز دفترچه تحلیلی آزمون ورودی تیزهوشان (سمپاد) و نمونه دولتی
                </h3>
              </div>
              <p className="text-xs text-slate-600">
                هر پاسخ صحیح ۳ امتیاز مثبت و هر پاسخ غلط ۱ امتیاز منفی دارد. اگر به گزینه‌ای شک دارید، می‌توانید آن را «نزده (سفید)» بگذارید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-white border border-purple-200 px-3.5 py-2 rounded-xl text-center">
                <div className="text-[11px] text-slate-500">زمان باقی‌مانده</div>
                <div className="text-base font-extrabold text-purple-800 font-mono">
                  {formatTime(sampadSecondsLeft)}
                </div>
              </div>
              <button
                onClick={() => {
                  if (sampadSubmitted) {
                    setSampadSubmitted(false);
                    setSampadAnswers({});
                    setSampadSecondsLeft(480);
                    setSampadTimerRunning(true);
                  } else {
                    setSampadTimerRunning(!sampadTimerRunning);
                  }
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow"
              >
                {sampadSubmitted
                  ? '🔄 شروع مجدد آزمون سمپاد'
                  : sampadTimerRunning
                  ? '⏸ توقف تایمر'
                  : '▶️ شروع تایمر رسمی (۸ دقیقه)'}
              </button>
              {!sampadSubmitted && (
                <button
                  onClick={() => {
                    setSampadTimerRunning(false);
                    setSampadSubmitted(true);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow"
                >
                  ✅ ثبت برگ و محاسبه درصد با نمره منفی
                </button>
              )}
            </div>
          </div>

          {/* Live Negative Marking Analytics Dashboard */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
              <div className="text-xs text-emerald-700 font-bold">پاسخ صحیح (+۳)</div>
              <div className="text-xl font-extrabold text-emerald-900">{sampadStats.correct}</div>
            </div>
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-center">
              <div className="text-xs text-rose-700 font-bold">پاسخ غلط (-۱)</div>
              <div className="text-xl font-extrabold text-rose-900">{sampadStats.wrong}</div>
            </div>
            <div className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-center">
              <div className="text-xs text-slate-600 font-bold">نزده / سفید (۰)</div>
              <div className="text-xl font-extrabold text-slate-800">{sampadStats.blank}</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
              <div className="text-xs text-blue-700 font-bold">درصد خام (بدون منفی)</div>
              <div className="text-xl font-extrabold text-blue-900">%{sampadStats.rawPercent}</div>
            </div>
            <div className="bg-purple-600 text-white rounded-xl p-3 text-center shadow">
              <div className="text-xs text-purple-100 font-bold">درصد خالص سمپاد (با نمره منفی)</div>
              <div className="text-xl font-extrabold">%{sampadStats.netPercent}</div>
            </div>
          </div>

          {/* SAMPAD Questions */}
          <div className="space-y-5">
            {SAMPAD_QUESTIONS.map((q, idx) => {
              const selected = sampadAnswers[q.id] ?? null;
              return (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-2xl p-4 md:p-5 bg-white shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-purple-100 text-purple-900">
                      تست {idx + 1} — {q.source}
                    </span>
                    {selected !== null && (
                      <button
                        onClick={() =>
                          setSampadAnswers((prev) => ({ ...prev, [q.id]: null }))
                        }
                        className="text-xs text-slate-500 hover:text-rose-600 font-bold"
                      >
                        ✖ سفید گذاشتن این تست (حذف ریسک نمره منفی)
                      </button>
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-800 mt-2">{q.promptText}</p>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 my-3">
                    <Latex math={q.promptLatex} block />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 my-3">
                    {q.options.map((opt) => {
                      const isSelected = selected === opt.id;
                      const isCorrect = opt.id === q.correctOptionId;
                      let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                      if (sampadSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-bold';
                        }
                      } else if (isSelected) {
                        btnStyle = 'border-purple-600 bg-purple-50 text-purple-950 font-bold ring-2 ring-purple-200';
                      }

                      return (
                        <div key={opt.id} className="flex flex-col">
                          <button
                            onClick={() =>
                              setSampadAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                            }
                            className={`flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all text-right ${btnStyle}`}
                          >
                            <span className="text-xs font-bold">گزینه {opt.id}:</span>
                            <Latex math={opt.latex} />
                          </button>
                          {sampadSubmitted && opt.isTrap && (
                            <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 mt-1">
                              🪤 <strong>تله طراح سمپاد:</strong> {opt.trapReason}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {sampadSubmitted && (
                    <div className="mt-4 bg-purple-50/70 border border-purple-200 rounded-xl p-3.5 space-y-2">
                      <div className="text-xs font-extrabold text-purple-950">
                        💡 پاسخ تشریحی و تکنیک ۱۰ ثانیه‌ای سمپاد:
                      </div>
                      <p className="text-xs text-slate-700">{q.detailedSolution}</p>
                      <div className="bg-white border border-purple-100 rounded-lg p-2">
                        <Latex math={q.detailedSolutionLatex} block />
                      </div>
                      <div className="text-xs font-bold text-indigo-900 bg-indigo-100/70 px-3 py-1.5 rounded-lg">
                        ⚡ {q.shortcutTip}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: PRINTABLE OFFICIAL EXAM SHEET */}
      {subTab === 'printable' && (
        <div className="space-y-5">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div>
                <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                  نام دبیرستان / حوزه امتحانی:
                </label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-emerald-300 bg-white w-64"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-emerald-900 mb-1">
                  نام و نام خانوادگی دانش‌آموز:
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-emerald-300 bg-white w-48"
                />
              </div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-emerald-950 cursor-pointer mt-4">
                <input
                  type="checkbox"
                  checked={includeAnswerKeyInPrint}
                  onChange={(e) => setIncludeAnswerKeyInPrint(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600"
                />
                نمایش پاسخ‌نامه تشریحی و ریز بارم‌ها در برگه
              </label>
            </div>
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
            >
              🖨️ چاپ / ذخیره PDF برگه امتحانی
            </button>
          </div>

          {/* Official Exam Paper Preview */}
          <div className="border-2 border-slate-800 rounded-xl p-5 bg-white text-slate-900 space-y-4">
            <div className="border-b-2 border-slate-800 pb-3 grid grid-cols-1 md:grid-cols-3 gap-2 text-xs font-bold">
              <div>
                <div>جمهوری اسلامی ایران - وزارت آموزش و پرورش</div>
                <div>حوزه / مدرسه: {schoolName}</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-extrabold">آزمون استاندارد ریاضی پایه نهم (فصل ۴: توان و ریشه)</div>
                <div>منطبق بر بارم‌بندی رسمی امتحانات هماهنگ کشوری</div>
              </div>
              <div className="md:text-left">
                <div>نام دانش‌آموز: {studentName}</div>
                <div>بارم کل این برگه: ۶ نمره تشریحی (معادل ۲۰)</div>
              </div>
            </div>

            <div className="space-y-4">
              {FINAL_EXAM_QUESTIONS.map((q) => (
                <div key={q.id} className="border-b border-slate-300 pb-3">
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span>
                      {q.id}. {q.promptText}
                    </span>
                    <span className="px-2 py-0.5 border border-slate-800 rounded">
                      بارم: {q.totalPoints} نمره
                    </span>
                  </div>
                  <div className="my-2">
                    <Latex math={q.promptLatex} block />
                  </div>
                  {includeAnswerKeyInPrint ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs space-y-1">
                      <div className="font-bold text-emerald-800">کلید تصحیح و ریز بارم:</div>
                      {q.steps.map((s) => (
                        <div key={s.id} className="flex items-center justify-between">
                          <span>• {s.title} ({s.points} نمره):</span>
                          <Latex math={s.formula} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-14 border border-dashed border-slate-300 rounded-lg my-1 flex items-center justify-center text-[11px] text-slate-400">
                      محل نوشتن راه‌حل تشریحی دانش‌آموز
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
