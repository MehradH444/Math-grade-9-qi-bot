import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MathRenderer } from '@/components/math/MathRenderer';
import {
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Keyboard,
  Lightbulb,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

interface MathKey {
  label: string;
  latexDisplay: string;
  insertLatex: string;
  category: 'powers' | 'radicals' | 'operators' | 'numbers';
  description?: string;
}

const MATH_KEYS: MathKey[] = [
  // Powers & Scientific Notation
  {
    label: 'توان ۲',
    latexDisplay: 'x^2',
    insertLatex: '^{2}',
    category: 'powers',
    description: 'مجذور (توان دوم)',
  },
  {
    label: 'توان ۳',
    latexDisplay: 'x^3',
    insertLatex: '^{3}',
    category: 'powers',
    description: 'مکعب (توان سوم)',
  },
  {
    label: 'توان منفی',
    latexDisplay: 'x^{-n}',
    insertLatex: '^{-1}',
    category: 'powers',
    description: 'وارون ضربی (توان منفی)',
  },
  {
    label: 'توان دلخواه',
    latexDisplay: 'a^{n}',
    insertLatex: '^{n}',
    category: 'powers',
    description: 'پایه به توان n',
  },
  {
    label: 'توان کسری',
    latexDisplay: 'a^{\\frac{m}{n}}',
    insertLatex: '^{\\frac{m}{n}}',
    category: 'powers',
    description: 'تبدیل توان کسری به رادیکال',
  },
  {
    label: 'نماد علمی',
    latexDisplay: '\\times 10^{n}',
    insertLatex: ' \\times 10^{-4}',
    category: 'powers',
    description: 'نمایش علمی اعداد',
  },
  {
    label: 'توان صفر',
    latexDisplay: '(a)^0 = 1',
    insertLatex: '^{0}',
    category: 'powers',
    description: 'هر عدد غیرصفر به توان صفر',
  },
  {
    label: 'کسر توانی',
    latexDisplay: '\\left(\\frac{a}{b}\\right)^{-n}',
    insertLatex: '\\left(\\frac{a}{b}\\right)^{-n}',
    category: 'powers',
    description: 'معکوس کردن پایه در توان منفی',
  },

  // Radicals & Roots
  {
    label: 'رادیکال (فرجه ۲)',
    latexDisplay: '\\sqrt{x}',
    insertLatex: '\\sqrt{2}',
    category: 'radicals',
    description: 'ریشه دوم (مثبت)',
  },
  {
    label: 'ریشه سوم',
    latexDisplay: '\\sqrt[3]{x}',
    insertLatex: '\\sqrt[3]{8}',
    category: 'radicals',
    description: 'رادیکال با فرجه ۳',
  },
  {
    label: 'ریشه nام',
    latexDisplay: '\\sqrt[n]{a^m}',
    insertLatex: '\\sqrt[n]{a^{m}}',
    category: 'radicals',
    description: 'فرم عمومی رادیکال',
  },
  {
    label: 'قدرمطلق',
    latexDisplay: '|x|',
    insertLatex: '|x|',
    category: 'radicals',
    description: 'خروجی فرجه زوج: |a|',
  },
  {
    label: 'گویاسازی تک‌جمله‌ای',
    latexDisplay: '\\frac{a}{\\sqrt{b}}',
    insertLatex: '\\frac{1}{\\sqrt{2}} \\times \\frac{\\sqrt{2}}{\\sqrt{2}}',
    category: 'radicals',
    description: 'ضرب در عامل گویاکننده',
  },
  {
    label: 'مزدوج رادیکالی',
    latexDisplay: '\\sqrt{a} \\pm \\sqrt{b}',
    insertLatex: '\\frac{1}{\\sqrt{3}-\\sqrt{2}} \\times \\frac{\\sqrt{3}+\\sqrt{2}}{\\sqrt{3}+\\sqrt{2}}',
    category: 'radicals',
    description: 'گویا کردن با اتحاد مزدوج',
  },

  // Fractions & Operators
  {
    label: 'کسر',
    latexDisplay: '\\frac{a}{b}',
    insertLatex: '\\frac{a}{b}',
    category: 'operators',
  },
  {
    label: 'ضرب',
    latexDisplay: '\\times',
    insertLatex: ' \\times ',
    category: 'operators',
  },
  {
    label: 'تقسیم',
    latexDisplay: '\\div',
    insertLatex: ' \\div ',
    category: 'operators',
  },
  {
    label: 'جمع و تفریق',
    latexDisplay: '\\pm',
    insertLatex: ' \\pm ',
    category: 'operators',
  },
  {
    label: 'مساوی',
    latexDisplay: '=',
    insertLatex: ' = ',
    category: 'operators',
  },
  {
    label: 'نامساوی',
    latexDisplay: '\\neq',
    insertLatex: ' \\neq ',
    category: 'operators',
  },
  {
    label: 'پرانتز',
    latexDisplay: '(\\dots)',
    insertLatex: '(-3)^{2}',
    category: 'operators',
  },
  {
    label: 'متغیرها',
    latexDisplay: 'a, b, x',
    insertLatex: 'x',
    category: 'operators',
  },

  // Numbers
  { label: '1', latexDisplay: '1', insertLatex: '1', category: 'numbers' },
  { label: '2', latexDisplay: '2', insertLatex: '2', category: 'numbers' },
  { label: '3', latexDisplay: '3', insertLatex: '3', category: 'numbers' },
  { label: '4', latexDisplay: '4', insertLatex: '4', category: 'numbers' },
  { label: '5', latexDisplay: '5', insertLatex: '5', category: 'numbers' },
  { label: '6', latexDisplay: '6', insertLatex: '6', category: 'numbers' },
  { label: '7', latexDisplay: '7', insertLatex: '7', category: 'numbers' },
  { label: '8', latexDisplay: '8', insertLatex: '8', category: 'numbers' },
  { label: '9', latexDisplay: '9', insertLatex: '9', category: 'numbers' },
  { label: '0', latexDisplay: '0', insertLatex: '0', category: 'numbers' },
  { label: '+', latexDisplay: '+', insertLatex: ' + ', category: 'numbers' },
  { label: '-', latexDisplay: '-', insertLatex: ' - ', category: 'numbers' },
];

interface PresetFormula {
  id: string;
  title: string;
  latex: string;
  explanation: string;
  trapNote: string;
}

const CHAPTER4_PRESETS: PresetFormula[] = [
  {
    id: 'preset-1',
    title: 'تفاوت پرانتز در توان زوج',
    latex: '(-3)^2 = +9 \\quad \\neq \\quad -3^2 = -9',
    explanation: 'وقتی منفی داخل پرانتز باشد در خودش ضرب می‌شود، اما بدون پرانتز توان فقط روی عدد ۳ اثر دارد.',
    trapNote: 'پرتکرارترین تله امتحانی نوبت اول مدارس عادی و نمونه دولتی!',
  },
  {
    id: 'preset-2',
    title: 'قانون طلایی توان کسری',
    latex: '27^{\\frac{2}{3}} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9',
    explanation: 'صورت کسر (۲) به عنوان توان و مخرج کسر (۳) به عنوان فرجه رادیکال قرار می‌گیرد.',
    trapNote: 'همیشه اول ریشه‌گیری (فرجه) را انجام دهید تا عدد کوچک شود، سپس به توان برسانید.',
  },
  {
    id: 'preset-3',
    title: 'خروجی رادیکال با فرجه زوج و فرد',
    latex: '\\sqrt{(-5)^2} = |-5| = 5 \\quad , \\quad \\sqrt[3]{(-5)^3} = -5',
    explanation: 'در فرجه‌های زوج حاصل حتماً قدرمطلق است، اما در فرجه‌های فرد علامت منفی حفظ می‌شود.',
    trapNote: 'اگر x منفی باشد، حاصل رادیکال x به توان ۲ برابر با منفی x (که عددی مثبت است) خواهد بود!',
  },
  {
    id: 'preset-4',
    title: 'گویا کردن مخرج دو جمله‌ای (سمپاد)',
    latex: '\\frac{4}{\\sqrt{5}-1} \\times \\frac{\\sqrt{5}+1}{\\sqrt{5}+1} = \\frac{4(\\sqrt{5}+1)}{5-1} = \\sqrt{5}+1',
    explanation: 'با ضرب صورت و مخرج در مزدوج مخرج، از اتحاد مزدوج استفاده کرده و رادیکال‌ها را از مخرج حذف می‌کنیم.',
    trapNote: 'حواستان باشد مزدوج را هم در صورت و هم در مخرج ضرب کنید!',
  },
];

interface FloatingMathKeyboardProps {
  inlineMode?: boolean;
}

export const FloatingMathKeyboard: React.FC<FloatingMathKeyboardProps> = ({
  inlineMode = false,
}) => {
  const { isMathKeyboardOpen, toggleMathKeyboard, addXp } = useAppStore();

  const [activeSubTab, setActiveSubTab] = useState<'keyboard' | 'calculator'>('keyboard');
  const [selectedCategory, setSelectedCategory] = useState<'powers' | 'radicals' | 'operators' | 'numbers'>('powers');
  const [latexInput, setLatexInput] = useState<string>(
    '\\sqrt[3]{64} + (-2)^{-3} = 4 + \\frac{1}{-8} = \\frac{31}{8}'
  );
  const [copied, setCopied] = useState(false);

  // Interactive Smart Calculator States (Chapter 4 Engine)
  const [calcMode, setCalcMode] = useState<'fractionalPower' | 'scientific' | 'rationalize'>('fractionalPower');
  const [fpBase, setFpBase] = useState<number>(8);
  const [fpNum, setFpNum] = useState<number>(2);
  const [fpDen, setFpDen] = useState<number>(3);

  const [sciInput, setSciInput] = useState<string>('0.00045');

  const [ratNumerator, setRatNumerator] = useState<number>(6);
  const [ratRadicand, setRatRadicand] = useState<number>(3);

  if (!inlineMode && !isMathKeyboardOpen) {
    return null;
  }

  const handleInsertKey = (snippet: string) => {
    setLatexInput((prev) => `${prev}${snippet}`);
    addXp(2);
  };

  const handleCopyLatex = () => {
    navigator.clipboard?.writeText(latexInput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Compute Fractional Power Result
  const computeFractionalPowerLatex = () => {
    const rootVal = Math.cbrt(fpBase);
    const exactValue = Math.pow(fpBase, fpNum / fpDen);
    const isCleanVal = Number.isInteger(Number(exactValue.toFixed(4)));
    const formattedVal = isCleanVal ? Math.round(exactValue).toString() : exactValue.toFixed(3);
    void rootVal;

    return `${fpBase}^{\\frac{${fpNum}}{${fpDen}}} = \\sqrt[${fpDen}]{${fpBase}^{${fpNum}}} = \\left(\\sqrt[${fpDen}]{${fpBase}}\\right)^{${fpNum}} \\approx ${formattedVal}`;
  };

  // Compute Scientific Notation Step-by-Step
  const computeScientificNotation = () => {
    const num = parseFloat(sciInput);
    if (isNaN(num) || num === 0) {
      return {
        latex: '0 = 0 \\times 10^0',
        explanation: 'لطفا یک عدد غیرصفر وارد کنید (مثلاً 0.00045 یا 384000000).',
      };
    }
    const exponent = Math.floor(Math.log10(Math.abs(num)));
    const mantissa = Number((num / Math.pow(10, exponent)).toFixed(5));
    const shiftDir = exponent > 0 ? `${exponent} رقم به چپ` : `${Math.abs(exponent)} رقم به راست`;

    return {
      latex: `${sciInput} = ${mantissa} \\times 10^{${exponent}}`,
      explanation: `ممیز را ${shiftDir} حرکت دادیم تا عدد پایه (${mantissa}) بین ۱ و ۱۰ قرار بگیرد؛ بنابراین توان ۱۰ برابر با ${exponent} می‌شود.`,
    };
  };

  // Compute Single Radical Rationalization
  const computeRationalizationLatex = () => {
    const safeRad = Math.max(2, ratRadicand);
    const isSimplifiable = ratNumerator % safeRad === 0;
    const simplifiedCoeff = ratNumerator / safeRad;

    const finalPart = isSimplifiable
      ? `${simplifiedCoeff}\\sqrt{${safeRad}}`
      : `\\frac{${ratNumerator}\\sqrt{${safeRad}}}{${safeRad}}`;

    return `\\frac{${ratNumerator}}{\\sqrt{${safeRad}}} \\times \\frac{\\textcolor{#10b981}{\\sqrt{${safeRad}}}}{\\textcolor{#10b981}{\\sqrt{${safeRad}}}} = \\frac{${ratNumerator}\\sqrt{${safeRad}}}{\\sqrt{${safeRad * safeRad}}} = \\frac{${ratNumerator}\\sqrt{${safeRad}}}{${safeRad}} = ${finalPart}`;
  };

  const sciResult = computeScientificNotation();

  const content = (
    <div className="surface-card rounded-3xl border border-indigo-500/30 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-gradient-to-l from-indigo-600 to-purple-600 text-white">
        <div className="flex items-center gap-2">
          <Keyboard className="w-5 h-5" />
          <div>
            <h3 className="text-sm sm:text-base font-black">
              کیبورد ریاضی هوشمند و محاسبه‌گر گام‌به‌گام فصل ۴
            </h3>
            <p className="text-[11px] text-indigo-100">
              فرمول‌ساز زنده KaTeX + تبدیل‌کننده خودکار توان کسری، نماد علمی و گویاسازی مخرج
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-white/15 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveSubTab('keyboard')}
              className={`px-3 py-1 rounded-lg transition ${
                activeSubTab === 'keyboard' ? 'bg-white text-indigo-700' : 'text-white'
              }`}
            >
              ⌨️ کیبورد فرمول‌ساز
            </button>
            <button
              onClick={() => setActiveSubTab('calculator')}
              className={`px-3 py-1 rounded-lg transition ${
                activeSubTab === 'calculator' ? 'bg-white text-indigo-700' : 'text-white'
              }`}
            >
              🧮 محاسبه‌گر هوشمند فصل ۴
            </button>
          </div>

          {!inlineMode && (
            <button
              onClick={toggleMathKeyboard}
              className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 transition"
              title="بستن کیبورد"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {activeSubTab === 'keyboard' ? (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Live KaTeX Preview Box */}
          <div className="rounded-2xl border-2 border-indigo-500/20 bg-slate-50 dark:bg-slate-950/70 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                پیش‌نمایش زنده فرمول ریاضی:
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopyLatex}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'کپی شد!' : 'کپی فرمول'}
                </button>
                <button
                  onClick={() => setLatexInput('')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  پاک کردن
                </button>
              </div>
            </div>

            <div className="min-h-[68px] flex items-center justify-center bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-800 overflow-x-auto">
              {latexInput.trim() ? (
                <MathRenderer latex={latexInput} block />
              ) : (
                <span className="text-xs text-slate-400">
                  روی دکمه‌های کیبورد زیر بزنید تا فرمول اینجا ساخته شود...
                </span>
              )}
            </div>

            <div className="mt-2.5">
              <input
                type="text"
                dir="ltr"
                value={latexInput}
                onChange={(e) => setLatexInput(e.target.value)}
                placeholder="Type or tap buttons..."
                className="w-full px-3 py-2 rounded-xl text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'powers', label: '⚡ توان و نماد علمی' },
              { id: 'radicals', label: '√ رادیکال، ریشه و گویاسازی' },
              { id: 'operators', label: '➗ کسر و عملگرها' },
              { id: 'numbers', label: '🔢 اعداد و علائم' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as MathKey['category'])}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Touch Keys Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {MATH_KEYS.filter((k) => k.category === selectedCategory).map((key, index) => (
              <button
                key={index}
                onClick={() => handleInsertKey(key.insertLatex)}
                className="flex flex-col items-center justify-center p-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:border-indigo-500 hover:bg-indigo-500/5 active:scale-95 transition"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  <MathRenderer latex={key.latexDisplay} />
                </div>
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 mt-1">
                  {key.label}
                </span>
                {key.description && (
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 text-center">
                    {key.description}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Quick Exam Presets */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs font-extrabold text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              الگوهای آماده و تله‌های امتحانی فصل ۴ (لمس کنید تا در آزمایشگاه باز شود):
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {CHAPTER4_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    setLatexInput(preset.latex);
                    addXp(5);
                  }}
                  className="text-right p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-indigo-500 transition space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                      {preset.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                      +5 XP
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {preset.explanation}
                  </div>
                  <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    ⚠️ {preset.trapNote}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Smart Chapter 4 Step-by-Step Calculator */
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCalcMode('fractionalPower')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                calcMode === 'fractionalPower'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Calculator className="w-4 h-4" />
              تبدیل توان کسری به رادیکال
            </button>
            <button
              onClick={() => setCalcMode('scientific')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                calcMode === 'scientific'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              🔬 تبدیل عدد به نماد علمی
            </button>
            <button
              onClick={() => setCalcMode('rationalize')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                calcMode === 'rationalize'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              ✨ گویا کردن خودکار مخرج کسر
            </button>
          </div>

          {calcMode === 'fractionalPower' && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/40">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">پایه (a):</label>
                  <input
                    type="number"
                    value={fpBase}
                    onChange={(e) => setFpBase(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-xl text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">صورت توان (m):</label>
                  <input
                    type="number"
                    value={fpNum}
                    onChange={(e) => setFpNum(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-xl text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">مخرج یا فرجه (n):</label>
                  <input
                    type="number"
                    min={2}
                    value={fpDen}
                    onChange={(e) => setFpDen(Math.max(2, Number(e.target.value) || 2))}
                    className="w-full px-3 py-2 rounded-xl text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-indigo-500/20 text-center">
                <MathRenderer latex={computeFractionalPowerLatex()} block />
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-3 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  قانون: مخرجِ توان کسری ({fpDen}) همیشه به عنوان فرجه رادیکال و صورت ({fpNum}) به عنوان توان پایه قرار می‌گیرد.
                </span>
              </div>
            </div>
          )}

          {calcMode === 'scientific' && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/40">
              <div>
                <label className="block text-xs font-bold mb-1">
                  هر عدد بسیار بزرگ یا کوچک را وارد کنید:
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={sciInput}
                  onChange={(e) => setSciInput(e.target.value)}
                  placeholder="0.00045 or 149600000"
                  className="w-full px-3 py-2 rounded-xl text-center font-mono font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-indigo-500/20 text-center">
                <MathRenderer latex={sciResult.latex} block />
              </div>

              <div className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 px-3 py-2.5 rounded-xl">
                💡 {sciResult.explanation}
              </div>
            </div>
          )}

          {calcMode === 'rationalize' && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/40">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">صورت کسر (a):</label>
                  <input
                    type="number"
                    value={ratNumerator}
                    onChange={(e) => setRatNumerator(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-xl text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">عدد زیر رادیکال در مخرج (b):</label>
                  <input
                    type="number"
                    min={2}
                    value={ratRadicand}
                    onChange={(e) => setRatRadicand(Math.max(2, Number(e.target.value) || 2))}
                    className="w-full px-3 py-2 rounded-xl text-center font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-indigo-500/20 text-center overflow-x-auto">
                <MathRenderer latex={computeRationalizationLatex()} block />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (inlineMode) {
    return content;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-2 sm:p-4 bg-slate-950/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-5">
      <div className="max-w-4xl mx-auto max-h-[82vh] overflow-y-auto">{content}</div>
    </div>
  );
};
