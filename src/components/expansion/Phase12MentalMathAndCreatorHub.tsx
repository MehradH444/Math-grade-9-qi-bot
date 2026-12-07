import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface MentalDrillQuestion {
  id: number;
  techniqueBadge: string;
  promptText: string;
  promptLatex: string;
  correctAnswer: string;
  mentalShortcutLatex: string;
  explanation: string;
}

interface CustomDesignedQuestion {
  id: string;
  authorName: string;
  topic: string;
  difficulty: 'مدارس عادی' | 'نمونه دولتی' | 'تیزهوشان (سمپاد)';
  promptText: string;
  promptLatex: string;
  options: [string, string, string, string];
  correctIndex: number;
  solutionHint: string;
  challengeCode: string;
}

const MENTAL_DRILL_QUESTIONS: MentalDrillQuestion[] = [
  {
    id: 1,
    techniqueBadge: 'تکنیک ۱: مجذور اعداد ختم به ۵',
    promptText: 'بدون ماشین‌حساب و در کمتر از ۵ ثانیه، حاصل 65 به توان ۲ را حساب کنید:',
    promptLatex: '65^2 = ?',
    correctAnswer: '4225',
    mentalShortcutLatex: '6 \\times (6 + 1) = 42 \\implies \\text{Append } 25 \\implies 4225',
    explanation: 'رقم دهگان (۶) را در عدد بعدی خودش (۷) ضرب کنید (۴۲) و عدد ۲۵ را جلوی آن بنویسید!'
  },
  {
    id: 2,
    techniqueBadge: 'تکنیک ۲: ضرب سریع با اتحاد مزدوج',
    promptText: 'حاصل‌ضرب ۳۸ در ۴۲ را به کمک میانگین دو عدد (۴۰) ذهنی محاسبه کنید:',
    promptLatex: '38 \\times 42 = (40 - 2)(40 + 2) = ?',
    correctAnswer: '1596',
    mentalShortcutLatex: '40^2 - 2^2 = 1600 - 4 = 1596',
    explanation: 'هر دو عدد ۲ واحد با ۴۰ فاصله دارند؛ پس حاصل برابر است با مجذور ۴۰ منهای مجذور ۲.'
  },
  {
    id: 3,
    techniqueBadge: 'تکنیک ۳: محاسبه با اتحاد مربع و مزدوج',
    promptText: 'حاصل تفاضل مجذور دو عدد متوالی ۵۱ و ۴۹ را ذهنی بیابید:',
    promptLatex: '51^2 - 49^2 = ?',
    correctAnswer: '200',
    mentalShortcutLatex: '(51 - 49)(51 + 49) = 2 \\times 100 = 200',
    explanation: 'به‌جای به توان رساندن ۵۱ و ۴۹، از اتحاد مزدوج (تفاضل ضربدر مجموع) استفاده کنید!'
  },
  {
    id: 4,
    techniqueBadge: 'تکنیک ۴: ریشه سوم سریع مکعب کامل',
    promptText: 'اگر بدانیم ۱۷۵۷۶ یک مکعب کامل است، ریشه سوم آن کدام عدد دو رقمی است؟',
    promptLatex: '\\sqrt[3]{17576} = ?',
    correctAnswer: '26',
    mentalShortcutLatex: '\\text{Ones digit } 6 \\implies 6 \\quad , \\quad 2^3 \\le 17 < 3^3 \\implies 20 + 6 = 26',
    explanation: 'رقم یکان ۶ در مکعب‌ها همیشه به ۶ ختم می‌شود؛ سه رقم آخر (۵۷۶) را جدا کنید، ریشه سوم ۱۷ بین ۲ و ۳ است، پس دهگان ۲ است (۲۶).'
  }
];

