import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

type SolverMode = 'radical' | 'rationalize' | 'sci' | 'exponent' | 'factor';

interface ExamTrapItem {
  id: number;
  chapter: string;
  title: string;
  dangerLevel: 'بحرانی (نهایی و سمپاد)' | 'پرتکرار امتحانی' | 'تله تیزهوشان';
  wrongLatex: string;
  correctLatex: string;
  whyStudentsFail: string;
  goldenRule: string;
  miniQuizPromptLatex: string;
  miniQuizOptions: { id: number; latex: string; isCorrect: boolean }[];
}

const EXAM_TRAPS_DATABASE: ExamTrapItem[] = [
  {
    id: 1,
    chapter: 'فصل ۴: توان و ریشه',
    title: 'تله پرانتز در توان صفر: (-a)^0 در برابر -a^0',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: '-7^0 = +1',
    correctLatex: '-7^0 = -(7^0) = -1 \\quad , \\quad (-7)^0 = +1',
    whyStudentsFail: 'دانش‌آموز به محض دیدن توان صفر، بدون توجه به نبودن پرانتز، کل عدد منفی را برابر +1 قرار می‌دهد.',
    goldenRule: 'توان صفر فقط روی نمادی اثر می‌کند که بلافاصله زیر آن است؛ بدون پرانتز، منفی بیرون توان می‌ماند.',
    miniQuizPromptLatex: '-9^0 + (-9)^0 = ?',
    miniQuizOptions: [
      { id: 1, latex: '2', isCorrect: false },
      { id: 2, latex: '0', isCorrect: true },
      { id: 3, latex: '-2', isCorrect: false }
    ]
  },
  {
    id: 2,
    chapter: 'فصل ۴: توان و ریشه',
    title: 'تله منفی کردن عدد در توان منفی به‌جای معکوس کردن',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: '\\left(\\frac{2}{5}\\right)^{-2} = -\\frac{4}{25}',
    correctLatex: '\\left(\\frac{2}{5}\\right)^{-2} = \\left(\\frac{5}{2}\\right)^{2} = +\\frac{25}{4}',
    whyStudentsFail: 'علامت منفی در توان را با علامت منفی در ضریب اشتباه می‌گیرند.',
    goldenRule: 'توان منفی هیچ ربطی به منفی شدن علامت عبارت ندارد؛ توان منفی فقط جای صورت و مخرج را عوض می‌کند.',
    miniQuizPromptLatex: '\\left(-\\frac{1}{3}\\right)^{-2} = ?',
    miniQuizOptions: [
      { id: 1, latex: '+9', isCorrect: true },
      { id: 2, latex: '-9', isCorrect: false },
      { id: 3, latex: '+\\frac{1}{9}', isCorrect: false }
    ]
  },
  {
    id: 3,
    chapter: 'فصل ۴: توان و ریشه',
    title: 'تله خطرناک پخش کردن رادیکال روی جمع و تفریق',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: '\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 3 + 4 = 7',
    correctLatex: '\\sqrt{9 + 16} = \\sqrt{25} = 5',
    whyStudentsFail: 'قانون ضرب رادیکال‌ها را به اشتباه به جمع و تفریق زیر رادیکال تعمیم می‌دهند.',
    goldenRule: 'رادیکال هرگز روی جمع و تفریق پخش نمی‌شود! اول داخل رادیکال را جمع یا تفریق کنید، بعد ریشه بگیرید.',
    miniQuizPromptLatex: '\\sqrt{100 - 36} = ?',
    miniQuizOptions: [
      { id: 1, latex: '4', isCorrect: false },
      { id: 2, latex: '8', isCorrect: true },
      { id: 3, latex: '14', isCorrect: false }
    ]
  },
  {
    id: 4,
    chapter: 'فصل ۴: توان و ریشه',
    title: 'تله حذف رادیکال فرجه زوج بدون قدرمطلق برای متغیر منفی',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: 'x < 0 \\implies \\sqrt{x^2} = x',
    correctLatex: 'x < 0 \\implies \\sqrt{x^2} = |x| = -x',
    whyStudentsFail: 'توان ۲ را مستقیم با رادیکال خط می‌زنند بدون اینکه بررسی کنند خروجی رادیکال زوج باید نامنفی باشد.',
    goldenRule: 'هرگاه توان زوج با فرجه زوج ساده شود، گذاشتن قدرمطلق |x| اجباری است؛ اگر x منفی باشد، خروجی -x است.',
    miniQuizPromptLatex: 'a < 0 \\implies \\sqrt{25a^2} = ?',
    miniQuizOptions: [
      { id: 1, latex: '5a', isCorrect: false },
      { id: 2, latex: '-5a', isCorrect: true },
      { id: 3, latex: '25a', isCorrect: false }
    ]
  },
  {
    id: 5,
    chapter: 'فصل ۴: توان و ریشه',
    title: 'تله تقسیم توان‌های ۱۰ با توان منفی در مخرج',
    dangerLevel: 'پرتکرار امتحانی',
    wrongLatex: '\\frac{10^6}{10^{-2}} = 10^{6 - 2} = 10^4',
    correctLatex: '\\frac{10^6}{10^{-2}} = 10^{6 - (-2)} = 10^8',
    whyStudentsFail: 'در فرمول تفاضل توان‌ها، منفیِ فرمول را با منفیِ توان مخرج یکی فرض می‌کنند.',
    goldenRule: 'وقتی توان از مخرج به صورت می‌آید، علامت آن قرینه می‌شود: توان -2 در مخرج، به +2 در صورت تبدیل می‌شود.',
    miniQuizPromptLatex: '\\frac{10^4}{10^{-3}} = ?',
    miniQuizOptions: [
      { id: 1, latex: '10^1', isCorrect: false },
      { id: 2, latex: '10^7', isCorrect: true },
      { id: 3, latex: '10^{-12}', isCorrect: false }
    ]
  },
  {
    id: 6,
    chapter: 'فصل ۲: عددهای حقیقی',
    title: 'تله قدرمطلق عبارت‌های گنگ مثل |π - 4| یا |√3 - 2|',
    dangerLevel: 'تله تیزهوشان',
    wrongLatex: '|\\sqrt{3} - 2| = \\sqrt{3} + 2',
    correctLatex: '\\sqrt{3} \\approx 1.73 < 2 \\implies |\\sqrt{3} - 2| = 2 - \\sqrt{3}',
    whyStudentsFail: 'فکر می‌کنند قدرمطلق همیشه علامت منفیِ وسط دو عدد را به مثبت تبدیل می‌کند!',
    goldenRule: 'برای حذف قدرمطلق از تفاضل دو عدد، همیشه «عدد بزرگ‌تر منهای عدد کوچک‌تر» را بنویسید.',
    miniQuizPromptLatex: '|\\pi - 4| = ? \\quad (\\pi \\approx 3.14)',
    miniQuizOptions: [
      { id: 1, latex: '\\pi - 4', isCorrect: false },
      { id: 2, latex: '4 - \\pi', isCorrect: true },
      { id: 3, latex: '\\pi + 4', isCorrect: false }
    ]
  },
  {
    id: 7,
    chapter: 'فصل ۱: مجموعه‌ها',
    title: 'تله تعداد اعضای مجموعه {∅} در برابر مجموعه تهی ∅',
    dangerLevel: 'پرتکرار امتحانی',
    wrongLatex: 'A = \\{\\varnothing\\} \\implies n(A) = 0',
    correctLatex: 'A = \\{\\varnothing\\} \\implies n(A) = 1',
    whyStudentsFail: 'نماد تهی داخل آکولاد را به معنای خالی بودن مجموعه می‌گیرند.',
    goldenRule: 'هر چیزی که داخل آکولاد { } قرار بگیرد یک عضو محسوب می‌شود؛ مثل جعبه‌ای که داخل آن یک جعبه خالی است.',
    miniQuizPromptLatex: 'B = \\{\\varnothing, \\{\\varnothing\\}\\} \\implies n(B) = ?',
    miniQuizOptions: [
      { id: 1, latex: '0', isCorrect: false },
      { id: 2, latex: '1', isCorrect: false },
      { id: 3, latex: '2', isCorrect: true }
    ]
  },
  {
    id: 8,
    chapter: 'فصل ۵: عبارت‌های جبری',
    title: 'تله فراموش کردن جمله وسط (2ab) در اتحاد مربع دوجمله‌ای',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: '(x + 3)^2 = x^2 + 9',
    correctLatex: '(x + 3)^2 = x^2 + 6x + 9',
    whyStudentsFail: 'توان ۲ را فقط به جمله اول و دوم می‌دهند و دو برابر اولی در دومی را جا می‌اندازند.',
    goldenRule: 'مربع دوجمله‌ای همیشه ۳ جمله دارد: مربع اولی + دو برابر اولی در دومی + مربع دومی.',
    miniQuizPromptLatex: '(\\sqrt{5} - 1)^2 = ?',
    miniQuizOptions: [
      { id: 1, latex: '4', isCorrect: false },
      { id: 2, latex: '6 - 2\\sqrt{5}', isCorrect: true },
      { id: 3, latex: '6', isCorrect: false }
    ]
  },
  {
    id: 9,
    chapter: 'فصل ۳: استدلال هندسی',
    title: 'تله نسبت مساحت دو مثلث متشابه (k به جای k^2)',
    dangerLevel: 'تله تیزهوشان',
    wrongLatex: '\\frac{a_1}{a_2} = 3 \\implies \\frac{S_1}{S_2} = 3',
    correctLatex: '\\frac{a_1}{a_2} = k = 3 \\implies \\frac{S_1}{S_2} = k^2 = 9',
    whyStudentsFail: 'نسبت مساحت‌ها را مثل نسبت محیط‌ها برابر با خود نسبت تشابه k در نظر می‌گیرند.',
    goldenRule: 'نسبت اجزای خطی و محیط برابر k است، اما نسبت مساحت دو شکل متشابه همیشه برابر مجذور نسبت تشابه (k²) است.',
    miniQuizPromptLatex: 'k = \\frac{2}{5} \\implies \\frac{S_1}{S_2} = ?',
    miniQuizOptions: [
      { id: 1, latex: '\\frac{4}{25}', isCorrect: true },
      { id: 2, latex: '\\frac{2}{5}', isCorrect: false },
      { id: 3, latex: '\\frac{8}{125}', isCorrect: false }
    ]
  },
  {
    id: 10,
    chapter: 'فصل ۷: عبارت‌های گویا',
    title: 'تله تعیین مقادیر غیرمجاز بعد از ساده کردن صورت و مخرج',
    dangerLevel: 'بحرانی (نهایی و سمپاد)',
    wrongLatex: 'A = \\frac{x - 2}{(x - 2)(x + 5)} = \\frac{1}{x + 5} \\implies x \\neq -5',
    correctLatex: 'x \\neq 2 \\quad \\text{AND} \\quad x \\neq -5',
    whyStudentsFail: 'ابتدا عامل مشترک (x-2) را خط می‌زنند و بعد ریشه مخرج را پیدا می‌کنند!',
    goldenRule: 'مقادیر غیرمجاز عبارت گویا را همیشه در «گام صفرم» و قبل از هرگونه ساده‌سازی از مخرج اولیه استخراج کنید.',
    miniQuizPromptLatex: '\\text{Forbidden values of } \\frac{x}{x(x-4)}:',
    miniQuizOptions: [
      { id: 1, latex: 'x = 4', isCorrect: false },
      { id: 2, latex: 'x = 0 , x = 4', isCorrect: true },
      { id: 3, latex: 'x = 0', isCorrect: false }
    ]
  },
  {
    id: 11,
    chapter: 'فصل ۶: خط و معادلات خطی',
    title: 'تله خواندن ضریب x به عنوان شیب قبل از تنها کردن y',
    dangerLevel: 'پرتکرار امتحانی',
    wrongLatex: '2y - 6x = 4 \\implies m = -6',
    correctLatex: '2y = 6x + 4 \\implies y = 3x + 2 \\implies m = +3',
    whyStudentsFail: 'بدون مرتب کردن معادله به فرم استاندارد y = mx + b، عدد کنار x را شیب خط می‌نامند.',
    goldenRule: 'تا زمانی که y در یک سمت تساوی تنها نشود و ضریب آن ۱ نگردد، ضریب x شیب خط نیست!',
    miniQuizPromptLatex: '3y + 9x = 12 \\implies m = ?',
    miniQuizOptions: [
      { id: 1, latex: '+9', isCorrect: false },
      { id: 2, latex: '-3', isCorrect: true },
      { id: 3, latex: '+3', isCorrect: false }
    ]
  },
  {
    id: 12,
    chapter: 'فصل ۸: حجم و مساحت',
    title: 'تله مساحت کل نیم‌کره توپر (2πr^2 به جای 3πr^2)',
    dangerLevel: 'تله تیزهوشان',
    wrongLatex: 'S_{\\text{hemisphere}} = \\frac{1}{2}(4\\pi r^2) = 2\\pi r^2',
    correctLatex: 'S_{\\text{total}} = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2',
    whyStudentsFail: 'مساحت کره را نصف می‌کنند اما فراموش می‌کنند که برشِ نیم‌کره یک قاعده دایره‌ای جدید به مساحت πr² ایجاد می‌کند.',
    goldenRule: 'مساحت کل نیم‌کره توپر شامل رویه گنبدی (2πr²) به علاوه دایره کف (πr²) یعنی 3πr² است.',
    miniQuizPromptLatex: 'r = 2 \\implies S_{\\text{solid hemisphere}} = ?',
    miniQuizOptions: [
      { id: 1, latex: '8\\pi', isCorrect: false },
      { id: 2, latex: '12\\pi', isCorrect: true },
      { id: 3, latex: '16\\pi', isCorrect: false }
    ]
  }
];

export const Phase10CustomSolverAndTrapsHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'solver' | 'traps'>('solver');

  // Solver Mode & Custom Inputs
  const [solverMode, setSolverMode] = useState<SolverMode>('radical');

  // Mode 1: Custom Radical Simplifier (k * sqrt(N) + m * sqrt(M))
  const [radCoeff1, setRadCoeff1] = useState<number>(2);
  const [radNum1, setRadNum1] = useState<number>(75);
  const [radCoeff2, setRadCoeff2] = useState<number>(3);
  const [radNum2, setRadNum2] = useState<number>(48);
  const [radOp, setRadOp] = useState<'+' | '-'>('+');

  // Mode 2: Custom Rationalizer (c / (sqrt(a) ± sqrt(b)) or c / sqrt(a))
  const [ratType, setRatType] = useState<'mono' | 'bino'>('bino');
  const [ratNumC, setRatNumC] = useState<number>(12);
  const [ratDenA, setRatDenA] = useState<number>(7);
  const [ratDenB, setRatDenB] = useState<number>(3);
  const [ratSign, setRatSign] = useState<'+' | '-'>('-');

  // Mode 3: Custom Scientific Notation Solver
  const [sciInputStr, setSciInputStr] = useState<string>('0.000064');
  const [sciSecondExp, setSciSecondExp] = useState<number>(8);

  // Mode 4: Custom Exponent Expression Solver: (a/b)^(-n) + (-c)^0 - c^0
  const [expNumA, setExpNumA] = useState<number>(2);
  const [expDenB, setExpDenB] = useState<number>(3);
  const [expPowN, setExpPowN] = useState<number>(2);
  const [expBaseC, setExpBaseC] = useState<number>(5);

  // Mode 5: Custom Algebraic Trinomial Factorizer: x^2 + bx + c
  const [quadB, setQuadB] = useState<number>(7);
  const [quadC, setQuadC] = useState<number>(12);

  // Sub-tab 2: Exam Traps Radar State
  const [chapterFilter, setChapterFilter] = useState<string>('همه فصل‌ها');
  const [trapQuizAnswers, setTrapQuizAnswers] = useState<Record<number, number>>({});

  // Helper: Factorize N into largest square s^2 * r
  const simplifySingleRadical = (coeff: number, n: number) => {
    const cleanN = Math.max(1, Math.min(10000, Math.floor(Math.abs(n))));
    let maxSquareRoot = 1;
    for (let i = Math.floor(Math.sqrt(cleanN)); i >= 2; i--) {
      if (cleanN % (i * i) === 0) {
        maxSquareRoot = i;
        break;
      }
    }
    const rem = cleanN / (maxSquareRoot * maxSquareRoot);
    const outCoeff = coeff * maxSquareRoot;
    return { cleanN, maxSquareRoot, squareVal: maxSquareRoot * maxSquareRoot, rem, outCoeff };
  };

  const radicalSolution = useMemo(() => {
    const r1 = simplifySingleRadical(radCoeff1, radNum1);
    const r2 = simplifySingleRadical(radCoeff2, radNum2);
    const canCombine = r1.rem === r2.rem;
    const combinedCoeff =
      radOp === '+' ? r1.outCoeff + r2.outCoeff : r1.outCoeff - r2.outCoeff;
    return { r1, r2, canCombine, combinedCoeff };
  }, [radCoeff1, radNum1, radCoeff2, radNum2, radOp]);

  // Helper: Scientific Notation step-by-step
  const sciSolution = useMemo(() => {
    const val = parseFloat(sciInputStr);
    if (isNaN(val) || val === 0) {
      return { valid: false, mantissa: 0, exp: 0, combinedExp: 0, shiftCount: 0, dir: 'راست' };
    }
    const absVal = Math.abs(val);
    const exp = Math.floor(Math.log10(absVal));
    const mantissa = Number((val / Math.pow(10, exp)).toFixed(4));
    const shiftCount = Math.abs(exp);
    const dir = exp < 0 ? 'راست (کاهش توان)' : 'چپ (افزایش توان)';
    const combinedExp = exp + sciSecondExp;
    return { valid: true, val, mantissa, exp, combinedExp, shiftCount, dir };
  }, [sciInputStr, sciSecondExp]);

  // Helper: Quadratic Trinomial Factorizer x^2 + bx + c
  const quadSolution = useMemo(() => {
    let foundP: number | null = null;
    let foundQ: number | null = null;
    for (let p = -100; p <= 100; p++) {
      const q = quadB - p;
      if (p * q === quadC) {
        foundP = p;
        foundQ = q;
        break;
      }
    }
    const delta = quadB * quadB - 4 * quadC;
    return { foundP, foundQ, delta };
  }, [quadB, quadC]);

  const filteredTraps = useMemo(() => {
    if (chapterFilter === 'همه فصل‌ها') return EXAM_TRAPS_DATABASE;
    return EXAM_TRAPS_DATABASE.filter((t) => t.chapter.includes(chapterFilter));
  }, [chapterFilter]);

  const shieldScore = useMemo(() => {
    let score = 0;
    EXAM_TRAPS_DATABASE.forEach((t) => {
      const picked = trapQuizAnswers[t.id];
      const correctOpt = t.miniQuizOptions.find((o) => o.isCorrect);
      if (picked && correctOpt && picked === correctOpt.id) score++;
    });
    return score;
  }, [trapQuizAnswers]);

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-violet-300 p-4 md:p-6 my-6">
      {/* Phase 10 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-violet-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-900 mb-2">
            🧮 فاز ۱۰ فعال شد: موتور حل‌کننده گام‌به‌گام عبارت‌های دلخواه + رادار تله‌های امتحانی
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            آزمایشگاه حل خط‌به‌خط عبارت‌های ورودی دانش‌آموز و سپر ضدتله امتحانات نهایی و سمپاد
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            هر عدد یا عبارتی را وارد کنید تا مراحل تجزیه، گویاسازی و ساده‌سازی آن خط‌به‌خط نمایش داده شود + رادار تعاملی خطاهای رایج
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('solver')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'solver'
                ? 'bg-violet-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🧮 ۱. حل‌کننده گام‌به‌گام عبارت دلخواه
          </button>
          <button
            onClick={() => setSubTab('traps')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'traps'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🛡️ ۲. رادار تله‌های امتحانی و آزمونک ضدتله
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: CUSTOM STEP-BY-STEP EXPRESSION SOLVER */}
      {subTab === 'solver' && (
        <div className="space-y-5">
          {/* 5 Solver Modes Selector */}
          <div className="bg-gradient-to-l from-violet-50 to-indigo-50 border border-violet-200 rounded-xl p-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-violet-950 ml-2">
              نوع عبارت ریاضی خود را انتخاب کنید:
            </span>
            {[
              { id: 'radical', label: '۱. ساده‌سازی و جمع دو رادیکال دلخواه' },
              { id: 'rationalize', label: '۲. گویا کردن مخرج (تک‌جمله‌ای و دوجمله‌ای مزدوج)' },
              { id: 'sci', label: '۳. تبدیل و ضرب نماد علمی هر عدد دلخواه' },
              { id: 'exponent', label: '۴. محاسبه توان منفی و توان صفر کسری' },
              { id: 'factor', label: '۵. تجزیه عبارت جبری (اتحاد جمله مشترک)' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setSolverMode(m.id as SolverMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  solverMode === m.id
                    ? 'bg-violet-700 text-white shadow'
                    : 'bg-white text-slate-700 border border-violet-200 hover:bg-violet-100/50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* MODE 1: CUSTOM RADICAL SIMPLIFIER */}
          {solverMode === 'radical' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                ورودی دلخواه شما برای ساده‌سازی و جمع/تفریق رادیکال‌ها:
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ضریب رادیکال اول (k₁):
                  </label>
                  <input
                    type="number"
                    value={radCoeff1}
                    onChange={(e) => setRadCoeff1(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    عدد زیر رادیکال اول (N₁):
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={radNum1}
                    onChange={(e) => setRadNum1(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    عملگر بین دو جمله:
                  </label>
                  <select
                    value={radOp}
                    onChange={(e) => setRadOp(e.target.value as '+' | '-')}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                  >
                    <option value="+">جمع (+)</option>
                    <option value="-">تفریق (-)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    ضریب رادیکال دوم (k₂):
                  </label>
                  <input
                    type="number"
                    value={radCoeff2}
                    onChange={(e) => setRadCoeff2(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    عدد زیر رادیکال دوم (N₂):
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={radNum2}
                    onChange={(e) => setRadNum2(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>

              {/* Step-by-Step Output */}
              <div className="space-y-3 bg-violet-50/50 border border-violet-200 rounded-xl p-4">
                <div className="text-xs font-extrabold text-violet-950">
                  ✅ مراحل حل گام‌به‌گام عبارت ورودی شما:
                </div>
                <div className="bg-white border border-violet-100 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-600 mb-1">گام ۱: نوشتن عبارت اولیه:</div>
                  <Latex
                    math={`E = ${radCoeff1}\\sqrt{${radicalSolution.r1.cleanN}} ${radOp} ${radCoeff2}\\sqrt{${radicalSolution.r2.cleanN}}`}
                    block
                  />
                </div>
                <div className="bg-white border border-violet-100 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-600 mb-1">
                    گام ۲: تجزیه هر عدد زیر رادیکال به بزرگ‌ترین عاملِ مربع کامل:
                  </div>
                  <Latex
                    math={`${radCoeff1}\\sqrt{${radicalSolution.r1.squareVal} \\times ${radicalSolution.r1.rem}} = ${radCoeff1} \\times ${radicalSolution.r1.maxSquareRoot}\\sqrt{${radicalSolution.r1.rem}} = ${radicalSolution.r1.outCoeff}\\sqrt{${radicalSolution.r1.rem}}`}
                    block
                  />
                  <Latex
                    math={`${radCoeff2}\\sqrt{${radicalSolution.r2.squareVal} \\times ${radicalSolution.r2.rem}} = ${radCoeff2} \\times ${radicalSolution.r2.maxSquareRoot}\\sqrt{${radicalSolution.r2.rem}} = ${radicalSolution.r2.outCoeff}\\sqrt{${radicalSolution.r2.rem}}`}
                    block
                  />
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  <div className="text-xs font-extrabold text-emerald-950 mb-1">
                    گام ۳: بررسی متشابه بودن رادیکال‌ها و پاسخ نهایی:
                  </div>
                  {radicalSolution.canCombine ? (
                    <Latex
                      math={`E = (${radicalSolution.r1.outCoeff} ${radOp} ${radicalSolution.r2.outCoeff})\\sqrt{${radicalSolution.r1.rem}} = ${radicalSolution.combinedCoeff}${
                        radicalSolution.r1.rem === 1 ? '' : `\\sqrt{${radicalSolution.r1.rem}}`
                      }`}
                      block
                    />
                  ) : (
                    <div className="space-y-1">
                      <Latex
                        math={`E = ${radicalSolution.r1.outCoeff}\\sqrt{${radicalSolution.r1.rem}} ${radOp} ${radicalSolution.r2.outCoeff}\\sqrt{${radicalSolution.r2.rem}}`}
                        block
                      />
                      <div className="text-xs font-bold text-amber-900">
                        📌 چون اعداد باقی‌مانده زیر رادیکال ({radicalSolution.r1.rem} و {radicalSolution.r2.rem}) برابر نیستند، این دو رادیکال متشابه نبوده و بیشتر از این با هم جمع نمی‌شوند.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: CUSTOM RATIONALIZER (MONOMIAL & BINOMIAL CONJUGATE) */}
          {solverMode === 'rationalize' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                  گویا کردن مخرج کسر دلخواه (تک‌جمله‌ای و مزدوج دوجمله‌ای):
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setRatType('mono')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      ratType === 'mono' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    مخرج تک‌جمله‌ای: c / √a
                  </button>
                  <button
                    onClick={() => setRatType('bino')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      ratType === 'bino' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    مخرج دوجمله‌ای (سمپاد): c / (√a ± √b)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    صورت کسر (c):
                  </label>
                  <input
                    type="number"
                    value={ratNumC}
                    onChange={(e) => setRatNumC(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    عدد زیر رادیکال اول (a):
                  </label>
                  <input
                    type="number"
                    min={2}
                    value={ratDenA}
                    onChange={(e) => setRatDenA(Math.max(2, Number(e.target.value) || 2))}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                {ratType === 'bino' && (
                  <>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        علامت مخرج:
                      </label>
                      <select
                        value={ratSign}
                        onChange={(e) => setRatSign(e.target.value as '+' | '-')}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                      >
                        <option value="-">منها (√a - √b)</option>
                        <option value="+">جمع (√a + √b)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        عدد زیر رادیکال دوم (b ≠ a):
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={ratDenB}
                        onChange={(e) => setRatDenB(Math.max(1, Number(e.target.value) || 1))}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                      />
                    </div>
                  </>
                )}
              </div>

              {ratType === 'mono' ? (
                <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-violet-950">
                    مراحل گویا کردن مخرج تک‌جمله‌ای:
                  </div>
                  <div className="bg-white border border-violet-100 rounded-xl p-3">
                    <Latex
                      math={`\\frac{${ratNumC}}{\\sqrt{${ratDenA}}} \\times \\frac{\\sqrt{${ratDenA}}}{\\sqrt{${ratDenA}}} = \\frac{${ratNumC}\\sqrt{${ratDenA}}}{${ratDenA}} ${
                        ratNumC % ratDenA === 0
                          ? `= ${ratNumC / ratDenA}\\sqrt{${ratDenA}}`
                          : ''
                      }`}
                      block
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-violet-950">
                    مراحل گویا کردن مخرج دوجمله‌ای با ضرب در مزدوج (اتحاد مزدوج):
                  </div>
                  {ratDenA === ratDenB ? (
                    <div className="text-xs font-bold text-rose-700">
                      ⚠️ عدد a و b نباید برابر باشند تا مخرج صفر نشود!
                    </div>
                  ) : (
                    <>
                      <div className="bg-white border border-violet-100 rounded-xl p-3">
                        <div className="text-xs font-bold text-slate-600 mb-1">
                          گام ۱: ضرب صورت و مخرج در مزدوج مخرج (قرینه کردن علامت بین دو رادیکال):
                        </div>
                        <Latex
                          math={`\\frac{${ratNumC}}{\\sqrt{${ratDenA}} ${ratSign} \\sqrt{${ratDenB}}} \\times \\frac{\\sqrt{${ratDenA}} ${
                            ratSign === '-' ? '+' : '-'
                          } \\sqrt{${ratDenB}}}{\\sqrt{${ratDenA}} ${
                            ratSign === '-' ? '+' : '-'
                          } \\sqrt{${ratDenB}}}`}
                          block
                        />
                      </div>
                      <div className="bg-white border border-violet-100 rounded-xl p-3">
                        <div className="text-xs font-bold text-slate-600 mb-1">
                          گام ۲: تشکیل اتحاد مزدوج در مخرج و حذف هر دو رادیکال:
                        </div>
                        <Latex
                          math={`\\frac{${ratNumC}(\\sqrt{${ratDenA}} ${
                            ratSign === '-' ? '+' : '-'
                          } \\sqrt{${ratDenB}})}{(\\sqrt{${ratDenA}})^2 - (\\sqrt{${ratDenB}})^2} = \\frac{${ratNumC}(\\sqrt{${ratDenA}} ${
                            ratSign === '-' ? '+' : '-'
                          } \\sqrt{${ratDenB}})}{${ratDenA} - ${ratDenB}} = \\frac{${ratNumC}(\\sqrt{${ratDenA}} ${
                            ratSign === '-' ? '+' : '-'
                          } \\sqrt{${ratDenB}})}{${ratDenA - ratDenB}}`}
                          block
                        />
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* MODE 3: CUSTOM SCIENTIFIC NOTATION CONVERTER */}
          {solverMode === 'sci' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                تبدیل هر عدد دلخواه (بسیار کوچک یا بسیار بزرگ) به نماد علمی استاندارد:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    عدد اعشاری یا صحیح خود را وارد کنید (مثلاً 0.000064 یا 4500000):
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={sciInputStr}
                    onChange={(e) => setSciInputStr(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    توان ۱۰ همراه با عدد (اختیاری - اگر ضربدر 10^k است):
                  </label>
                  <input
                    type="number"
                    value={sciSecondExp}
                    onChange={(e) => setSciSecondExp(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>

              {sciSolution.valid && (
                <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-bold text-violet-950">
                    📌 جهت حرکت ممیز: <strong>{sciSolution.shiftCount} رقم</strong> به سمت{' '}
                    <strong>{sciSolution.dir}</strong> تا عدد بین ۱ و ۱۰ قرار گیرد:
                  </div>
                  <div className="bg-white border border-violet-100 rounded-xl p-3">
                    <Latex
                      math={`${sciInputStr} = ${sciSolution.mantissa} \\times 10^{${sciSolution.exp}}`}
                      block
                    />
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <div className="text-xs font-extrabold text-emerald-950 mb-1">
                      پاسخ نهایی با احتساب توان همراه (10^{sciSecondExp}):
                    </div>
                    <Latex
                      math={`${sciInputStr} \\times 10^{${sciSecondExp}} = ${sciSolution.mantissa} \\times 10^{${sciSolution.exp} + (${sciSecondExp})} = ${sciSolution.mantissa} \\times 10^{${sciSolution.combinedExp}}`}
                      block
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE 4: CUSTOM NEGATIVE & ZERO EXPONENTS */}
          {solverMode === 'exponent' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                محاسبه‌گر گام‌به‌گام توان منفی کسری و توان صفر:
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    صورت کسر (a):
                  </label>
                  <input
                    type="number"
                    value={expNumA}
                    onChange={(e) => setExpNumA(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    مخرج کسر (b):
                  </label>
                  <input
                    type="number"
                    value={expDenB}
                    onChange={(e) => setExpDenB(Number(e.target.value) || 1)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    مقدار توان منفی (-n):
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={expPowN}
                    onChange={(e) => setExpPowN(Math.max(1, Math.min(5, Number(e.target.value) || 1)))}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    عدد پایه توان صفر (c):
                  </label>
                  <input
                    type="number"
                    value={expBaseC}
                    onChange={(e) => setExpBaseC(Number(e.target.value) || 2)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 space-y-2.5">
                <div className="bg-white border border-violet-100 rounded-xl p-3">
                  <Latex
                    math={`\\left(\\frac{${expNumA}}{${expDenB}}\\right)^{-${expPowN}} + (-${expBaseC})^0 - ${expBaseC}^0 = \\left(\\frac{${expDenB}}{${expNumA}}\\right)^{${expPowN}} + 1 - 1 = \\frac{${Math.pow(
                      expDenB,
                      expPowN
                    )}}{${Math.pow(expNumA, expPowN)}}`}
                    block
                  />
                </div>
              </div>
            </div>
          )}

          {/* MODE 5: CUSTOM ALGEBRAIC TRINOMIAL FACTORIZER */}
          {solverMode === 'factor' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                تجزیه‌کننده خودکار سه‌جمله‌ای درجه دوم به روش اتحاد جمله مشترک (x² + Sx + P):
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ضریب x (مجموع دو عدد یعنی S):
                  </label>
                  <input
                    type="number"
                    value={quadB}
                    onChange={(e) => setQuadB(Number(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    عدد ثابت (حاصل‌ضرب دو عدد یعنی P):
                  </label>
                  <input
                    type="number"
                    value={quadC}
                    onChange={(e) => setQuadC(Number(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="bg-violet-50/50 border border-violet-200 rounded-xl p-4 space-y-2.5">
                {quadSolution.foundP !== null && quadSolution.foundQ !== null ? (
                  <>
                    <div className="text-xs font-extrabold text-emerald-950">
                      ✅ دو عدد صحیح پیدا شدند: ({quadSolution.foundP}) و ({quadSolution.foundQ}) که جمعشان {quadB} و ضربشان {quadC} است:
                    </div>
                    <div className="bg-white border border-emerald-200 rounded-xl p-3">
                      <Latex
                        math={`x^2 ${quadB >= 0 ? `+ ${quadB}x` : `- ${Math.abs(quadB)}x`} ${
                          quadC >= 0 ? `+ ${quadC}` : `- ${Math.abs(quadC)}`
                        } = (x ${
                          quadSolution.foundP >= 0
                            ? `+ ${quadSolution.foundP}`
                            : `- ${Math.abs(quadSolution.foundP)}`
                        })(x ${
                          quadSolution.foundQ >= 0
                            ? `+ ${quadSolution.foundQ}`
                            : `- ${Math.abs(quadSolution.foundQ)}`
                        })`}
                        block
                      />
                    </div>
                  </>
                ) : (
                  <div className="text-xs font-bold text-amber-900">
                    📌 برای ضرایب S={quadB} و P={quadC}، دو عدد صحیح با جمع {quadB} و ضرب {quadC} وجود ندارد (مقدار دلتا برابر با {quadSolution.delta} است). اعداد دیگری مانند S=7 و P=12 یا S=-5 و P=6 را امتحان کنید!
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: EXAM TRAPS RADAR & ANTI-TRAP SHIELD DRILL */}
      {subTab === 'traps' && (
        <div className="space-y-5">
          {/* Filter & Shield Score Banner */}
          <div className="bg-gradient-to-l from-rose-50 to-orange-50 border border-rose-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-rose-950">فیلتر فصل:</span>
              {[
                'همه فصل‌ها',
                'فصل ۴',
                'فصل ۱',
                'فصل ۲',
                'فصل ۳',
                'فصل ۵',
                'فصل ۶',
                'فصل ۷',
                'فصل ۸'
              ].map((ch) => (
                <button
                  key={ch}
                  onClick={() => setChapterFilter(ch)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    chapterFilter === ch
                      ? 'bg-rose-600 text-white shadow'
                      : 'bg-white text-slate-700 border border-rose-200 hover:bg-rose-100/50'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            <div className="bg-white px-4 py-2 rounded-xl border border-rose-300 text-xs font-extrabold text-rose-900">
              🛡️ امتیاز سپر ضدتله شما: {shieldScore} از {EXAM_TRAPS_DATABASE.length} تله خنثی شد
            </div>
          </div>

          {/* Traps Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTraps.map((trap) => {
              const pickedId = trapQuizAnswers[trap.id];
              return (
                <div
                  key={trap.id}
                  className="border-2 border-slate-200 rounded-2xl p-4 bg-white shadow-sm flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {trap.chapter}
                      </span>
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-rose-100 text-rose-900">
                        ⚠️ {trap.dangerLevel}
                      </span>
                    </div>
                    <h4 className="text-sm md:text-base font-extrabold text-slate-900">
                      {trap.title}
                    </h4>

                    <div className="grid grid-cols-1 gap-2">
                      <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-2">
                        <div className="text-[11px] font-extrabold text-rose-800">
                          ❌ خطای رایج در جلسه امتحان:
                        </div>
                        <Latex math={trap.wrongLatex} block />
                      </div>
                      <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2">
                        <div className="text-[11px] font-extrabold text-emerald-800">
                          ✅ قانون صحیح و کلید مصحح:
                        </div>
                        <Latex math={trap.correctLatex} block />
                      </div>
                    </div>

                    <p className="text-xs text-slate-600">
                      <strong>چرا دانش‌آموزان در این تله می‌افتند؟</strong> {trap.whyStudentsFail}
                    </p>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs font-bold text-amber-950">
                      💡 قانون طلایی ضدتله: {trap.goldenRule}
                    </div>
                  </div>

                  {/* Mini Anti-Trap Quiz */}
                  <div className="border-t border-slate-200 pt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-indigo-950">
                      <span>🎯 تست سریع ضدتله:</span>
                      <Latex math={trap.miniQuizPromptLatex} />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {trap.miniQuizOptions.map((opt) => {
                        const isSelected = pickedId === opt.id;
                        let style = 'border-slate-200 bg-slate-50 hover:bg-slate-100';
                        if (pickedId !== undefined) {
                          if (opt.isCorrect) {
                            style = 'border-emerald-500 bg-emerald-100 font-extrabold';
                          } else if (isSelected) {
                            style = 'border-rose-500 bg-rose-100 font-extrabold';
                          }
                        }
                        return (
                          <button
                            key={opt.id}
                            onClick={() =>
                              setTrapQuizAnswers((prev) => ({ ...prev, [trap.id]: opt.id }))
                            }
                            className={`py-1.5 px-2 rounded-lg border text-center transition-all ${style}`}
                          >
                            <Latex math={opt.latex} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
