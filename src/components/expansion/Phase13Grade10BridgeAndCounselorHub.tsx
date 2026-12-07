import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface BridgeConcept {
  id: string;
  title: string;
  grade9Chapter: string;
  grade10Chapter: string;
  grade9Formula: string;
  grade10Formula: string;
  explanation: string;
  konkoorTip: string;
}

interface KonkoorPreviewQuestion {
  id: number;
  badge: string;
  promptText: string;
  promptLatex: string;
  options: { id: number; latex: string; note?: string }[];
  correctOptionId: number;
  solutionStepsLatex: string[];
}

const BRIDGE_CONCEPTS: BridgeConcept[] = [
  {
    id: 'rational-exp',
    title: '۱. از رادیکال‌های فصل ۴ نهم به «توان‌های گویا (کسری)» در ریاضی دهم',
    grade9Chapter: 'فصل ۴ نهم: ریشه‌گیری با فرجه ۲ و ۳',
    grade10Chapter: 'فصل ۳ ریاضی دهم: ریشه‌های nام و توان‌های گویا',
    grade9Formula: '\\sqrt{a} \\quad , \\quad \\sqrt[3]{a^2}',
    grade10Formula: 'a^{\\frac{1}{2}} = \\sqrt{a} \\quad , \\quad a^{\\frac{m}{n}} = \\sqrt[n]{a^m} \\quad (a > 0)',
    explanation: 'در ریاضی دهم و کنکور، تمام رادیکال‌ها را به توان کسری تبدیل می‌کنیم که در آن «توانِ داخل رادیکال در صورت کسر» و «فرجه رادیکال در مخرجِ توان» قرار می‌گیرد.',
    konkoorTip: 'نکته کنکوری: با تبدیل رادیکال‌ها به توان گویا، تمام قوانین ضرب و تقسیم توان‌های پایه نهم برای رادیکال‌های غیرهم‌فرجه هم قابل استفاده می‌شوند!'
  },
  {
    id: 'intervals',
    title: '۲. از مجموعه‌ها و محور اعداد حقیقی نهم به «بازه‌های حقیقی» در دهم',
    grade9Chapter: 'فصل ۱ و ۲ نهم: نمایش مجموعه‌ها روی محور',
    grade10Chapter: 'فصل ۱ ریاضی دهم: مجموعه‌ها، بازه‌ها و دنباله‌ها',
    grade9Formula: 'A = \\{x \\in \\mathbb{R} \\mid -2 \\le x < 5\\}',
    grade10Formula: 'A = [-2, 5) \\quad , \\quad \\mathbb{R} - A = (-\\infty, -2) \\cup [5, +\\infty)',
    explanation: 'در پایه دهم به‌جای نوشتن کلامی مجموعه اعداد حقیقی، از کروشه [ ] برای مرزهای بسته (دارای مساوی) و پرانتز ( ) برای مرزهای باز (بدون مساوی) استفاده می‌کنیم.',
    konkoorTip: 'نکته کنکوری: در متمم‌گیری از یک بازه، کروشه به پرانتز و پرانتز به کروشه تبدیل می‌شود!'
  },
  {
    id: 'quadratic',
    title: '۳. از تجزیه عبارت‌های جبری نهم به «معادلات درجه دوم و سهمی» در دهم',
    grade9Chapter: 'فصل ۵ نهم: اتحادها و تجزیه سه‌جمله‌ای',
    grade10Chapter: 'فصل ۴ ریاضی دهم: معادلات و نامعادلات درجه دوم',
    grade9Formula: 'x^2 - 5x + 6 = (x - 2)(x - 3)',
    grade10Formula: '(x - 2)(x - 3) = 0 \\implies x_1 = 2 \\; , \\; x_2 = 3 \\quad , \\quad \\Delta = b^2 - 4ac',
    explanation: 'تجزیه عبارت‌های جبری که در فصل ۵ نهم یاد گرفتید، سریع‌ترین روش برای پیدا کردن ریشه‌های معادله درجه دوم و نقاط تقاطع نمودار سهمی با محور xها در پایه دهم است.',
    konkoorTip: 'نکته کنکوری: در هر معادله درجه دوم ax²+bx+c=0، اگر مجموع ضرایب (a+b+c=0) باشد، یکی از ریشه‌ها همیشه x=1 و دیگری c/a است.'
  },
  {
    id: 'trig-geo',
    title: '۴. از تشابه مثلث‌ها و رادیکال‌های نهم به «نسبت‌های مثلثاتی» در دهم',
    grade9Chapter: 'فصل ۳ و ۴ نهم: تشابه مثلث قائم‌الزاویه و فیثاغورس',
    grade10Chapter: 'فصل ۲ ریاضی دهم: مثلثات در مثلث قائم‌الزاویه و دایره مثلثاتی',
    grade9Formula: 'c = \\sqrt{a^2 + b^2} \\quad , \\quad \\frac{a_1}{c_1} = \\frac{a_2}{c_2}',
    grade10Formula: '\\sin\\theta = \\frac{\\text{Opposite}}{\\text{Hypotenuse}} \\quad , \\quad \\sin^2\\theta + \\cos^2\\theta = 1',
    explanation: 'چون در مثلث‌های قائم‌الزاویه متشابه، نسبت ضلع روبه‌رو به وتر همیشه ثابت است، در پایه دهم به این نسبت‌های ثابت نام‌های سینوس، کسینوس و تانژانت می‌دهیم.',
    konkoorTip: 'نکته کنکوری: مقادیر سینوس زوایای ۳۰، ۴۵ و ۶۰ درجه دقیقاً با رادیکال‌های فصل ۴ نهم ساخته می‌شوند: √1/2، √2/2 و √3/2!'
  }
];