export const Phase12MentalMathAndCreatorHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'mental' | 'creator'>('mental');

  // Sub-tab 1: Mental Math Interactive Simulators State
  const [ending5Tens, setEnding5Tens] = useState<number>(7); // represents 75^2
  const [conjCenter, setConjCenter] = useState<number>(30);
  const [conjDelta, setConjDelta] = useState<number>(3);
  const [radTargetN, setRadTargetN] = useState<number>(53);

  // Mental Drill Quiz State
  const [drillIdx, setDrillIdx] = useState<number>(0);
  const [drillInput, setDrillInput] = useState<string>('');
  const [drillStatus, setDrillStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [drillSolvedCount, setDrillSolvedCount] = useState<number>(0);

  // Sub-tab 2: "Be the Question Designer" Workshop State
  const [authorName, setAuthorName] = useState<string>('طراح جوان ریاضی نهم');
  const [qTopic, setQTopic] = useState<string>('فصل ۴: توان و ریشه');
  const [qDifficulty, setQDifficulty] = useState<'مدارس عادی' | 'نمونه دولتی' | 'تیزهوشان (سمپاد)'>('تیزهوشان (سمپاد)');
  const [qPromptText, setQPromptText] = useState<string>('حاصل عبارت توانی و رادیکالی زیر برابر با کدام گزینه است؟');
  const [qPromptLatex, setQPromptLatex] = useState<string>('(-8)^0 + \\sqrt{49} - \\left(\\frac{1}{3}\\right)^{-2} = ?');
  const [opt1, setOpt1] = useState<string>('-1');
  const [opt2, setOpt2] = useState<string>('0');
  const [opt3, setOpt3] = useState<string>('17');
  const [opt4, setOpt4] = useState<string>('-3');
  const [correctIdx, setCorrectIdx] = useState<number>(0);
  const [qSolutionHint, setQSolutionHint] = useState<string>(
    '(-8)^0 برابر ۱ است، جذر ۴۹ برابر ۷ است و (1/3) به توان -2 برابر ۹ می‌شود؛ بنابراین 1 + 7 - 9 = -1.'
  );

  const [createdQuestions, setCreatedQuestions] = useState<CustomDesignedQuestion[]>([
    {
      id: 'sample-1',
      authorName: 'نمونه اولیه کارگاه',
      topic: 'فصل ۴: توان و ریشه',
      difficulty: 'نمونه دولتی',
      promptText: 'اگر x = 3 باشد، حاصل عبارت زیر کدام است؟',
      promptLatex: '\\sqrt{x^2 + 16} - x^0 = ?',
      options: ['4', '5', '6', '3'],
      correctIndex: 0,
      solutionHint: 'جذر (9+16) برابر جذر ۲۵ یعنی ۵ است؛ ۵ منهای ۱ برابر ۴ می‌شود.',
      challengeCode: 'CH9-4021'
    }
  ]);
  const [testPlayPicked, setTestPlayPicked] = useState<Record<string, number>>({});

  // Radical Linear Approximation Calculator: sqrt(N) ≈ a + (N - a^2) / (2a)
  const radApproxCalc = useMemo(() => {
    const cleanN = Math.max(2, Math.min(400, radTargetN));
    const a = Math.floor(Math.sqrt(cleanN));
    const diff = cleanN - a * a;
    const approx = a + diff / (2 * a);
    const exact = Math.sqrt(cleanN);
    const error = Math.abs(approx - exact);
    return {
      cleanN,
      a,
      aSquared: a * a,
      diff,
      denom: 2 * a,
      approx: approx.toFixed(2),
      exact: exact.toFixed(3),
      error: error.toFixed(3)
    };
  }, [radTargetN]);

  // Scientific Validator for Student Question Designer
  const validationReport = useMemo(() => {
    const issues: string[] = [];
    const optionsArr = [opt1.trim(), opt2.trim(), opt3.trim(), opt4.trim()];
    if (!qPromptText.trim()) issues.push('متن صورت سوال نباید خالی باشد.');
    if (!qPromptLatex.trim()) issues.push('فرمول ریاضی سوال نباید خالی باشد.');

    // Check curly braces balance in LaTeX
    const openBraces = (qPromptLatex.match(/\{/g) || []).length;
    const closeBraces = (qPromptLatex.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      issues.push('تعداد آکولادهای باز { و بسته } در فرمول LaTeX برابر نیست.');
    }

    if (optionsArr.some((o) => o === '')) {
      issues.push('هر ۴ گزینه باید مقدار داشته باشند.');
    }
    const uniqueOpts = new Set(optionsArr.filter(Boolean));
    if (uniqueOpts.size < 4 && optionsArr.every(Boolean)) {
      issues.push('تله طراحی: دو یا چند گزینه تکراری وارد کرده‌اید! هر ۴ گزینه باید متمایز باشند.');
    }
    if (!qSolutionHint.trim()) {
      issues.push('لطفاً توضیح کوتاه راه‌حل یا نکته آموزشی سوال را بنویسید.');
    }

    return {
      isValid: issues.length === 0,
      issues
    };
  }, [qPromptText, qPromptLatex, opt1, opt2, opt3, opt4, qSolutionHint]);

  const currentDrill = MENTAL_DRILL_QUESTIONS[drillIdx];

  const handleCheckMentalDrill = () => {
    const cleaned = drillInput.trim().replace(/[۰-۹]/g, (d) =>
      String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    );
    if (cleaned === currentDrill.correctAnswer) {
      setDrillStatus('correct');
      setDrillSolvedCount((c) => c + 1);
    } else {
      setDrillStatus('wrong');
    }
  };

  const handlePublishQuestion = () => {
    if (!validationReport.isValid) return;
    const code = `CH9-${Math.floor(1000 + Math.random() * 9000)}`;
    const newQ: CustomDesignedQuestion = {
      id: `custom-${Date.now()}`,
      authorName: authorName.trim() || 'طراح ریاضی نهم',
      topic: qTopic,
      difficulty: qDifficulty,
      promptText: qPromptText,
      promptLatex: qPromptLatex,
      options: [opt1, opt2, opt3, opt4],
      correctIndex: correctIdx,
      solutionHint: qSolutionHint,
      challengeCode: code
    };
    setCreatedQuestions((prev) => [newQ, ...prev]);
  };

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-fuchsia-300 p-4 md:p-6 my-6">
      {/* Phase 12 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-fuchsia-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-fuchsia-100 text-fuchsia-950 mb-2">
            ⚡ فاز ۱۲ فعال شد: مربی محاسبات ذهنی سریع + کارگاه «طراح سوال شو»
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            باشگاه محاسبات ذهنی بدون ماشین‌حساب و موتور طراحی و اعتبارسنجی سوال دانش‌آموز
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            تکنیک‌های ۵ ثانیه‌ای مجذور، ضرب مزدوج و تقریب رادیکال‌ها + طراحی سوال استاندارد با بررسی خودکار علمی و کد چالش هم‌کلاسی
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('mental')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'mental'
                ? 'bg-fuchsia-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ⚡ ۱. مربی محاسبات ذهنی سریع (بدون ماشین‌حساب)
          </button>
          <button
            onClick={() => setSubTab('creator')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'creator'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ✍️ ۲. کارگاه «طراح سوال شو» و چالش هم‌کلاسی
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: MENTAL MATH SPEED COACH */}
      {subTab === 'mental' && (
        <div className="space-y-6">
          {/* 3 Interactive Technique Simulators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Technique 1 Card */}
            <div className="border-2 border-fuchsia-200 rounded-2xl p-4 bg-fuchsia-50/40 space-y-3">
              <div className="text-xs font-extrabold text-fuchsia-900">
                🔥 تکنیک ۱: مجذور ۲ ثانیه‌ای اعداد ختم به ۵
              </div>
              <label className="block text-xs font-bold text-slate-700">
                رقم دهگان را تغییر دهید (n = {ending5Tens} یعنی عدد {ending5Tens}5):
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={ending5Tens}
                  onChange={(e) => setEnding5Tens(Number(e.target.value))}
                  className="w-full mt-1.5"
                />
              </label>
              <div className="bg-white border border-fuchsia-200 rounded-xl p-2.5">
                <Latex
                  math={`(${ending5Tens}5)^2 = [${ending5Tens} \\times ${
                    ending5Tens + 1
                  }]25 = ${ending5Tens * (ending5Tens + 1)}25`}
                  block
                />
              </div>
              <p className="text-[11px] text-slate-600">
                فرمول ذهنی: دهگان ({ending5Tens}) را در عدد بعدی خودش ({ending5Tens + 1}) ضرب کنید ({ending5Tens * (ending5Tens + 1)}) و همیشه ۲۵ را سمت راست آن بگذارید!
              </p>
            </div>

            {/* Technique 2 Card */}
            <div className="border-2 border-indigo-200 rounded-2xl p-4 bg-indigo-50/40 space-y-3">
              <div className="text-xs font-extrabold text-indigo-900">
                ⚡ تکنیک ۲: ضرب ذهنی با اتحاد مزدوج (m - d)(m + d)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] font-bold text-slate-700">
                  عدد میانگین (m = {conjCenter}):
                  <input
                    type="range"
                    min={10}
                    max={90}
                    step={10}
                    value={conjCenter}
                    onChange={(e) => setConjCenter(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </label>
                <label className="text-[11px] font-bold text-slate-700">
                  فاصله از میانگین (d = {conjDelta}):
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={conjDelta}
                    onChange={(e) => setConjDelta(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </label>
              </div>
              <div className="bg-white border border-indigo-200 rounded-xl p-2.5">
                <Latex
                  math={`${conjCenter - conjDelta} \\times ${
                    conjCenter + conjDelta
                  } = ${conjCenter}^2 - ${conjDelta}^2 = ${
                    conjCenter * conjCenter - conjDelta * conjDelta
                  }`}
                  block
                />
              </div>
              <p className="text-[11px] text-slate-600">
                به‌جای ضرب ستونی دو عدد دورقمی، مجذور فاصله ({conjDelta * conjDelta}) را از مجذور عدد رُند ({conjCenter * conjCenter}) کم کنید.
              </p>
            </div>

            {/* Technique 3 Card */}
            <div className="border-2 border-teal-200 rounded-2xl p-4 bg-teal-50/40 space-y-3">
              <div className="text-xs font-extrabold text-teal-900">
                🎯 تکنیک ۳: تقریب اعشاری رادیکال بدون ماشین‌حساب
              </div>
              <label className="block text-xs font-bold text-slate-700">
                عدد غیرمربع کامل زیر رادیکال (N = {radApproxCalc.cleanN}):
                <input
                  type="range"
                  min={5}
                  max={120}
                  value={radTargetN}
                  onChange={(e) => setRadTargetN(Number(e.target.value))}
                  className="w-full mt-1.5"
                />
              </label>
              <div className="bg-white border border-teal-200 rounded-xl p-2.5">
                <Latex
                  math={`\\sqrt{${radApproxCalc.cleanN}} \\approx ${radApproxCalc.a} + \\frac{${radApproxCalc.diff}}{2 \\times ${radApproxCalc.a}} = ${radApproxCalc.approx}`}
                  block
                />
              </div>
              <p className="text-[11px] text-slate-600">
                مقدار دقیق با ماشین‌حساب: <strong>{radApproxCalc.exact}</strong> (خطای فرمول ذهنی فقط {radApproxCalc.error} است!).
              </p>
            </div>
          </div>

          {/* Interactive Speed Drill Arena */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-fuchsia-100 text-fuchsia-950 text-xs font-extrabold">
                  {currentDrill.techniqueBadge}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  سوال {drillIdx + 1} از {MENTAL_DRILL_QUESTIONS.length}
                </span>
              </div>
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">
                ⚡ امتیاز سرعت ذهنی: {drillSolvedCount * 25} XP
              </span>
            </div>

            <p className="text-sm font-extrabold text-slate-800">{currentDrill.promptText}</p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <Latex math={currentDrill.promptLatex} block />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                dir="ltr"
                value={drillInput}
                onChange={(e) => {
                  setDrillInput(e.target.value);
                  setDrillStatus('idle');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleCheckMentalDrill()}
                placeholder="پاسخ ذهنی..."
                className="px-4 py-2 rounded-xl border-2 border-slate-300 focus:border-fuchsia-500 focus:outline-none text-center font-mono text-base font-extrabold w-40"
              />
              <button
                onClick={handleCheckMentalDrill}
                className="px-5 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-extrabold shadow"
              >
                ✅ بررسی پاسخ ذهنی
              </button>
              <button
                onClick={() => {
                  setDrillIdx((i) => (i + 1) % MENTAL_DRILL_QUESTIONS.length);
                  setDrillInput('');
                  setDrillStatus('idle');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
              >
                سوال بعدی ⬅
              </button>
            </div>

            {drillStatus !== 'idle' && (
              <div
                className={`p-4 rounded-xl border-2 space-y-2 ${
                  drillStatus === 'correct'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="text-xs font-extrabold">
                  {drillStatus === 'correct'
                    ? '🎯 عالی! محاسبه ذهنی شما کاملاً دقیق بود:'
                    : `💡 پاسخ دقیق برابر با ${currentDrill.correctAnswer} است. کلید میانبر ذهنی:`}
                </div>
                <div className="bg-white border border-slate-200 rounded-lg p-2">
                  <Latex math={currentDrill.mentalShortcutLatex} block />
                </div>
                <div className="text-xs font-bold">{currentDrill.explanation}</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: "BE THE QUESTION DESIGNER" WORKSHOP */}
      {subTab === 'creator' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left/Top: Question Builder Form */}
            <div className="border-2 border-indigo-200 rounded-2xl p-4 md:p-5 bg-indigo-50/30 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm md:text-base font-extrabold text-indigo-950">
                  ✍️ میز کار طراح سوال (سوال خودت را بساز!)
                </h3>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setQPromptLatex('(-5)^0 + \\sqrt{81} - 2^{-1} \\times 4');
                      setOpt1('8');
                      setOpt2('10');
                      setOpt3('6');
                      setOpt4('7');
                      setCorrectIdx(0);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-[11px] font-bold text-indigo-800"
                  >
                    قالب آماده توان/رادیکال
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    نام طراح سوال:
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    فصل کتاب:
                  </label>
                  <select
                    value={qTopic}
                    onChange={(e) => setQTopic(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-bold"
                  >
                    <option value="فصل ۴: توان و ریشه">فصل ۴: توان و ریشه</option>
                    <option value="فصل ۱: مجموعه‌ها">فصل ۱: مجموعه‌ها</option>
                    <option value="فصل ۲: عددهای حقیقی">فصل ۲: عددهای حقیقی</option>
                    <option value="فصل ۵: عبارت‌های جبری">فصل ۵: عبارت‌های جبری</option>
                    <option value="فصل ۶: خط و معادلات خطی">فصل ۶: خط و معادلات خطی</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    سطح چالش:
                  </label>
                  <select
                    value={qDifficulty}
                    onChange={(e) => setQDifficulty(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-bold"
                  >
                    <option value="مدارس عادی">مدارس عادی</option>
                    <option value="نمونه دولتی">نمونه دولتی</option>
                    <option value="تیزهوشان (سمپاد)">تیزهوشان (سمپاد)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  صورت سوال (متن فارسی):
                </label>
                <input
                  type="text"
                  value={qPromptText}
                  onChange={(e) => setQPromptText(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  فرمول ریاضی سوال (LaTeX):
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={qPromptLatex}
                  onChange={(e) => setQPromptLatex(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { val: opt1, set: setOpt1, idx: 0, label: 'گزینه ۱' },
                  { val: opt2, set: setOpt2, idx: 1, label: 'گزینه ۲' },
                  { val: opt3, set: setOpt3, idx: 2, label: 'گزینه ۳' },
                  { val: opt4, set: setOpt4, idx: 3, label: 'گزینه ۴' }
                ].map((o) => (
                  <div key={o.idx} className="bg-white p-2 rounded-xl border border-slate-200">
                    <label className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1 cursor-pointer">
                      <span>{o.label}</span>
                      <input
                        type="radio"
                        name="correctOpt"
                        checked={correctIdx === o.idx}
                        onChange={() => setCorrectIdx(o.idx)}
                        className="accent-emerald-600"
                      />
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={o.val}
                      onChange={(e) => o.set(e.target.value)}
                      className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  کلید تشریحی و نکته آموزشی طراح:
                </label>
                <input
                  type="text"
                  value={qSolutionHint}
                  onChange={(e) => setQSolutionHint(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>

              {/* Auto-Validator Status Box */}
              <div
                className={`p-3 rounded-xl border text-xs font-bold ${
                  validationReport.isValid
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                {validationReport.isValid ? (
                  <div className="flex items-center justify-between">
                    <span>✅ اعتبارسنجی علمی: فرمول استاندارد است و هر ۴ گزینه متمایزند.</span>
                    <button
                      onClick={handlePublishQuestion}
                      className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow"
                    >
                      🚀 ثبت سوال و تولید کد چالش
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-1">
                    {validationReport.issues.map((iss, i) => (
                      <li key={i}>⚠️ {iss}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Right/Bottom: Live Preview & Published Student Questions Bank */}
            <div className="space-y-4">
              <div className="border-2 border-slate-200 rounded-2xl p-4 bg-white space-y-2">
                <div className="text-xs font-extrabold text-indigo-900">
                  👁️ پیش‌نمایش زنده سوال در حال طراحی شما:
                </div>
                <p className="text-xs font-bold text-slate-800">{qPromptText}</p>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-2">
                  <Latex math={qPromptLatex} block />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-extrabold text-slate-900">
                  🏆 بانک چالش‌های طراحی‌شده توسط شما ({createdQuestions.length} سوال فعال):
                </div>
                {createdQuestions.map((cq) => {
                  const picked = testPlayPicked[cq.id];
                  return (
                    <div
                      key={cq.id}
                      className="border-2 border-indigo-200 rounded-2xl p-4 bg-white shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-indigo-900">
                          ✍️ طراح: {cq.authorName} | {cq.topic}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-950 font-mono font-extrabold">
                          کد چالش: {cq.challengeCode}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-800">{cq.promptText}</p>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-2">
                        <Latex math={cq.promptLatex} block />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {cq.options.map((opLatex, idx) => {
                          const isSelected = picked === idx;
                          const isRight = idx === cq.correctIndex;
                          let st = 'border-slate-200 bg-slate-50 hover:bg-slate-100';
                          if (picked !== undefined) {
                            if (isRight) st = 'border-emerald-500 bg-emerald-50 font-extrabold';
                            else if (isSelected) st = 'border-rose-500 bg-rose-50 font-extrabold';
                          }
                          return (
                            <button
                              key={idx}
                              onClick={() =>
                                setTestPlayPicked((prev) => ({ ...prev, [cq.id]: idx }))
                              }
                              className={`py-2 px-3 rounded-xl border text-xs flex items-center justify-between ${st}`}
                            >
                              <span>گزینه {idx + 1}:</span>
                              <Latex math={opLatex} />
                            </button>
                          );
                        })}
                      </div>
                      {picked !== undefined && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-xs font-bold text-emerald-950">
                          💡 راه‌حل طراح ({cq.authorName}): {cq.solutionHint}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
