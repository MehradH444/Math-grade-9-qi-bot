import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface DissectedSegment {
  id: string;
  persianPhrase: string;
  colorClass: string;
  mathLatex: string;
  roleExplanation: string;
}

interface WordProblemXRayCase {
  id: number;
  chapterBadge: string;
  title: string;
  fullPersianText: string;
  segments: DissectedSegment[];
  assembledEquationLatex: string;
  stepByStepSolutionLatex: string[];
  finalAnswerText: string;
  examTrapNote: string;
}

const WORD_PROBLEM_CASES: WordProblemXRayCase[] = [
  {
    id: 1,
    chapterBadge: 'فصل ۴ و ۵: مسئله کلامی توان، رادیکال و معکوس',
    title: 'مسئله ۱: معمای عدد، مجذور و ریشه دوم',
    fullPersianText: 'اگر از سه برابر مجذور عددی مثبت، ریشه دوم عدد ۶۴ را کم کنیم، حاصل برابر با ۱۹ می‌شود. آن عدد مثبت کدام است؟',
    segments: [
      {
        id: 'w1-s1',
        persianPhrase: 'عددی مثبت',
        colorClass: 'bg-sky-100 text-sky-900 border-sky-300',
        mathLatex: 'x > 0',
        roleExplanation: 'تعریف متغیر مجهول و شرط مثبت بودن دامنه'
      },
      {
        id: 'w1-s2',
        persianPhrase: 'سه برابر مجذور عددی',
        colorClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
        mathLatex: '3x^2',
        roleExplanation: 'مجذور یعنی توان ۲ (x²) و سه برابر یعنی ضریب ۳ پشت آن'
      },
      {
        id: 'w1-s3',
        persianPhrase: 'ریشه دوم عدد ۶۴ را کم کنیم',
        colorClass: 'bg-rose-100 text-rose-900 border-rose-300',
        mathLatex: '- \\sqrt{64}',
        roleExplanation: 'عملگر تفریق و رادیکال با فرجه ۲'
      },
      {
        id: 'w1-s4',
        persianPhrase: 'حاصل برابر با ۱۹ می‌شود',
        colorClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        mathLatex: '= 19',
        roleExplanation: 'تساوی معادله و سمت راست'
      }
    ],
    assembledEquationLatex: '3x^2 - \\sqrt{64} = 19 \\quad (x > 0)',
    stepByStepSolutionLatex: [
      '3x^2 - 8 = 19 \\implies 3x^2 = 19 + 8 = 27',
      'x^2 = \\frac{27}{3} = 9 \\implies \\sqrt{x^2} = \\sqrt{9} \\implies |x| = 3',
      'x > 0 \\implies x = +3'
    ],
    finalAnswerText: 'عدد مورد نظر برابر با +3 است (چون در صورت سوال شرط «عددی مثبت» ذکر شده، ریشه -3 حذف می‌شود).',
    examTrapNote: 'تله کلامی: عبارت «سه برابر مجذور عددی» یعنی 3x²، نه (3x)² که برابر 9x² است! عبارت (3x)² به صورت «مجذورِ سه برابر عددی» بیان می‌شود.'
  },
  {
    id: 2,
    chapterBadge: 'فصل ۴ و ۸: مسئله کلامی هندسی (حجم مکعب و مساحت مربع)',
    title: 'مسئله ۲: تبدیل حجم مکعب فلزی به ضلع مربع',
    fullPersianText: 'حجم یک مکعب فلزی برابر با ۱۲۵ سانتی‌متر مکعب است. مربعی ساخته‌ایم که طول ضلع آن دو برابرِ ضلع این مکعب است. قطر این مربع چند سانتی‌متر است؟',
    segments: [
      {
        id: 'w2-s1',
        persianPhrase: 'حجم یک مکعب برابر با ۱۲۵',
        colorClass: 'bg-purple-100 text-purple-900 border-purple-300',
        mathLatex: 'a^3 = 125 \\implies a = \\sqrt[3]{125} = 5',
        roleExplanation: 'استخراج ضلع مکعب با ریشه سوم (فرجه ۳)'
      },
      {
        id: 'w2-s2',
        persianPhrase: 'ضلع مربع دو برابر ضلع مکعب است',
        colorClass: 'bg-amber-100 text-amber-900 border-amber-300',
        mathLatex: 's = 2a = 2(5) = 10',
        roleExplanation: 'محاسبه ضلع مربع (s) از روی ضلع مکعب (a)'
      },
      {
        id: 'w2-s3',
        persianPhrase: 'قطر این مربع چند سانتی‌متر است؟',
        colorClass: 'bg-teal-100 text-teal-900 border-teal-300',
        mathLatex: 'd = \\sqrt{s^2 + s^2} = s\\sqrt{2}',
        roleExplanation: 'فرمول رادیکالی قطر مربع به کمک قضیه فیثاغورس'
      }
    ],
    assembledEquationLatex: 'a = \\sqrt[3]{125} \\implies s = 2a \\implies d = s\\sqrt{2}',
    stepByStepSolutionLatex: [
      'a = \\sqrt[3]{125} = 5\\text{ cm} \\implies s = 2 \\times 5 = 10\\text{ cm}',
      'd = \\sqrt{10^2 + 10^2} = \\sqrt{200} = \\sqrt{100 \\times 2} = 10\\sqrt{2}\\text{ cm}'
    ],
    finalAnswerText: 'طول قطر مربع برابر با 10√2 سانتی‌متر است.',
    examTrapNote: 'نکته طلایی سمپاد: قطر هر مربع به ضلع s همیشه برابر با s√2 است و قطر هر مکعب به ضلع a برابر با a√3 می‌باشد.'
  },
  {
    id: 3,
    chapterBadge: 'فصل ۱: مسئله کلامی مجموعه‌ها و نمودار ون',
    title: 'مسئله ۳: نظرسنجی کلاس نهم (اجتماع و اشتراک)',
    fullPersianText: 'در یک کلاس ۳۰ نفری پایه نهم، ۱۸ نفر عضو تیم رباتیک، ۱۶ نفر عضو تیم المپیاد ریاضی و ۵ نفر عضو هیچ‌کدام از این دو تیم نیستند. چند نفر هم‌زمان عضو هر دو تیم هستند؟',
    segments: [
      {
        id: 'w3-s1',
        persianPhrase: 'کلاس ۳۰ نفری و ۵ نفر عضو هیچ‌کدام نیستند',
        colorClass: 'bg-sky-100 text-sky-900 border-sky-300',
        mathLatex: 'n(A \\cup B) = 30 - 5 = 25',
        roleExplanation: 'کم کردن افراد بیرون از دو دایره ون برای یافتن اجتماع دو مجموعه'
      },
      {
        id: 'w3-s2',
        persianPhrase: '۱۸ نفر رباتیک و ۱۶ نفر المپیاد ریاضی',
        colorClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
        mathLatex: 'n(A) = 18 \\quad , \\quad n(B) = 16',
        roleExplanation: 'تعداد اعضای هر مجموعه به صورت جداگانه'
      },
      {
        id: 'w3-s3',
        persianPhrase: 'هم‌زمان عضو هر دو تیم هستند',
        colorClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        mathLatex: 'n(A \\cap B) = x',
        roleExplanation: 'اشتراک دو مجموعه (ناحیه میانی نمودار ون)'
      }
    ],
    assembledEquationLatex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B) \\implies 25 = 18 + 16 - x',
    stepByStepSolutionLatex: [
      '25 = 34 - x \\implies x = 34 - 25 = 9',
      'n(A \\cap B) = 9'
    ],
    finalAnswerText: '۹ دانش‌آموز هم‌زمان در هر دو تیم رباتیک و المپیاد ریاضی عضو هستند.',
    examTrapNote: 'تله رایج: فراموش کردن کم کردن ۵ نفری که در هیچ تیمی نیستند از کل ۳۰ نفر کلاس قبل از نوشتن فرمول اجتماع!'
  },
  {
    id: 4,
    chapterBadge: 'فصل ۶: مسئله کلامی معادله خط و دستگاه معادلات',
    title: 'مسئله ۴: تعرفه تاکسی اینترنتی (شیب و عرض از مبدأ)',
    fullPersianText: 'هزینه سفر با یک تاکسی اینترنتی شامل ۱۵ هزار تومان ورودی ثابت به علاوه ۴ هزار تومان به ازای هر کیلومتر مسافت است. اگر هزینه سفر ۵۵ هزار تومان شده باشد، مسافت طی‌شده چند کیلومتر بوده است؟',
    segments: [
      {
        id: 'w4-s1',
        persianPhrase: '۱۵ هزار تومان ورودی ثابت',
        colorClass: 'bg-amber-100 text-amber-900 border-amber-300',
        mathLatex: 'b = 15',
        roleExplanation: 'عرض از مبدأ (مقدار ثابت در x = 0)'
      },
      {
        id: 'w4-s2',
        persianPhrase: '۴ هزار تومان به ازای هر کیلومتر مسافت',
        colorClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
        mathLatex: 'm x = 4x',
        roleExplanation: 'نرخ تغییر یا شیب خط (m = 4) ضربدر مسافت (x)'
      },
      {
        id: 'w4-s3',
        persianPhrase: 'هزینه سفر ۵۵ هزار تومان شده باشد',
        colorClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        mathLatex: 'y = 55',
        roleExplanation: 'مقدار خروجی معادله خطی y = mx + b'
      }
    ],
    assembledEquationLatex: 'y = 4x + 15 \\quad , \\quad y = 55 \\implies 4x + 15 = 55',
    stepByStepSolutionLatex: [
      '4x = 55 - 15 = 40',
      'x = \\frac{40}{4} = 10\\text{ km}'
    ],
    finalAnswerText: 'مسافت سفر دقیقاً ۱۰ کیلومتر بوده است.',
    examTrapNote: 'در تمام مسائل کلامی فصل ۶، «مقدار اولیه یا ورودی ثابت» همان عرض از مبدأ (b) و «هزینه به ازای هر واحد» همان شیب خط (m) است.'
  }
];

export const Phase15WordProblemAndWhatIfHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'xray' | 'whatif'>('xray');

  // Sub-tab 1: Word-Problem X-Ray State
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);
  const [highlightedSegmentId, setHighlightedSegmentId] = useState<string | null>(null);

  // Interactive Custom Phrase-to-Algebra Translator State
  const [builderMult, setBuilderMult] = useState<number>(3);
  const [builderPowerType, setBuilderPowerType] = useState<'x' | 'x^2' | 'x^3' | '\\sqrt{x}'>('x^2');
  const [builderOp, setBuilderOp] = useState<'+' | '-'>('-');
  const [builderSecondTerm, setBuilderSecondTerm] = useState<'\\frac{1}{x}' | '5' | '\\sqrt{16}'>('\\frac{1}{x}');
  const [builderSampleX, setBuilderSampleX] = useState<number>(2);

  // Sub-tab 2: What-If Slider Laboratory State
  const [whatIfBase, setWhatIfBase] = useState<number>(-2);
  const [whatIfExp, setWhatIfExp] = useState<number>(-3);
  const [whatIfRootN, setWhatIfRootN] = useState<number>(2);
  const [whatIfInsideX, setWhatIfInsideX] = useState<number>(-4);

  const currentCase = WORD_PROBLEM_CASES[activeCaseIdx];

  // Live Phrase Builder Translation & Evaluation
  const liveTranslation = useMemo(() => {
    const powerPersian =
      builderPowerType === 'x'
        ? 'عددی'
        : builderPowerType === 'x^2'
        ? 'مجذور عددی'
        : builderPowerType === 'x^3'
        ? 'مکعب عددی'
        : 'ریشه دوم عددی';
    const opPersian = builderOp === '+' ? 'به علاوه' : 'منهای';
    const secondPersian =
      builderSecondTerm === '\\frac{1}{x}'
        ? 'معکوس همان عدد'
        : builderSecondTerm === '5'
        ? 'عدد ۵'
        : 'جذر ۱۶';

    const persianSentence = `«${builderMult} برابرِ ${powerPersian}، ${opPersian} ${secondPersian}»`;
    const latexExpr = `${builderMult}${builderPowerType} ${builderOp} ${builderSecondTerm}`;

    // Numerical evaluation at x = builderSampleX
    const x = builderSampleX;
    const term1Val =
      builderPowerType === 'x'
        ? builderMult * x
        : builderPowerType === 'x^2'
        ? builderMult * x * x
        : builderPowerType === 'x^3'
        ? builderMult * x * x * x
        : builderMult * Math.sqrt(Math.max(0, x));
    const term2Val =
      builderSecondTerm === '\\frac{1}{x}'
        ? 1 / x
        : builderSecondTerm === '5'
        ? 5
        : 4;
    const totalVal = builderOp === '+' ? term1Val + term2Val : term1Val - term2Val;

    return {
      persianSentence,
      latexExpr,
      totalVal: Number(totalVal.toFixed(2))
    };
  }, [builderMult, builderPowerType, builderOp, builderSecondTerm, builderSampleX]);

  // What-If Lab 1: Exponent & Parentheses Behavior Analysis
  const whatIfExpAnalysis = useMemo(() => {
    const b = whatIfBase === 0 ? 1 : whatIfBase;
    const n = whatIfExp;
    const withParensVal = Math.pow(b, n);
    const absPowVal = Math.pow(Math.abs(b), n);
    const withoutParensVal = b < 0 ? -absPowVal : absPowVal;
    const areDifferent = Math.abs(withParensVal - withoutParensVal) > 1e-9;

    const absN = Math.abs(n);
    const fracLatex =
      n < 0
        ? `\\frac{1}{(${b})^{${absN}}} = \\frac{1}{${Math.pow(b, absN)}}`
        : `${Math.pow(b, n)}`;

    return {
      b,
      n,
      withParensVal: Number(withParensVal.toFixed(4)),
      withoutParensVal: Number(withoutParensVal.toFixed(4)),
      areDifferent,
      fracLatex
    };
  }, [whatIfBase, whatIfExp]);

  // What-If Lab 2: Even vs. Odd Root Index n on Negative/Positive x
  const whatIfRootAnalysis = useMemo(() => {
    const isEven = whatIfRootN % 2 === 0;
    const x = whatIfInsideX;
    // Case A: n-th root of (x^n)
    const rootOfPowerResult = isEven ? Math.abs(x) : x;
    // Case B: Direct n-th root of x
    const directRootDefinedInR = !isEven || x >= 0;
    const directRootVal = directRootDefinedInR
      ? x < 0
        ? -Math.pow(Math.abs(x), 1 / whatIfRootN)
        : Math.pow(x, 1 / whatIfRootN)
      : null;

    return {
      isEven,
      x,
      rootOfPowerResult,
      directRootDefinedInR,
      directRootVal: directRootVal !== null ? Number(directRootVal.toFixed(2)) : null
    };
  }, [whatIfRootN, whatIfInsideX]);

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-sky-300 p-4 md:p-6 my-6">
      {/* Phase 15 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-sky-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-950 mb-2">
            🔍 فاز ۱۵ فعال شد: مترجم هوشمند «مسئله کلامی به معادله» (X-Ray) + آزمایشگاه «چه می‌شود اگر؟»
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            کالبدشکاف رنگی مسائل متنی کتاب و آزمایشگاه اسلایدری رفتار فرمول‌ها (What-If Lab)
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            تبدیل کلمه‌به‌کلمه مسائل فارسی به معادله ریاضی با کدگذاری رنگی + مشاهده زنده تغییر رفتار توان و رادیکال با تغییر علامت و زوج/فرد بودن
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('xray')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'xray'
                ? 'bg-sky-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🔍 ۱. مترجم «مسئله کلامی به معادله» (X-Ray)
          </button>
          <button
            onClick={() => setSubTab('whatif')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'whatif'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🎛️ ۲. آزمایشگاه اسلایدری «چه می‌شود اگر؟» (What-If)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: WORD-PROBLEM X-RAY TRANSLATOR */}
      {subTab === 'xray' && (
        <div className="space-y-6">
          {/* Case Selector */}
          <div className="bg-gradient-to-l from-sky-50 to-indigo-50 border border-sky-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-sky-950">مسائل کلامی استاندارد امتحانی:</span>
              {WORD_PROBLEM_CASES.map((wc, idx) => (
                <button
                  key={wc.id}
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setHighlightedSegmentId(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeCaseIdx === idx
                      ? 'bg-sky-700 text-white shadow'
                      : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100/50'
                  }`}
                >
                  {wc.title}
                </button>
              ))}
            </div>
          </div>

          {/* Dissected Word Problem Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg bg-sky-100 text-sky-950 text-xs font-extrabold">
                {currentCase.chapterBadge}
              </span>
              <span className="text-xs font-bold text-slate-500">
                💡 روی هر عبارت رنگی کلیک کنید تا ترجمه ریاضی آن برجسته شود
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="text-xs font-bold text-slate-500">متن کامل صورت سوال:</div>
              <p className="text-sm md:text-base font-extrabold text-slate-900 leading-relaxed">
                {currentCase.fullPersianText}
              </p>

              {/* Color-Coded Interactive Phrase Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {currentCase.segments.map((seg) => {
                  const isHighlighted = highlightedSegmentId === seg.id;
                  return (
                    <button
                      key={seg.id}
                      onClick={() =>
                        setHighlightedSegmentId(isHighlighted ? null : seg.id)
                      }
                      className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold transition-all ${
                        seg.colorClass
                      } ${isHighlighted ? 'scale-105 ring-2 ring-slate-800 shadow-md' : ''}`}
                    >
                      «{seg.persianPhrase}» ⬅ <Latex math={seg.mathLatex} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Segment Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentCase.segments.map((seg) => (
                <div
                  key={seg.id}
                  className={`p-3 rounded-xl border-2 transition-all flex items-center justify-between gap-3 ${
                    seg.colorClass
                  } ${
                    highlightedSegmentId === seg.id ? 'ring-2 ring-slate-900' : 'opacity-95'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold">عبارت فارسی: «{seg.persianPhrase}»</div>
                    <div className="text-[11px] opacity-90">{seg.roleExplanation}</div>
                  </div>
                  <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                    <Latex math={seg.mathLatex} />
                  </div>
                </div>
              ))}
            </div>

            {/* Assembled Equation & Step-by-Step Solution */}
            <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="text-xs md:text-sm font-extrabold text-emerald-950">
                🎯 معادله ریاضی استخراج‌شده از متن سوال و مراحل حل:
              </div>
              <div className="bg-white border border-emerald-200 rounded-xl p-2.5">
                <Latex math={currentCase.assembledEquationLatex} block />
              </div>
              {currentCase.stepByStepSolutionLatex.map((st, idx) => (
                <div key={idx} className="bg-white border border-emerald-100 rounded-lg p-2">
                  <Latex math={st} block />
                </div>
              ))}
              <div className="text-xs font-extrabold text-emerald-950 bg-emerald-100/80 px-3 py-2 rounded-lg">
                ✅ {currentCase.finalAnswerText}
              </div>
              <div className="text-xs font-bold text-amber-950 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg">
                ⚠️ {currentCase.examTrapNote}
              </div>
            </div>
          </div>

          {/* Interactive Persian Phrase-to-Algebra Live Constructor */}
          <div className="border-2 border-indigo-200 rounded-2xl p-5 bg-indigo-50/30 space-y-4">
            <h3 className="text-sm md:text-base font-extrabold text-indigo-950">
              🧪 کارگاه زنده ساخت جمله کلامی و ترجمه فوری به عبارت جبری:
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-white p-3.5 rounded-xl border border-indigo-200">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ۱. ضریب عددی:
                </label>
                <select
                  value={builderMult}
                  onChange={(e) => setBuilderMult(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                >
                  <option value={2}>۲ برابرِ</option>
                  <option value={3}>۳ برابرِ</option>
                  <option value={4}>۴ برابرِ</option>
                  <option value={5}>۵ برابرِ</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ۲. نوع عبارت اول:
                </label>
                <select
                  value={builderPowerType}
                  onChange={(e) => setBuilderPowerType(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                >
                  <option value="x">خود عدد (x)</option>
                  <option value="x^2">مجذور عدد (x²)</option>
                  <option value="x^3">مکعب عدد (x³)</option>
                  <option value="\sqrt{x}">ریشه دوم عدد (√x)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ۳. عملگر کلامی:
                </label>
                <select
                  value={builderOp}
                  onChange={(e) => setBuilderOp(e.target.value as '+' | '-')}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                >
                  <option value="+">به علاوه (+)</option>
                  <option value="-">منهای (-)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ۴. جمله دوم:
                </label>
                <select
                  value={builderSecondTerm}
                  onChange={(e) => setBuilderSecondTerm(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                >
                  <option value="\frac{1}{x}">معکوس همان عدد (1/x)</option>
                  <option value="5">عدد ۵</option>
                  <option value="\sqrt{16}">ریشه دوم ۱۶ (√16)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  ۵. به ازای x = {builderSampleX}:
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={builderSampleX}
                  onChange={(e) => setBuilderSampleX(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                />
              </div>
            </div>

            <div className="bg-white border border-indigo-200 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-xs md:text-sm font-extrabold text-indigo-950">
                جمله فارسی ساخته شده: <span className="text-sky-700">{liveTranslation.persianSentence}</span>
              </div>
              <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
                <Latex
                  math={`E(x) = ${liveTranslation.latexExpr} \\implies E(${builderSampleX}) = ${liveTranslation.totalVal}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: WHAT-IF SLIDER LABORATORY */}
      {subTab === 'whatif' && (
        <div className="space-y-6">
          {/* What-If Simulator 1: Base Sign & Exponent Sign / Parentheses */}
          <div className="border-2 border-indigo-200 rounded-2xl p-5 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm md:text-base font-extrabold text-indigo-950">
                🎛️ آزمایشگاه ۱ «چه می‌شود اگر؟»: تغییر علامت پایه، زوج/فرد بودن توان و پرانتز
              </h3>
              <span className="px-3 py-1 rounded-lg bg-indigo-100 text-indigo-900 text-xs font-bold">
                مقایسه زنده <Latex math="(b)^n" /> با <Latex math="-b^n" />
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  پایه را تغییر دهید (b = {whatIfExpAnalysis.b}):
                </label>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={1}
                  value={whatIfBase}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setWhatIfBase(v === 0 ? 1 : v);
                  }}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  توان را تغییر دهید (n = {whatIfExpAnalysis.n} — {whatIfExpAnalysis.n % 2 === 0 ? 'توان زوج' : 'توان فرد'}):
                </label>
                <input
                  type="range"
                  min={-3}
                  max={4}
                  step={1}
                  value={whatIfExp}
                  onChange={(e) => setWhatIfExp(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3.5 space-y-1.5">
                <div className="text-xs font-extrabold text-emerald-950">
                  حالت اول: با پرانتز (علامت داخل توان است):
                </div>
                <Latex
                  math={`(${whatIfExpAnalysis.b})^{${whatIfExpAnalysis.n}} = ${whatIfExpAnalysis.fracLatex} = ${whatIfExpAnalysis.withParensVal}`}
                  block
                />
              </div>

              <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-3.5 space-y-1.5">
                <div className="text-xs font-extrabold text-amber-950">
                  حالت دوم: بدون پرانتز (علامت بیرون توان می‌ماند):
                </div>
                <Latex
                  math={`${whatIfExpAnalysis.b < 0 ? '-' : '+'}${Math.abs(whatIfExpAnalysis.b)}^{${
                    whatIfExpAnalysis.n
                  }} = ${whatIfExpAnalysis.withoutParensVal}`}
                  block
                />
              </div>
            </div>

            <div
              className={`p-3 rounded-xl border text-xs font-extrabold ${
                whatIfExpAnalysis.areDifferent
                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                  : 'bg-sky-50 border-sky-300 text-sky-900'
              }`}
            >
              {whatIfExpAnalysis.areDifferent
                ? `🚨 هشدار تله امتحانی! چون پایه منفی (${whatIfExpAnalysis.b}) و توان زوج (${whatIfExpAnalysis.n}) است، وجود یا عدم وجود پرانتز علامت خروجی را کاملاً قرینه می‌کند!`
                : '✅ در وضعیت فعلی (پایه مثبت یا توان فرد)، خروجی با پرانتز و بدون پرانتز هم‌علامت است.'}
            </div>
          </div>

          {/* What-If Simulator 2: Root Index n (Even vs Odd) and Negative Variable x */}
          <div className="border-2 border-teal-200 rounded-2xl p-5 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm md:text-base font-extrabold text-teal-950">
                🎛️ آزمایشگاه ۲ «چه می‌شود اگر؟»: تغییر فرجه رادیکال (زوج یا فرد) و علامت متغیر زیر رادیکال
              </h3>
              <span className="px-3 py-1 rounded-lg bg-teal-100 text-teal-950 text-xs font-bold">
                فرجه فعلی: n = {whatIfRootN} ({whatIfRootAnalysis.isEven ? 'زوج — نیازمند قدرمطلق' : 'فرد — بدون قدرمطلق'})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  فرجه رادیکال (n = {whatIfRootN}):
                </label>
                <input
                  type="range"
                  min={2}
                  max={5}
                  step={1}
                  value={whatIfRootN}
                  onChange={(e) => setWhatIfRootN(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  مقدار متغیر زیر رادیکال (x = {whatIfInsideX}):
                </label>
                <input
                  type="range"
                  min={-8}
                  max={8}
                  step={1}
                  value={whatIfInsideX}
                  onChange={(e) => setWhatIfInsideX(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3.5 space-y-1.5">
                <div className="text-xs font-extrabold text-indigo-950">
                  ۱. رفتار <Latex math={`\\sqrt[${whatIfRootN}]{x^{${whatIfRootN}}}`} /> به ازای x = {whatIfInsideX}:
                </div>
                <Latex
                  math={`\\sqrt[${whatIfRootN}]{(${whatIfInsideX})^{${whatIfRootN}}} = ${
                    whatIfRootAnalysis.isEven
                      ? `|${whatIfInsideX}| = ${whatIfRootAnalysis.rootOfPowerResult}`
                      : `${whatIfRootAnalysis.rootOfPowerResult}`
                  }`}
                  block
                />
              </div>

              <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3.5 space-y-1.5">
                <div className="text-xs font-extrabold text-teal-950">
                  ۲. رفتار <Latex math={`\\sqrt[${whatIfRootN}]{x}`} /> در مجموعه اعداد حقیقی (R):
                </div>
                {whatIfRootAnalysis.directRootDefinedInR ? (
                  <Latex
                    math={`\\sqrt[${whatIfRootN}]{${whatIfInsideX}} \\approx ${whatIfRootAnalysis.directRootVal} \\in \\mathbb{R}`}
                    block
                  />
                ) : (
                  <div className="text-xs font-extrabold text-rose-800 bg-rose-100 p-2.5 rounded-lg">
                    ⛔ در مجموعه اعداد حقیقی تعریف نشده است! (چون فرجه n={whatIfRootN} زوج و عدد زیر رادیکال x={whatIfInsideX} منفی است).
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