const KONKOOR_PREVIEW_QUESTIONS: KonkoorPreviewQuestion[] = [
  {
    id: 1,
    badge: 'پیش‌نمایش ریاضی دهم و کنکور — توان‌های گویا (امتداد فصل ۴ نهم)',
    promptText: 'حاصل عبارت زیر را با تبدیل رادیکال‌ها به توان گویا به دست آورید:',
    promptLatex: 'K = (27)^{\\frac{2}{3}} + (16)^{-\\frac{3}{4}} - (-8)^{\\frac{1}{3}}',
    options: [
      { id: 1, latex: '11 + \\frac{1}{8}' },
      { id: 2, latex: '7 + \\frac{1}{8}', note: 'تله: فراموش کردن منفی در منفی برای (-8)^(1/3) = -2.' },
      { id: 3, latex: '19', note: 'تله: معکوس نکردن پایه ۱۶ در توان منفی -3/4.' },
      { id: 4, latex: '9 - \\frac{1}{8}', note: 'تله: حذف جمله آخر.' }
    ],
    correctOptionId: 1,
    solutionStepsLatex: [
      '(27)^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9',
      '(16)^{-\\frac{3}{4}} = (2^4)^{-\\frac{3}{4}} = 2^{-3} = \\frac{1}{8} \\quad , \\quad (-8)^{\\frac{1}{3}} = \\sqrt[3]{-8} = -2',
      'K = 9 + \\frac{1}{8} - (-2) = 11 + \\frac{1}{8}'
    ]
  },
  {
    id: 2,
    badge: 'پیش‌نمایش ریاضی دهم — ضرب رادیکال‌های غیرهم‌فرجه با توان کسری',
    promptText: 'اگر عبارت رادیکالی زیر را به صورت یک توان گویا با پایه ۲ بنویسیم، کدام گزینه حاصل می‌شود؟',
    promptLatex: 'M = \\sqrt{2} \\times \\sqrt[3]{4} = 2^{p} \\implies p = ?',
    options: [
      { id: 1, latex: 'p = \\frac{7}{6}' },
      { id: 2, latex: 'p = \\frac{5}{6}', note: 'تله: نوشتن ۴ به صورت 2^1 به‌جای 2^2.' },
      { id: 3, latex: 'p = \\frac{2}{5}', note: 'تله: جمع کردن صورت‌ها و مخرج‌ها بدون مخرج مشترک!' },
      { id: 4, latex: 'p = \\frac{1}{3}', note: 'تله: ضرب کردن توان‌های کسری به‌جای جمع کردن آن‌ها.' }
    ],
    correctOptionId: 1,
    solutionStepsLatex: [
      '\\sqrt{2} = 2^{\\frac{1}{2}} \\quad , \\quad \\sqrt[3]{4} = \\sqrt[3]{2^2} = 2^{\\frac{2}{3}}',
      'M = 2^{\\frac{1}{2}} \\times 2^{\\frac{2}{3}} = 2^{\\frac{1}{2} + \\frac{2}{3}} = 2^{\\frac{3 + 4}{6}} = 2^{\\frac{7}{6}} \\implies p = \\frac{7}{6}'
    ]
  },
  {
    id: 3,
    badge: 'پیش‌نمایش ریاضی دهم — معادله درجه دوم رادیکالی و اتحادها',
    promptText: 'مجموع ریشه‌های معادله درجه دوم زیر (که با تجزیه فصل ۵ نهم حل می‌شود) کدام است؟',
    promptLatex: 'x^2 - 7x + 12 = 0 \\implies \\sqrt{x_1 + x_2 + 2} = ?',
    options: [
      { id: 1, latex: '3' },
      { id: 2, latex: '4', note: 'تله: استفاده از حاصل‌ضرب ریشه‌ها (۱۲) به‌جای مجموع ریشه‌ها (۷).' },
      { id: 3, latex: '\\sqrt{7}', note: 'تله: فراموش کردن عدد +2 زیر رادیکال.' },
      { id: 4, latex: '5', note: 'تله: خطا در علامت مجموع ریشه‌ها.' }
    ],
    correctOptionId: 1,
    solutionStepsLatex: [
      'x^2 - 7x + 12 = (x - 3)(x - 4) = 0 \\implies x_1 = 3 \\; , \\; x_2 = 4',
      '\\sqrt{x_1 + x_2 + 2} = \\sqrt{3 + 4 + 2} = \\sqrt{9} = 3'
    ]
  }
];

