import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { chapterRegistry } from '@/registry/chapterRegistry';
import { MathRenderer } from '@/components/math/MathRenderer';
import { SchoolLevel } from '@/types/curriculum';
import {
  AlertOctagon,
  Award,
  BarChart3,
  BookX,
  CheckCircle2,
  Clock,
  FileCheck2,
  Play,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';

interface MistakeBankItem {
  id: string;
  title: string;
  wrongLatex: string;
  correctLatex: string;
  diagnosis: string;
  date: string;
}

interface NormalizedExamQuestion {
  id: string;
  level: SchoolLevel;
  axisIndex: 0 | 1 | 2 | 3 | 4;
  axisLabel: string;
  questionText: string;
  questionLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trapWarning?: string;
}

const SKILL_AXES: { index: 0 | 1 | 2 | 3 | 4; label: string; shortLabel: string }[] = [
  { index: 0, label: 'توان صحیح و منفی', shortLabel: 'توان صحیح' },
  { index: 1, label: 'نماد علمی', shortLabel: 'نماد علمی' },
  { index: 2, label: 'ریشه‌گیری و قدرمطلق', shortLabel: 'قدرمطلق و ریشه' },
  { index: 3, label: 'محور و اعمال رادیکال', shortLabel: 'اعمال رادیکال' },
  { index: 4, label: 'گویا کردن مخرج', shortLabel: 'گویاسازی' },
];

const SUPPLEMENTARY_EXAM_QUESTIONS: NormalizedExamQuestion[] = [
  {
    id: 'sup-q1',
    level: 'normal',
    axisIndex: 0,
    axisLabel: 'توان صحیح و منفی',
    questionText: 'حاصل عبارت روبه‌رو کدام است؟',
    questionLatex: '(-3)^0 - 3^0 + \\left(\\frac{1}{2}\\right)^{-3}',
    options: ['8', '6', '10', '-8'],
    correctIndex: 0,
    explanation: 'عبارت اول با پرانتز برابر +1 و عبارت دوم بدون پرانتز برابر -1 است که مجموع آن‌ها ۰ می‌شود. معکوس ۱/۲ به توان ۳ نیز برابر ۸ است.',
    trapWarning: 'حواستان به تفاوت (-3)^0 = 1 و -3^0 = -1 باشد!',
  },
  {
    id: 'sup-q2',
    level: 'normal',
    axisIndex: 1,
    axisLabel: 'نماد علمی',
    questionText: 'نماد علمی عدد زیر کدام گزینه است؟',
    questionLatex: '0.00072 \\times 10^{-2}',
    options: [
      '7.2 \\times 10^{-6}',
      '7.2 \\times 10^{-4}',
      '72 \\times 10^{-7}',
      '0.72 \\times 10^{-5}',
    ],
    correctIndex: 0,
    explanation: 'عدد 0.00072 برابر است با 7.2 ضربدر 10 به توان -4 که با ضرب در 10 به توان -2 برابر با 7.2 ضربدر 10 به توان -6 می‌شود.',
    trapWarning: 'در نماد علمی، عدد پایه حتماً باید بین ۱ و ۱۰ باشد.',
  },
  {
    id: 'sup-q3',
    level: 'nemooneh',
    axisIndex: 2,
    axisLabel: 'ریشه‌گیری و قدرمطلق',
    questionText: 'حاصل عبارت رادیکالی زیر به ساده‌ترین صورت کدام است؟',
    questionLatex: '\\sqrt{(\\sqrt{3} - 2)^2} + \\sqrt[3]{(-2)^3}',
    options: ['\\sqrt{3}', '-\\sqrt{3}', '4 - \\sqrt{3}', '\\sqrt{3} - 4'],
    correctIndex: 1,
    explanation: 'چون رادیکال ۳ (حدود ۱.۷۳) کوچکتر از ۲ است، از قدرمطلق قرینه آن یعنی 2 - \\sqrt{3} بیرون می‌آید. از ریشه سوم هم -2 بیرون می‌آید؛ پس 2 با -2 ساده شده و -\\sqrt{3} می‌ماند.',
    trapWarning: 'در فرجه‌های زوج خروجی قدرمطلق است و باید مثبت باشد!',
  },
  {
    id: 'sup-q4',
    level: 'nemooneh',
    axisIndex: 3,
    axisLabel: 'محور و اعمال رادیکال',
    questionText: 'ساده‌شده عبارت رادیکالی زیر کدام است؟',
    questionLatex: '\\sqrt{50} - \\sqrt{18} + \\sqrt{8}',
    options: ['4\\sqrt{2}', '6\\sqrt{2}', '\\sqrt{40}', '2\\sqrt{2}'],
    correctIndex: 0,
    explanation: 'با تجزیه به مربع کامل داریم: 5\\sqrt{2} - 3\\sqrt{2} + 2\\sqrt{2} = (5 - 3 + 2)\\sqrt{2} = 4\\sqrt{2}.',
    trapWarning: 'هرگز اعداد زیر رادیکال را مستقیم با هم جمع یا تفریق نکنید!',
  },
  {
    id: 'sup-q5',
    level: 'sampad',
    axisIndex: 4,
    axisLabel: 'گویا کردن مخرج',
    questionText: 'پس از گویا کردن مخرج کسر زیر، حاصل کدام است؟',
    questionLatex: '\\frac{6}{\\sqrt{5} - \\sqrt{2}}',
    options: [
      '2(\\sqrt{5} + \\sqrt{2})',
      '3(\\sqrt{5} + \\sqrt{2})',
      '2(\\sqrt{5} - \\sqrt{2})',
      '\\sqrt{5} + \\sqrt{2}',
    ],
    correctIndex: 0,
    explanation: 'صورت و مخرج را در مزدوج مخرج یعنی (\\sqrt{5}+\\sqrt{2}) ضرب می‌کنیم. مخرج برابر 5 - 2 = 3 می‌شود که با ۶ صورت ساده شده و ضریب ۲ می‌ماند.',
    trapWarning: 'عامل گویاکننده مخرج دوجمله‌ای، مزدوج آن است.',
  },
];

const MISTAKE_STORAGE_KEY = 'ir-math9-mistake-bank';
const RADAR_STORAGE_KEY = 'ir-math9-radar-scores-v1';

export const ExamRadarHub: React.FC = () => {
  const { activeChapterId, schoolLevel, addXp } = useAppStore();
  const chapter = chapterRegistry.getActiveOrFirstChapter(activeChapterId);

  const [activeSubTab, setActiveSubTab] = useState<'exam' | 'mistakes' | 'radar'>('exam');
  const [filterLevel, setFilterLevel] = useState<SchoolLevel | 'all'>('all');

  // Exam State
  const [isExamRunning, setIsExamRunning] = useState<boolean>(false);
  const [isExamSubmitted, setIsExamSubmitted] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(300);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});

  // Mistake Bank & Radar Scores State
  const [mistakes, setMistakes] = useState<interface MistakeBankItem[]>([]);
  const [radarScores, setRadarScores] = useState<number[]>([72, 68, 65, 75, 60]);

  useEffect(() => {
    try {
      const rawMistakes = localStorage.getItem(MISTAKE_STORAGE_KEY);
      if (rawMistakes) {
        setMistakes(JSON.parse(rawMistakes));
      }
      const rawRadar = localStorage.getItem(RADAR_STORAGE_KEY);
      if (rawRadar) {
        setRadarScores(JSON.parse(rawRadar));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Normalize Chapter 4 examBank + supplementary questions
  const allNormalizedQuestions: NormalizedExamQuestion[] = React.useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rawBank = (chapter?.examBank || []) as any[];
    const mappedFromChapter: NormalizedExamQuestion[] = rawBank.map((q, idx) => {
      const axisIdx = (idx % 5) as 0 | 1 | 2 | 3 | 4;
      return {
        id: q.id || `ch4-q-${idx}`,
        level: (q.level as SchoolLevel) || schoolLevel,
        axisIndex: axisIdx,
        axisLabel: SKILL_AXES[axisIdx].label,
        questionText: q.questionText || q.prompt || 'حاصل عبارت زیر را به دست آورید:',
        questionLatex: q.questionLatex || q.formulaLatex,
        options: Array.isArray(q.options) ? q.options : ['1', '2', '3', '4'],
        correctIndex:
          typeof q.correctOptionIndex === 'number'
            ? q.correctOptionIndex
            : typeof q.correctIndex === 'number'
            ? q.correctIndex
            : 0,
        explanation: q.explanation || q.solutionText || 'با استفاده از قوانین توان و ریشه ساده می‌شود.',
        trapWarning: q.trapWarning || q.examTrap,
      };
    });

    const combined = [...mappedFromChapter, ...SUPPLEMENTARY_EXAM_QUESTIONS];
    return filterLevel === 'all'
      ? combined
      : combined.filter((item) => item.level === filterLevel);
  }, [chapter, filterLevel, schoolLevel]);

  // Countdown Timer Effect
  useEffect(() => {
    if (!isExamRunning || isExamSubmitted) return;
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsExamRunning(false);
          setIsExamSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isExamRunning, isExamSubmitted]);

  const handleStartExam = () => {
    setUserAnswers({});
    setIsExamSubmitted(false);
    setRemainingSeconds(allNormalizedQuestions.length * 60);
    setIsExamRunning(true);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (isExamSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmitExam = () => {
    setIsExamRunning(false);
    setIsExamSubmitted(true);

    let correctCount = 0;
    const newMistakes: interface MistakeBankItem[] = [];
    const nextRadar = [...radarScores];

    for (const q of allNormalizedQuestions) {
      const chosen = userAnswers[q.id];
      const isRight = chosen === q.correctIndex;
      if (isRight) {
        correctCount++;
        nextRadar[q.axisIndex] = Math.min(100, nextRadar[q.axisIndex] + 8);
      } else {
        nextRadar[q.axisIndex] = Math.max(25, nextRadar[q.axisIndex] - 5);
        newMistakes.push({
          id: `exam-err-${q.id}-${Date.now()}`,
          title: `سوال آزمون (${q.axisLabel})`,
          wrongLatex:
            chosen !== undefined
              ? `${q.questionLatex || ''} \\Rightarrow \\text{پاسخ شما: } ${q.options[chosen]}`
              : `${q.questionLatex || ''} \\Rightarrow \\text{بی‌پاسخ}`,
          correctLatex: q.options[q.correctIndex],
          diagnosis: q.explanation,
          date: new Date().toLocaleDateString('fa-IR'),
        });
      }
    }

    addXp(correctCount * 15 + 10);
    setRadarScores(nextRadar);
    try {
      localStorage.setItem(RADAR_STORAGE_KEY, JSON.stringify(nextRadar));
    } catch {
      // Ignore
    }

    if (newMistakes.length > 0) {
      const merged = [...newMistakes, ...mistakes].slice(0, 25);
      setMistakes(merged);
      try {
        localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore
      }
    }
  };

  const handleRemoveMistake = (id: string) => {
    const next = mistakes.filter((m) => m.id !== id);
    setMistakes(next);
    try {
      localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Compute SVG Radar Polygon Coordinates (5 Axes Pentagon)
  const buildRadarPolygon = (values: number[], maxRadius: number, cx: number, cy: number) => {
    return values
      .map((val, i) => {
        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        const r = (val / 100) * maxRadius;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const correctTotal = allNormalizedQuestions.filter(
    (q) => userAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & Sub-tabs */}
      <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-1">
            <FileCheck2 className="w-3.5 h-3.5" />
            سنجش هوشمند و تحلیل چندبعدی فصل ۴
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            آزمون‌ساز زمان‌دار، بانک اشتباهات من و کارنامه راداری ۵ محوری
          </h3>
        </div>

        <div className="flex flex-wrap bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-bold gap-1">
          <button
            onClick={() => setActiveSubTab('exam')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeSubTab === 'exam'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            ⏱️ آزمون‌ساز زمان‌دار
          </button>
          <button
            onClick={() => setActiveSubTab('mistakes')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeSubTab === 'mistakes'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📕 بانک اشتباهات من ({mistakes.length})
          </button>
          <button
            onClick={() => setActiveSubTab('radar')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeSubTab === 'radar'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📊 کارنامه راداری (Radar Chart)
          </button>
        </div>
      </div>

      {/* Sub-tab 1: Timed Exam Builder */}
      {activeSubTab === 'exam' && (
        <div className="space-y-5">
          {/* Control Bar */}
          <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
                فیلتر سطح سوالات آزمون:
              </span>
              {[
                { id: 'all', label: 'همه سطوح (جامع)' },
                { id: 'normal', label: 'مدارس عادی' },
                { id: 'nemooneh', label: 'نمونه دولتی' },
                { id: 'sampad', label: 'تیزهوشان (سمپاد)' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => {
                    setFilterLevel(lvl.id as SchoolLevel | 'all');
                    setIsExamRunning(false);
                    setIsExamSubmitted(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    filterLevel === lvl.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {isExamRunning && (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono text-sm font-black">
                  <Clock className="w-4 h-4 animate-pulse" />
                  {formatTimer(remainingSeconds)}
                </div>
              )}

              {!isExamRunning ? (
                <button
                  onClick={handleStartExam}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-sm"
                >
                  <Play className="w-4 h-4" />
                  {isExamSubmitted ? 'شروع آزمون جدید' : 'شروع آزمون زمان‌دار'}
                </button>
              ) : (
                <button
                  onClick={handleSubmitExam}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-black bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  ثبت نهایی و دریافت کارنامه
                </button>
              )}
            </div>
          </div>

          {/* Result Banner if Submitted */}
          {isExamSubmitted && (
            <div className="rounded-3xl border-2 border-emerald-500/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <h4 className="text-base sm:text-lg font-black text-emerald-900 dark:text-emerald-200">
                    نتیجه آزمون شما: {correctTotal} پاسخ صحیح از {allNormalizedQuestions.length} سوال (
                    {Math.round((correctTotal / Math.max(1, allNormalizedQuestions.length)) * 100)}%)
                  </h4>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300">
                    سوالاتی که اشتباه یا بی‌پاسخ بودند به طور خودکار به «بانک اشتباهات من» اضافه شدند و نمودار راداری شما بروزرسانی شد!
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveSubTab('radar')}
                className="px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-500 transition"
              >
                مشاهده کارنامه راداری ۵ محوری
              </button>
            </div>
          )}

          {/* Questions List */}
          <div className="space-y-4">
            {allNormalizedQuestions.map((q, qIdx) => {
              const selectedOpt = userAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      سوال {qIdx + 1} — محور مهارت: {q.axisLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      سطح:{' '}
                      {q.level === 'normal'
                        ? 'مدارس عادی'
                        : q.level === 'nemooneh'
                        ? 'نمونه دولتی'
                        : 'تیزهوشان (سمپاد)'}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    {q.questionText}
                  </p>

                  {q.questionLatex && (
                    <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-3.5 border border-slate-200/80 dark:border-slate-800 text-center overflow-x-auto">
                      <MathRenderer latex={q.questionLatex} block />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((optLatex, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      const isRightOption = q.correctIndex === optIdx;

                      let btnStyle =
                        'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-indigo-500';
                      if (isExamSubmitted) {
                        if (isRightOption) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                        } else if (isChosen && !isRightOption) {
                          btnStyle =
                            'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isChosen) {
                        btnStyle = 'border-indigo-600 bg-indigo-600/10 ring-2 ring-indigo-600/30';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => {
                            if (!isExamRunning && !isExamSubmitted) {
                              setIsExamRunning(true);
                            }
                            handleSelectOption(q.id, optIdx);
                          }}
                          className={`flex items-center justify-between p-3 rounded-2xl border text-right transition ${btnStyle}`}
                        >
                          <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 ml-2">
                            گزینه {optIdx + 1}:
                          </span>
                          <div className="flex-1 text-center overflow-x-auto">
                            <MathRenderer latex={optLatex} />
                          </div>
                          {isExamSubmitted && isRightOption && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mr-2" />
                          )}
                          {isExamSubmitted && isChosen && !isRightOption && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mr-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isExamSubmitted && (
                    <div className="rounded-2xl bg-indigo-500/5 border border-indigo-500/20 p-3.5 text-xs space-y-1.5">
                      <div className="font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" />
                        پاسخ تشریحی:
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {q.explanation}
                      </p>
                      {q.trapWarning && (
                        <div className="text-rose-600 dark:text-rose-400 font-bold pt-1">
                          ⚠️ {q.trapWarning}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab 2: My Mistake Bank */}
      {activeSubTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="surface-card rounded-3xl border border-rose-500/30 bg-rose-500/5 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400" />
              <div>
                <h4 className="text-sm sm:text-base font-black text-rose-900 dark:text-rose-200">
                  بانک اشتباهات شخصی شما (تجمیع‌شده از آزمون‌ها و اسکنر دست‌خط فاز ۴)
                </h4>
                <p className="text-xs text-rose-700 dark:text-rose-300">
                  هر سوالی که در آزمون اشتباه بزنید یا در عیب‌یاب دست‌خط ذخیره کنید، اینجا نگه‌داری می‌شود تا شب امتحان مرور کنید.
                </p>
              </div>
            </div>

            {mistakes.length > 0 && (
              <button
                onClick={() => {
                  setMistakes([]);
                  localStorage.removeItem(MISTAKE_STORAGE_KEY);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white"
              >
                <Trash2 className="w-3.5 h-3.5" />
                پاکسازی کل لیست
              </button>
            )}
          </div>

          {mistakes.length === 0 ? (
            <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
              <BookX className="w-10 h-10 text-emerald-500 mx-auto" />
              <div className="text-base font-black">
                بانک اشتباهات شما خالی است!
              </div>
              <p className="text-xs text-slate-500">
                یک آزمون زمان‌دار بدهید یا در تب «عیب‌یاب دست‌خط» یک نمونه خطا را ذخیره کنید تا در این بخش لیست شود.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mistakes.map((item) => (
                <div
                  key={item.id}
                  className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertOctagon className="w-4 h-4" />
                      {item.title}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">{item.date}</span>
                      <button
                        onClick={() => handleRemoveMistake(item.id)}
                        className="text-xs text-emerald-600 font-bold hover:underline"
                      >
                        یاد گرفتم (حذف)
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-2.5 text-center overflow-x-auto">
                    <div className="text-[10px] font-bold text-rose-700 dark:text-rose-300 mb-1">
                      ❌ پاسخ اشتباه ثبت‌شده:
                    </div>
                    <MathRenderer latex={item.wrongLatex} />
                  </div>

                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-2.5 text-center overflow-x-auto">
                    <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                      ✅ پاسخ صحیح استاندارد:
                    </div>
                    <MathRenderer latex={item.correctLatex} />
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>علت و راه‌حل: </strong>
                    {item.diagnosis}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub-tab 3: 5-Axis SVG Radar Chart Report Card */}
      {activeSubTab === 'radar' && (
        <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            {/* Radar SVG */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col items-center">
              <div className="text-xs font-black text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4" />
                نمودار راداری تسلط ۵ گانه فصل ۴ (توان و ریشه)
              </div>

              <svg viewBox="0 0 340 300" className="w-full max-w-[340px] h-auto select-none">
                {/* Concentric pentagon rings */}
                {[25, 50, 75, 100].map((lvl) => (
                  <polygon
                    key={lvl}
                    points={buildRadarPolygon([lvl, lvl, lvl, lvl, lvl], 105, 170, 155)}
                    fill="none"
                    stroke="currentColor"
                    className="text-slate-300 dark:text-slate-700"
                    strokeWidth="1"
                    strokeDasharray={lvl === 100 ? undefined : '3 3'}
                  />
                ))}

                {/* 5 Axis Spokes & Labels */}
                {SKILL_AXES.map((axis, i) => {
                  const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                  const xEnd = 170 + 105 * Math.cos(angle);
                  const yEnd = 155 + 105 * Math.sin(angle);
                  const xLabel = 170 + 132 * Math.cos(angle);
                  const yLabel = 155 + 124 * Math.sin(angle);

                  return (
                    <g key={axis.index}>
                      <line
                        x1={170}
                        y1={155}
                        x2={xEnd}
                        y2={yEnd}
                        stroke="currentColor"
                        className="text-slate-300 dark:text-slate-700"
                        strokeWidth="1"
                      />
                      <text
                        x={xLabel}
                        y={yLabel}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[11px] font-extrabold"
                      >
                        {axis.shortLabel} ({radarScores[i]}%)
                      </text>
                    </g>
                  );
                })}

                {/* Student Mastery Polygon */}
                <polygon
                  points={buildRadarPolygon(radarScores, 105, 170, 155)}
                  fill="rgba(79, 70, 229, 0.28)"
                  stroke="#4f46e5"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            {/* Skill Breakdown Bars & AI Recommendation */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-black">تحلیل دقیق تسلط در ۵ مبحث فصل ۴:</h4>
                <button
                  onClick={() => {
                    const reset = [75, 75, 75, 75, 75];
                    setRadarScores(reset);
                    localStorage.setItem(RADAR_STORAGE_KEY, JSON.stringify(reset));
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-indigo-600"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  تعادل مجدد
                </button>
              </div>

              <div className="space-y-3">
                {SKILL_AXES.map((axis, idx) => {
                  const val = radarScores[idx];
                  return (
                    <div key={axis.index} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{axis.label}</span>
                        <span className="text-indigo-600 dark:text-indigo-400">{val}%</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-indigo-600 to-emerald-500 transition-all duration-500"
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-indigo-500/10 border border-indigo-500/25 p-3.5 text-xs space-y-1">
                <div className="font-black text-indigo-700 dark:text-indigo-300">
                  🎯 پیشنهاد هوشمند برنامه مطالعاتی:
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  با شرکت در آزمون‌های زمان‌دار بالا، درصد هر یک از این ۵ محور بر اساس پاسخ‌های شما به صورت زنده تغییر می‌کند. محورهایی که زیر ۷۰٪ هستند را در جعبه لایتنر مرور کنید!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
