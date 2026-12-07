import React, { useState, useEffect, useMemo } from 'react';
import { Latex } from './Latex';

interface NestedBracketExpression {
  id: number;
  title: string;
  chapterBadge: string;
  rawExpressionText: string;
  colorCodedTokens: {
    text: string;
    type: 'outer-brace' | 'mid-bracket' | 'inner-paren' | 'neg-sign' | 'neg-exp' | 'number-op';
  }[];
  layerByLayerSteps: {
    layerTitle: string;
    layerColorClass: string;
    ruleUsed: string;
    latex: string;
  }[];
  finalResultLatex: string;
  carelessnessTrap: string;
}

interface GhostRaceQuestion {
  id: number;
  promptLatex: string;
  options: { id: number; label: string }[];
  correctId: number;
}

const NESTED_EXPRESSIONS: NestedBracketExpression[] = [
  {
    id: 1,
    title: 'عبارت ۱: پرانتز، کروشه و آکولاد تو در تو با توان صفر و منفی',
    chapterBadge: 'فصل ۴: اولویت عملیات و توان‌های منفی',
    rawExpressionText: 'A = - { 2 - [ 10 - ( -3 )^2 ] } - ( 1/2 )^(-3)',
    colorCodedTokens: [
      { text: 'A = ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: '{', type: 'outer-brace' },
      { text: ' 2 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: '[', type: 'mid-bracket' },
      { text: ' 10 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: '(', type: 'inner-paren' },
      { text: '-3', type: 'neg-sign' },
      { text: ')', type: 'inner-paren' },
      { text: '^2', type: 'number-op' },
      { text: ' ]', type: 'mid-bracket' },
      { text: ' } ', type: 'outer-brace' },
      { text: '-', type: 'neg-sign' },
      { text: '(', type: 'inner-paren' },
      { text: '1/2', type: 'number-op' },
      { text: ')', type: 'inner-paren' },
      { text: '^(-3)', type: 'neg-exp' }
    ],
    layerByLayerSteps: [
      {
        layerTitle: 'لایه ۱ (سبز - داخلی‌ترین پرانتز و توان منفی):',
        layerColorClass: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        ruleUsed: 'ابتدا (-3)^2 = +9 و معکوس (1/2)^(-3) = 2^3 = 8 را حساب می‌کنیم:',
        latex: '(-3)^2 = +9 \\quad , \\quad \\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8'
      },
      {
        layerTitle: 'لایه ۲ (آبی - کروشه میانی):',
        layerColorClass: 'bg-sky-50 border-sky-300 text-sky-950',
        ruleUsed: 'مقدار ۹ را داخل کروشه جایگذاری می‌کنیم:',
        latex: '[ 10 - (+9) ] = 10 - 9 = +1'
      },
      {
        layerTitle: 'لایه ۳ (بنفش - آکولاد بیرونی):',
        layerColorClass: 'bg-purple-50 border-purple-300 text-purple-950',
        ruleUsed: 'مقدار کروشه را از ۲ کم می‌کنیم:',
        latex: '\\{ 2 - [1] \\} = 2 - 1 = +1'
      },
      {
        layerTitle: 'لایه ۴ (قرمز - اعمال علامت منفی پشت آکولاد و تفریق نهایی):',
        layerColorClass: 'bg-rose-50 border-rose-300 text-rose-950',
        ruleUsed: 'منفیِ بیرون آکولاد را اعمال کرده و با -8 جمع می‌کنیم:',
        latex: 'A = -(+1) - 8 = -1 - 8 = -9'
      }
    ],
    finalResultLatex: 'A = -9',
    carelessnessTrap: 'خطای دید رایج: دانش‌آموز منفیِ بین ۱۰ و (-3) را در منفیِ ۳ ضرب می‌کند (10+9)؛ در حالی که اول باید (-3) به توان ۲ برسد (+9) و بعد از ۱۰ کم شود!'
  },
  {
    id: 2,
    title: 'عبارت ۲: رادیکال و قدرمطلق تو در تو با علامت قرینه',
    chapterBadge: 'فصل ۲ و ۴: قدرمطلق و ریشه‌گیری',
    rawExpressionText: 'B = - | 3 - √( 25 ) | - [ - ( -4 )^0 - 4^0 ]',
    colorCodedTokens: [
      { text: 'B = ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: '|', type: 'outer-brace' },
      { text: ' 3 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: '√(25)', type: 'inner-paren' },
      { text: ' | ', type: 'outer-brace' },
      { text: '-', type: 'neg-sign' },
      { text: '[', type: 'mid-bracket' },
      { text: ' -', type: 'neg-sign' },
      { text: '(', type: 'inner-paren' },
      { text: '-4', type: 'neg-sign' },
      { text: ')', type: 'inner-paren' },
      { text: '^0 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: ' 4^0 ', type: 'number-op' },
      { text: ']', type: 'mid-bracket' }
    ],
    layerByLayerSteps: [
      {
        layerTitle: 'لایه ۱ (سبز - رادیکال و توان‌های صفر داخل پرانتز):',
        layerColorClass: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        ruleUsed: 'جذر ۲۵ برابر ۵ است و هر عدد غیرصفر به توان صفر برابر ۱ است:',
        latex: '\\sqrt{25} = 5 \\quad , \\quad (-4)^0 = 1 \\quad , \\quad 4^0 = 1'
      },
      {
        layerTitle: 'لایه ۲ (بنفش - داخل قدرمطلق اول):',
        layerColorClass: 'bg-purple-50 border-purple-300 text-purple-950',
        ruleUsed: 'ابتدا داخل قدرمطلق را حساب کرده و سپس مثبت می‌کنیم (منفیِ بیرون قدرمطلق دست‌نخورده می‌ماند):',
        latex: '-|3 - 5| = -|-2| = -(+2) = -2'
      },
      {
        layerTitle: 'لایه ۳ (آبی - داخل کروشه دوم):',
        layerColorClass: 'bg-sky-50 border-sky-300 text-sky-950',
        ruleUsed: 'مقادیر توان صفر را با حفظ علامت‌های منفیِ پشت آن‌ها جایگذاری می‌کنیم:',
        latex: '[ -(+1) - 1 ] = [ -1 - 1 ] = -2'
      },
      {
        layerTitle: 'لایه ۴ (قرمز - برخورد دو منفی پشت کروشه):',
        layerColorClass: 'bg-rose-50 border-rose-300 text-rose-950',
        ruleUsed: 'منفیِ پشت کروشه در -2 ضرب شده و +2 می‌سازد:',
        latex: 'B = -2 - (-2) = -2 + 2 = 0'
      }
    ],
    finalResultLatex: 'B = 0',
    carelessnessTrap: 'خطای دید رایج: مثبت کردن منفیِ بیرون قدرمطلق! قدرمطلق فقط عبارت داخل خودش را مثبت می‌کند و روی منفیِ پشت قدرمطلق (-|-2| = -2) اثری ندارد.'
  },
  {
    id: 3,
    title: 'عبارت ۳: پخش کردن منفی پشت پرانتز روی اتحاد مربع دوجمله‌ای',
    chapterBadge: 'فصل ۵: عبارت‌های جبری و اتحادها',
    rawExpressionText: 'C = ( √3 + 1 )^2 - ( √3 - 1 )^2',
    colorCodedTokens: [
      { text: 'C = ', type: 'number-op' },
      { text: '(', type: 'inner-paren' },
      { text: '√3 + 1', type: 'number-op' },
      { text: ')', type: 'inner-paren' },
      { text: '^2 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: ' [ ', type: 'mid-bracket' },
      { text: '(', type: 'inner-paren' },
      { text: '√3 ', type: 'number-op' },
      { text: '-', type: 'neg-sign' },
      { text: ' 1', type: 'number-op' },
      { text: ')', type: 'inner-paren' },
      { text: '^2', type: 'number-op' },
      { text: ' ]', type: 'mid-bracket' }
    ],
    layerByLayerSteps: [
      {
        layerTitle: 'لایه ۱ (سبز - باز کردن هر اتحاد داخل یک محافظ کروشه):',
        layerColorClass: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        ruleUsed: 'هر اتحاد مربع دوجمله‌ای را اول داخل کروشه باز کنید تا منفی پشت آن جا نیفتد:',
        latex: '(\\sqrt{3}+1)^2 = 3 + 2\\sqrt{3} + 1 = 4 + 2\\sqrt{3} \\quad , \\quad (\\sqrt{3}-1)^2 = 4 - 2\\sqrt{3}'
      },
      {
        layerTitle: 'لایه ۲ (قرمز - پخش کردن علامت منفی روی تک‌تک جملات کروشه دوم):',
        layerColorClass: 'bg-rose-50 border-rose-300 text-rose-950',
        ruleUsed: 'علامت منفی پشت پرانتز، هم ۴ را منفی می‌کند و هم -2√3 را به +2√3 تبدیل می‌کند:',
        latex: 'C = (4 + 2\\sqrt{3}) - [4 - 2\\sqrt{3}] = 4 + 2\\sqrt{3} - 4 + 2\\sqrt{3}'
      },
      {
        layerTitle: 'لایه ۳ (آبی - ساده کردن جملات متشابه):',
        layerColorClass: 'bg-sky-50 border-sky-300 text-sky-950',
        ruleUsed: 'عدد ۴ با -4 حذف می‌شود و رادیکال‌ها جمع می‌شوند:',
        latex: 'C = 4\\sqrt{3}'
      }
    ],
    finalResultLatex: 'C = 4\\sqrt{3}',
    carelessnessTrap: 'خطای دید رایج: ننوشتن پرانتز محافظ بعد از علامت منفی! بیش از ۷۰٪ خطاهای امتحانی فصل ۵ به خاطر ننوشتن کروشه بعد از منفی و پخش نکردن منفی روی جمله دوم و سوم اتحاد است.'
  }
];

const GHOST_RACE_QUESTIONS: GhostRaceQuestion[] = [
  {
    id: 1,
    promptLatex: '(-6)^0 - 6^0 + 2^3 = ?',
    options: [
      { id: 1, label: '8' },
      { id: 2, label: '10' },
      { id: 3, label: '6' },
      { id: 4, label: '9' }
    ],
    correctId: 1
  },
  {
    id: 2,
    promptLatex: '\\left(\\frac{1}{4}\\right)^{-2} - \\sqrt{36} = ?',
    options: [
      { id: 1, label: '2' },
      { id: 2, label: '10' },
      { id: 3, label: '-14' },
      { id: 4, label: '12' }
    ],
    correctId: 2
  },
  {
    id: 3,
    promptLatex: '\\frac{10^5}{10^{-2}} = 10^n \\implies n = ?',
    options: [
      { id: 1, label: '3' },
      { id: 2, label: '-7' },
      { id: 3, label: '7' },
      { id: 4, label: '10' }
    ],
    correctId: 3
  },
  {
    id: 4,
    promptLatex: '\\sqrt{50} - \\sqrt{18} = ?',
    options: [
      { id: 1, label: '\\sqrt{32}' },
      { id: 2, label: '2\\sqrt{2}' },
      { id: 3, label: '3\\sqrt{2}' },
      { id: 4, label: '8\\sqrt{2}' }
    ],
    correctId: 2
  },
  {
    id: 5,
    promptLatex: 'x = -3 \\implies \\sqrt{x^2} + \\sqrt[3]{x^3} = ?',
    options: [
      { id: 1, label: '-6' },
      { id: 2, label: '6' },
      { id: 3, label: '0' },
      { id: 4, label: '3' }
    ],
    correctId: 3
  }
];

export const Phase16VisualFocusAndGhostRaceHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'focus' | 'ghost'>('focus');

  // Sub-tab 1: Visual Anti-Carelessness Focus Mode State
  const [activeExprIdx, setActiveExprIdx] = useState<number>(0);
  const [revealedLayerCount, setRevealedLayerCount] = useState<number>(4);
  const [highContrastMode, setHighContrastMode] = useState<boolean>(true);
  const [extraSpacingMode, setExtraSpacingMode] = useState<boolean>(true);
  const [checklistState, setChecklistState] = useState<Record<number, boolean>>({
    1: true,
    2: true
  });

  // Sub-tab 2: Ghost Mode Personal Record Race State
  const [ghostBestTimeSec, setGhostBestTimeSec] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem('math9_ghost_best_sec');
      return saved ? Number(saved) : 35; // Default 35s Ghost target for 5 questions
    } catch {
      return 35;
    }
  });
  const [raceStatus, setRaceStatus] = useState<'idle' | 'racing' | 'finished'>('idle');
  const [raceElapsedSec, setRaceElapsedSec] = useState<number>(0);
  const [currentQIdx, setCurrentQIdx] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [penaltySec, setPenaltySec] = useState<number>(0);
  const [newRecordAchieved, setNewRecordAchieved] = useState<boolean>(false);

  useEffect(() => {
    if (raceStatus !== 'racing') return;
    const interval = setInterval(() => {
      setRaceElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [raceStatus]);

  const currentExpr = NESTED_EXPRESSIONS[activeExprIdx];

  const getTokenBadgeStyle = (
    type: NestedBracketExpression['colorCodedTokens'][number]['type']
  ) => {
    if (!highContrastMode) return 'text-slate-800';
    switch (type) {
      case 'outer-brace':
        return 'bg-purple-200 text-purple-950 border-2 border-purple-500 px-1.5 py-0.5 rounded-lg font-extrabold';
      case 'mid-bracket':
        return 'bg-sky-200 text-sky-950 border-2 border-sky-500 px-1.5 py-0.5 rounded-lg font-extrabold';
      case 'inner-paren':
        return 'bg-emerald-200 text-emerald-950 border-2 border-emerald-500 px-1.5 py-0.5 rounded-lg font-extrabold';
      case 'neg-sign':
        return 'bg-rose-600 text-white px-2 py-0.5 rounded-md font-extrabold shadow-sm animate-pulse';
      case 'neg-exp':
        return 'bg-amber-300 text-slate-950 border-2 border-amber-600 px-1.5 py-0.5 rounded-lg font-extrabold';
      default:
        return 'text-slate-900 font-bold';
    }
  };

  // Ghost Race Progress Calculations
  const studentProgressPercent = useMemo(() => {
    if (raceStatus === 'idle') return 0;
    if (raceStatus === 'finished') return 100;
    return Math.round((currentQIdx / GHOST_RACE_QUESTIONS.length) * 100);
  }, [raceStatus, currentQIdx]);

  const ghostProgressPercent = useMemo(() => {
    if (raceStatus === 'idle') return 0;
    const ratio = (raceElapsedSec / ghostBestTimeSec) * 100;
    return Math.min(100, Math.round(ratio));
  }, [raceStatus, raceElapsedSec, ghostBestTimeSec]);

  const handleStartGhostRace = () => {
    setRaceStatus('racing');
    setRaceElapsedSec(0);
    setCurrentQIdx(0);
    setCorrectCount(0);
    setPenaltySec(0);
    setNewRecordAchieved(false);
  };

  const handleAnswerRaceQuestion = (optId: number) => {
    if (raceStatus !== 'racing') return;
    const q = GHOST_RACE_QUESTIONS[currentQIdx];
    const isRight = optId === q.correctId;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;
    const nextPenalty = isRight ? penaltySec : penaltySec + 3; // +3s penalty for wrong tap
    setCorrectCount(nextCorrect);
    setPenaltySec(nextPenalty);

    if (currentQIdx + 1 < GHOST_RACE_QUESTIONS.length) {
      setCurrentQIdx((i) => i + 1);
    } else {
      // Finish Race
      setRaceStatus('finished');
      const totalEffectiveTime = raceElapsedSec + nextPenalty;
      if (nextCorrect === GHOST_RACE_QUESTIONS.length && totalEffectiveTime < ghostBestTimeSec) {
        setGhostBestTimeSec(totalEffectiveTime);
        setNewRecordAchieved(true);
        try {
          window.localStorage.setItem('math9_ghost_best_sec', String(totalEffectiveTime));
        } catch {
          // ignore storage restrictions
        }
      }
    }
  };

  const totalEffectiveTime = raceElapsedSec + penaltySec;

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-rose-300 p-4 md:p-6 my-6">
      {/* Phase 16 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-rose-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-950 mb-2">
            👁️ فاز ۱۶ فعال شد: تفکیک‌گر بصری ضدِ خطای دید و بی‌دقتی + مسابقه با سایه رکورد شخصی (Ghost Mode)
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            سپر دیداری ضدِ بی‌دقتی (کدگذاری رنگی پرانتزها و علامت‌ها) و پیست مسابقه با سایه (Ghost Race)
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            رنگ‌بندی لایه‌به‌لایه پرانتزهای تو در تو، توان‌های منفی و علامت‌های قرینه برای به صفر رساندن خطای دید + رقابت زنده سرعتی با بهترین رکورد شخصی
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('focus')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'focus'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            👁️ ۱. تفکیک‌گر بصری ضدِ خطای دید و بی‌دقتی
          </button>
          <button
            onClick={() => setSubTab('ghost')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'ghost'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            👻 ۲. مسابقه زنده با سایه رکورد شخصی (Ghost Mode)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: VISUAL ANTI-CARELESSNESS & DYSCALCULIA/ADHD FOCUS MODE */}
      {subTab === 'focus' && (
        <div className="space-y-6">
          {/* Visual Accessibility Controls & Expression Switcher */}
          <div className="bg-gradient-to-l from-rose-50 to-amber-50 border border-rose-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-rose-950">عبارت‌های پرخطر امتحانی:</span>
              {NESTED_EXPRESSIONS.map((ex, idx) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setActiveExprIdx(idx);
                    setRevealedLayerCount(ex.layerByLayerSteps.length);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeExprIdx === idx
                      ? 'bg-rose-600 text-white shadow'
                      : 'bg-white text-slate-700 border border-rose-200 hover:bg-rose-100/50'
                  }`}
                >
                  {ex.title.slice(0, 28)}...
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-rose-200">
                <input
                  type="checkbox"
                  checked={highContrastMode}
                  onChange={(e) => setHighContrastMode(e.target.checked)}
                  className="accent-rose-600 w-4 h-4"
                />
                🎨 کدگذاری رنگی پرانتزها و منفی‌ها
              </label>
              <label className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-rose-200">
                <input
                  type="checkbox"
                  checked={extraSpacingMode}
                  onChange={(e) => setExtraSpacingMode(e.target.checked)}
                  className="accent-indigo-600 w-4 h-4"
                />
                ↔️ فاصله‌گذاری عریض ضدِ پرش چشم
              </label>
            </div>
          </div>

          {/* Color-Coded Nested Expression Display Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg bg-rose-100 text-rose-950 text-xs font-extrabold">
                {currentExpr.chapterBadge}
              </span>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="px-2 py-0.5 rounded bg-emerald-200 text-emerald-950">
                  ( ) لایه ۱: پرانتز داخلی
                </span>
                <span className="px-2 py-0.5 rounded bg-sky-200 text-sky-950">
                  [ ] لایه ۲: کروشه میانی
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-200 text-purple-950">
                  {`{ } لایه ۳: آکولاد بیرونی`}
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-600 text-white">
                  - علامت منفی/قرینه
                </span>
              </div>
            </div>

            <h3 className="text-base font-extrabold text-slate-900">{currentExpr.title}</h3>

            {/* Interactive Tokenized Visual Box */}
            <div
              dir="ltr"
              className={`bg-slate-50 border-2 border-slate-300 rounded-2xl p-5 flex flex-wrap items-center justify-center font-mono text-base md:text-xl ${
                extraSpacingMode ? 'gap-2.5 tracking-wider' : 'gap-0.5'
              }`}
            >
              {currentExpr.colorCodedTokens.map((tok, i) => (
                <span key={i} className={`transition-all ${getTokenBadgeStyle(tok.type)}`}>
                  {tok.text}
                </span>
              ))}
            </div>

            {/* Layer-by-Layer Onion Peeler Controls */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs md:text-sm font-extrabold text-slate-900">
                  🧅 باز کردن لایه‌به‌لایه از هسته داخلی به بیرون (روش پوست کندن پیاز):
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setRevealedLayerCount(1)}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                  >
                    فقط لایه ۱ (داخلی‌ترین)
                  </button>
                  <button
                    onClick={() =>
                      setRevealedLayerCount((c) =>
                        Math.min(c + 1, currentExpr.layerByLayerSteps.length)
                      )
                    }
                    className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                  >
                    نمایش لایه بعدی ➕
                  </button>
                  <button
                    onClick={() => setRevealedLayerCount(currentExpr.layerByLayerSteps.length)}
                    className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                  >
                    نمایش همه لایه‌ها
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {currentExpr.layerByLayerSteps
                  .slice(0, revealedLayerCount)
                  .map((layer, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border-2 space-y-1.5 transition-all ${layer.layerColorClass}`}
                    >
                      <div className="text-xs font-extrabold">{layer.layerTitle}</div>
                      <div className="text-xs opacity-90">{layer.ruleUsed}</div>
                      <div className="bg-white rounded-lg p-2 border border-slate-200">
                        <Latex math={layer.latex} block />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 text-xs font-bold text-amber-950">
              🚨 <strong>هشدار ضدِ بی‌دقتی:</strong> {currentExpr.carelessnessTrap}
            </div>
          </div>

          {/* Pre-Submission Anti-Carelessness Checklist */}
          <div className="border-2 border-indigo-200 rounded-2xl p-4 bg-indigo-50/40 space-y-3">
            <h4 className="text-sm font-extrabold text-indigo-950">
              ✅ چک‌لیست ۲۰ ثانیه‌ای ضدِ بی‌دقتی (قبل از تحویل برگه امتحان نهایی تیک بزنید):
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-bold text-slate-800">
              {[
                {
                  id: 1,
                  text: '۱. آیا بعد از هر علامت منفی، عبارتِ بازشده یا اتحاد را داخل [کروشه محافظ] قرار داده‌ام؟'
                },
                {
                  id: 2,
                  text: '۲. آیا هنگام ساده کردن رادیکال با فرجه زوج، ابتدا قدرمطلق |x| نوشته‌ام؟'
                },
                {
                  id: 3,
                  text: '۳. آیا در توان صفر و زوج، چک کرده‌ام که علامت منفی داخل پرانتز است یا بیرون پرانتز؟'
                },
                {
                  id: 4,
                  text: '۴. آیا در تقسیم توان‌های ۱۰، توان منفی مخرج را هنگام انتقال به صورت مثبت کرده‌ام؟'
                }
              ].map((item) => (
                <label
                  key={item.id}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                    checklistState[item.id]
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!checklistState[item.id]}
                    onChange={() =>
                      setChecklistState((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>{item.text}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: GHOST MODE PERSONAL RECORD RACE */}
      {subTab === 'ghost' && (
        <div className="space-y-6">
          {/* Ghost Race Header & Track Visual */}
          <div className="bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-xs font-extrabold">
                  Ghost Mode — رقابت زنده با سایه رکورد شخصی
                </span>
                <h3 className="text-base md:text-lg font-extrabold mt-1">
                  ۵ تست سرعتی فصل ۴ را سریع‌تر از «سایه رکورد قبلی خودتان» حل کنید!
                </h3>
                <p className="text-xs text-indigo-200 mt-0.5">
                  هر پاسخ غلط ۳ ثانیه جریمه زمانی دارد. اگر هر ۵ تست را درست بزنید و از سایه جلو بزنید، رکورد جدیدتان ثبت می‌شود!
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-white/10 border border-white/20 px-3.5 py-2 rounded-xl text-center">
                  <div className="text-[11px] text-indigo-200">رکورد سایه (Ghost)</div>
                  <div className="text-base font-extrabold font-mono text-amber-300">
                    {ghostBestTimeSec}s
                  </div>
                </div>
                <div className="bg-white/10 border border-white/20 px-3.5 py-2 rounded-xl text-center">
                  <div className="text-[11px] text-indigo-200">زمان شما (+جریمه)</div>
                  <div className="text-base font-extrabold font-mono text-emerald-300">
                    {totalEffectiveTime}s
                  </div>
                </div>
                <button
                  onClick={handleStartGhostRace}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs md:text-sm font-extrabold shadow-md transition-all"
                >
                  {raceStatus === 'racing' ? '🔄 شروع مجدد مسابقه' : '🏁 استارت مسابقه با سایه'}
                </button>
              </div>
            </div>

            {/* Live Dual Progress Race Track */}
            <div className="space-y-2.5 bg-black/30 p-4 rounded-xl border border-white/10">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-emerald-300">
                  <span>🏎️ پیشتازی شما (سوال {Math.min(currentQIdx + 1, 5)} از ۵)</span>
                  <span>{studentProgressPercent}%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all duration-300"
                    style={{ width: `${studentProgressPercent}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-amber-300">
                  <span>👻 حرکت سایه رکورد قبلی شما ({ghostBestTimeSec} ثانیه)</span>
                  <span>{ghostProgressPercent}%</span>
                </div>
                <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-amber-400 to-rose-500 transition-all duration-500"
                    style={{ width: `${ghostProgressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Active Race Question Arena */}
          {raceStatus === 'idle' && (
            <div className="border-2 border-dashed border-indigo-300 rounded-2xl p-8 text-center space-y-3 bg-indigo-50/30">
              <div className="text-base font-extrabold text-indigo-950">
                آماده شکستن رکورد {ghostBestTimeSec} ثانیه‌ای سایه هستید؟
              </div>
              <p className="text-xs text-slate-600">
                روی دکمه سبز «استارت مسابقه با سایه» کلیک کنید تا تایمر و حرکت سایه شروع شود!
              </p>
            </div>
          )}

          {raceStatus === 'racing' && (
            <div className="border-2 border-indigo-300 rounded-2xl p-5 bg-white shadow-md space-y-4">
              <div className="flex items-center justify-between text-xs font-extrabold text-indigo-900">
                <span>
                  ⚡ سوال سرعتی {currentQIdx + 1} از {GHOST_RACE_QUESTIONS.length}
                </span>
                <span>پاسخ‌های صحیح تا الان: {correctCount}</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <Latex math={GHOST_RACE_QUESTIONS[currentQIdx].promptLatex} block />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {GHOST_RACE_QUESTIONS[currentQIdx].options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleAnswerRaceQuestion(opt.id)}
                    className="py-3.5 px-4 rounded-xl border-2 border-slate-200 bg-white hover:border-indigo-500 hover:bg-indigo-50 transition-all flex items-center justify-center"
                  >
                    <Latex math={opt.label} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {raceStatus === 'finished' && (
            <div
              className={`border-2 rounded-2xl p-5 space-y-3 ${
                newRecordAchieved
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : 'bg-indigo-50 border-indigo-300 text-indigo-950'
              }`}
            >
              <div className="text-base md:text-lg font-extrabold">
                {newRecordAchieved
                  ? `🏆 رکوردشکنی تاریخی! شما سایه را شکست دادید و رکورد جدید ${totalEffectiveTime} ثانیه ثبت شد!`
                  : `🏁 پایان مسابقه! تعداد پاسخ صحیح: ${correctCount} از ۵ | زمان نهایی (با احتساب جریمه): ${totalEffectiveTime} ثانیه`}
              </div>
              <p className="text-xs">
                {newRecordAchieved
                  ? 'در مسابقه بعدی، سایه با سرعت جدید شما حرکت خواهد کرد تا همیشه خودتان را به چالش بکشید!'
                  : `برای ثبت رکورد جدید، باید هر ۵ سوال را بدون خطا و در زمانی کمتر از ${ghostBestTimeSec} ثانیه حل کنید.`}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