export const Phase13Grade10BridgeAndCounselorHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'bridge' | 'counselor'>('bridge');

  // Sub-tab 1: Grade 9-to-10 Interactive Rational Exponent Simulator State
  const [baseA, setBaseA] = useState<number>(8);
  const [powerM, setPowerM] = useState<number>(2);
  const [rootN, setRootN] = useState<number>(3);
  const [previewAnswers, setPreviewAnswers] = useState<Record<number, number>>({});

  // Sub-tab 2: Smart Academic Track Counselor (هدایت تحصیلی نهم به دهم) State
  const [algebraSkill, setAlgebraSkill] = useState<number>(88); // جبر، توان و رادیکال
  const [geometrySkill, setGeometrySkill] = useState<number>(82); // هندسه استدلالی و حجم
  const [algorithmicSkill, setAlgorithmicSkill] = useState<number>(90); // منطق مجموعه‌ها و الگوریتم
  const [bioScienceInterest, setBioScienceInterest] = useState<number>(70); // علاقه به زیست، شیمی و پزشکی
  const [techCodingInterest, setTechCodingInterest] = useState<number>(85); // علاقه به مهندسی، برنامه‌نویسی و ساخت

  // Interactive Rational Exponent Calculation
  const rationalExpCalc = useMemo(() => {
    const exactVal = Math.pow(baseA, powerM / rootN);
    const isExactInt = Math.abs(exactVal - Math.round(exactVal)) < 1e-6;
    const displayVal = isExactInt ? String(Math.round(exactVal)) : exactVal.toFixed(2);
    return {
      displayVal,
      isExactInt
    };
  }, [baseA, powerM, rootN]);

  // Academic Counseling Engine (Calculates Track Fit Scores & Official Priority Ranks)
  const counselingReport = useMemo(() => {
    const mathPhysicsScore = Math.min(
      100,
      Math.round(
        algebraSkill * 0.35 +
          geometrySkill * 0.3 +
          algorithmicSkill * 0.2 +
          techCodingInterest * 0.15
      )
    );
    const experimentalSciScore = Math.min(
      100,
      Math.round(
        bioScienceInterest * 0.45 +
          algebraSkill * 0.3 +
          geometrySkill * 0.15 +
          algorithmicSkill * 0.1
      )
    );
    const computerTechScore = Math.min(
      100,
      Math.round(
        techCodingInterest * 0.4 +
          algorithmicSkill * 0.35 +
          algebraSkill * 0.25
      )
    );
    const humanitiesDataScore = Math.min(
      100,
      Math.round(
        algorithmicSkill * 0.4 +
          algebraSkill * 0.35 +
          (100 - Math.abs(algebraSkill - geometrySkill)) * 0.25
      )
    );

    const tracks = [
      {
        id: 'math-phys',
        title: 'شاخه نظری — رشته ریاضی‌فیزیک',
        score: mathPhysicsScore,
        priority: mathPhysicsScore >= 80 ? 'اولویت الف (ممتاز)' : 'اولویت ب',
        keyGrade10Courses: 'ریاضی ۱، هندسه ۱، فیزیک ۱، آزمایشگاه علوم',
        futureMajors: 'مهندسی کامپیوتر و هوش مصنوعی، مهندسی برق، مکانیک، عمران، هوافضا و علوم داده',
        summerAdvice: 'در تابستان نهم به دهم، فصل ۴ (توان‌های گویا) و فصل ۵ (اتحادهای مکعب و تجزیه پیشرفته) را مرور کنید.'
      },
      {
        id: 'exp-sci',
        title: 'شاخه نظری — رشته علوم تجربی',
        score: experimentalSciScore,
        priority: experimentalSciScore >= 80 ? 'اولویت الف (ممتاز)' : 'اولویت ب',
        keyGrade10Courses: 'زیست‌شناسی ۱، ریاضی ۱، شیمی ۱، فیزیک ۱',
        futureMajors: 'پزشکی، دندان‌پزشکی، داروسازی، بیوتکنولوژی، ژنتیک و مهندسی پزشکی',
        summerAdvice: 'تسلط بر نماد علمی و توان‌های ۱۰ (فصل ۴ نهم) برای محاسبات استوکیومتری شیمی دهم و فیزیک تجربی حیاتی است.'
      },
      {
        id: 'comp-net',
        title: 'شاخه فنی‌وحرفه‌ای — رشته شبکه و نرم‌افزار رایانه',
        score: computerTechScore,
        priority: computerTechScore >= 80 ? 'اولویت الف (ممتاز)' : 'اولویت ب',
        keyGrade10Courses: 'تولید محتوای الکترونیک، سیستم‌عامل، ریاضی فنی، برنامه‌نویسی',
        futureMajors: 'مهندسی نرم‌افزار، امنیت شبکه، طراحی وب، هوش مصنوعی کاربردی و بازی‌سازی',
        summerAdvice: 'تسلط بر منطق مجموعه‌ها (فصل ۱ نهم) و توان‌های مبنای ۲ (فصل ۴ نهم) پایه مستقیم الگوریتم و برنامه‌نویسی است.'
      },
      {
        id: 'humanities',
        title: 'شاخه نظری — رشته علوم انسانی (اقتصاد، مدیریت و حقوق)',
        score: humanitiesDataScore,
        priority: humanitiesDataScore >= 75 ? 'اولویت الف' : 'اولویت ب',
        keyGrade10Courses: 'ریاضی و آمار ۱، اقتصاد، منطق، علوم و فنون ادبی',
        futureMajors: 'حقوق، مدیریت مالی و بازرگانی، اقتصاد، روان‌شناسی و علوم ارتباطات',
        summerAdvice: 'فصل ۱ نهم (مجموعه‌ها و احتمال) و فصل ۶ (معادلات خطی) هسته اصلی درس «ریاضی و آمار ۱» و «اقتصاد» دهم هستند.'
      }
    ].sort((a, b) => b.score - a.score);

    return {
      tracks,
      topRecommendation: tracks[0]
    };
  }, [algebraSkill, geometrySkill, algorithmicSkill, bioScienceInterest, techCodingInterest]);

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-blue-300 p-4 md:p-6 my-6">
      {/* Phase 13 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-blue-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-950 mb-2">
            🎓 فاز ۱۳ فعال شد: پل ارتباطی «نهم به دهم و کنکور» + مشاور هوشمند هدایت تحصیلی
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            پیش‌نمایش تعاملی ریاضی دهم (توان‌های گویا و کنکور) و سیستم هوشمند هدایت تحصیلی
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            مشاهده امتداد مستقیم فرمول‌های نهم در ریاضی ۱ دهم و کنکور سراسری + تحلیلگر اولویت‌بندی رشته‌های دبیرستان (ریاضی، تجربی، کامپیوتر و انسانی)
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('bridge')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'bridge'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🌉 ۱. پل ارتباطی «نهم به دهم و کنکور»
          </button>
          <button
            onClick={() => setSubTab('counselor')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'counselor'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🧭 ۲. مشاور هوشمند هدایت تحصیلی نهم
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: GRADE 9 TO GRADE 10 & KONKOOR BRIDGE */}
      {subTab === 'bridge' && (
        <div className="space-y-6">
          {/* Interactive Rational Exponents Converter (Grade 9 Radical -> Grade 10 Fractional Power) */}
          <div className="bg-gradient-to-l from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-4 md:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm md:text-base font-extrabold text-blue-950">
                🔬 شبیه‌ساز زنده «تبدیل رادیکال نهم به توان گویا در ریاضی دهم»:
              </h3>
              <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                مهم‌ترین پل فصل ۴ نهم به فصل ۳ دهم
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-3.5 rounded-xl border border-blue-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  عدد پایه مثبت (a = {baseA}):
                </label>
                <input
                  type="range"
                  min={2}
                  max={27}
                  value={baseA}
                  onChange={(e) => setBaseA(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  توان داخل رادیکال / صورت توان (m = {powerM}):
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={powerM}
                  onChange={(e) => setPowerM(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  فرجه رادیکال / مخرج توان (n = {rootN}):
                </label>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={rootN}
                  onChange={(e) => setRootN(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-xl p-3">
              <Latex
                math={`\\underbrace{\\sqrt[${rootN}]{${baseA}^{${powerM}}}}_{\\text{Grade 9 Radical}} = \\underbrace{(${baseA})^{\\frac{${powerM}}{${rootN}}}}_{\\text{Grade 10 Rational Exponent}} ${
                  rationalExpCalc.isExactInt
                    ? `= ${rationalExpCalc.displayVal}`
                    : `\\approx ${rationalExpCalc.displayVal}`
                }`}
                block
              />
            </div>
            <p className="text-xs font-bold text-blue-900">
              💡 قانون طلایی دهم: «توان به صورت می‌رود، فرجه به مخرج می‌آید!» بنابراین هر رادیکال با فرجه n در واقع یک توان کسری با مخرج n است.
            </p>
          </div>

          {/* 4 Bridge Concept Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BRIDGE_CONCEPTS.map((bc) => (
              <div
                key={bc.id}
                className="border-2 border-slate-200 rounded-2xl p-4 bg-white shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700">
                    {bc.grade9Chapter}
                  </span>
                  <span className="text-blue-600">⬅ ارتقا به ⬅</span>
                  <span className="px-2.5 py-0.5 rounded bg-blue-100 text-blue-900">
                    {bc.grade10Chapter}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900">{bc.title}</h4>
                <div className="grid grid-cols-1 gap-2">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2">
                    <div className="text-[11px] font-bold text-slate-500">نمایش در کتاب نهم:</div>
                    <Latex math={bc.grade9Formula} block />
                  </div>
                  <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-2">
                    <div className="text-[11px] font-bold text-blue-900">نمایش در ریاضی ۱ دهم و کنکور:</div>
                    <Latex math={bc.grade10Formula} block />
                  </div>
                </div>
                <p className="text-xs text-slate-600">{bc.explanation}</p>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs font-bold text-amber-950">
                  🎯 {bc.konkoorTip}
                </div>
              </div>
            ))}
          </div>

          {/* Grade 10 & Konkoor Preview Mini-Quiz */}
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">
              🏆 آزمونک پیش‌نمایش ریاضی دهم و کنکور (با پایه فصل ۴ و ۵ نهم):
            </h3>
            {KONKOOR_PREVIEW_QUESTIONS.map((kq) => {
              const picked = previewAnswers[kq.id];
              return (
                <div
                  key={kq.id}
                  className="border-2 border-slate-200 rounded-2xl p-4 md:p-5 bg-white space-y-3"
                >
                  <span className="inline-block px-3 py-1 rounded-lg bg-blue-100 text-blue-950 text-xs font-extrabold">
                    {kq.badge}
                  </span>
                  <p className="text-sm font-bold text-slate-800">{kq.promptText}</p>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <Latex math={kq.promptLatex} block />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {kq.options.map((opt) => {
                      const isSelected = picked === opt.id;
                      const isCorrect = opt.id === kq.correctOptionId;
                      let st = 'border-slate-200 bg-white hover:bg-slate-50';
                      if (picked !== undefined) {
                        if (isCorrect) st = 'border-emerald-500 bg-emerald-50 font-extrabold';
                        else if (isSelected) st = 'border-rose-500 bg-rose-50 font-extrabold';
                      }
                      return (
                        <div key={opt.id} className="flex flex-col">
                          <button
                            onClick={() =>
                              setPreviewAnswers((prev) => ({ ...prev, [kq.id]: opt.id }))
                            }
                            className={`flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all ${st}`}
                          >
                            <span className="text-xs font-bold">گزینه {opt.id}:</span>
                            <Latex math={opt.latex} />
                          </button>
                          {picked !== undefined && opt.note && (
                            <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 mt-1">
                              ⚠️ {opt.note}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 space-y-2">
                      <div className="text-xs font-extrabold text-blue-950">
                        ✅ پاسخ تشریحی به روش ریاضی دهم:
                      </div>
                      {kq.solutionStepsLatex.map((s, idx) => (
                        <div key={idx} className="bg-white border border-blue-100 rounded-lg p-2">
                          <Latex math={s} block />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SMART ACADEMIC TRACK COUNSELOR (هدایت تحصیلی نهم به دهم) */}
      {subTab === 'counselor' && (
        <div className="space-y-6">
          {/* Interactive Skill & Interest Sliders */}
          <div className="bg-gradient-to-l from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-2xl p-4 md:p-5 space-y-4">
            <div>
              <h3 className="text-sm md:text-base font-extrabold text-indigo-950">
                🧭 نیمرخ مهارت ریاضی و علایق تحصیلی شما (اسلایدرها را مطابق وضعیت خود تنظیم کنید):
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                موتور مشاور هوشمند بر اساس تسلط شما در محورهای جبر، هندسه، الگوریتم و علایق علمی، درصد تناسب با هر رشته دبیرستان را محاسبه می‌کند.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 bg-white p-4 rounded-xl border border-indigo-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ۱. مهارت جبر، توان و رادیکال (فصل ۴ و ۵): <strong>{algebraSkill}%</strong>
                </label>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={algebraSkill}
                  onChange={(e) => setAlgebraSkill(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ۲. هندسه استدلالی و تجسم حجم (فصل ۳ و ۸): <strong>{geometrySkill}%</strong>
                </label>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={geometrySkill}
                  onChange={(e) => setGeometrySkill(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ۳. منطق مجموعه‌ها و حل مسئله (فصل ۱ و ۶): <strong>{algorithmicSkill}%</strong>
                </label>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={algorithmicSkill}
                  onChange={(e) => setAlgorithmicSkill(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ۴. علاقه به زیست، شیمی و علوم پزشکی: <strong>{bioScienceInterest}%</strong>
                </label>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={bioScienceInterest}
                  onChange={(e) => setBioScienceInterest(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ۵. علاقه به مهندسی، کدنویسی و فناوری: <strong>{techCodingInterest}%</strong>
                </label>
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={techCodingInterest}
                  onChange={(e) => setTechCodingInterest(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Top Recommendation Banner */}
            <div className="bg-indigo-700 text-white rounded-xl p-4 shadow flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-indigo-200 font-bold">
                  پیشنهاد شماره ۱ موتور هوشمند هدایت تحصیلی برای شما:
                </div>
                <div className="text-base md:text-lg font-extrabold mt-0.5">
                  🌟 {counselingReport.topRecommendation.title} (تطابق:{' '}
                  {counselingReport.topRecommendation.score}%)
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold">
                وضعیت برگه هدایت تحصیلی: {counselingReport.topRecommendation.priority}
              </span>
            </div>
          </div>

          {/* 4 Academic Tracks Detailed Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {counselingReport.tracks.map((tr, idx) => (
              <div
                key={tr.id}
                className={`border-2 rounded-2xl p-4 bg-white shadow-sm space-y-3 ${
                  idx === 0 ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-950">
                    رتبه تناسب #{idx + 1} — {tr.priority}
                  </span>
                  <span className="text-sm font-extrabold text-indigo-700">
                    تطابق: {tr.score}%
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-slate-900">{tr.title}</h4>

                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-l from-indigo-600 to-blue-500 transition-all"
                    style={{ width: `${tr.score}%` }}
                  />
                </div>

                <div className="text-xs text-slate-700 space-y-1.5">
                  <div>
                    📚 <strong>دروس تخصصی کلیدی در پایه دهم:</strong> {tr.keyGrade10Courses}
                  </div>
                  <div>
                    🎓 <strong>آینده دانشگاهی و شغلی:</strong> {tr.futureMajors}
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-950">
                  🗺️ توصیه تابستان نهم به دهم: {tr.summerAdvice}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
