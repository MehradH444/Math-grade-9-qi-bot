import { AdvancedPhasesContainer } from "./components/expansion/AdvancedPhasesContainer";
import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { ZenPomodoroBar } from '@/components/ui/ZenPomodoroBar';
import { MathRenderer, StepByStepMathResolver } from '@/components/math/MathRenderer';
import { FloatingMathKeyboard } from '@/components/tools/FloatingMathKeyboard';
import { RadicalSimulator } from '@/components/tools/RadicalSimulator';
import { MathScratchpad } from '@/components/tools/MathScratchpad';
import { SocraticAiTutor } from '@/components/ai/SocraticAiTutor';
import { PhotoMathInspector } from '@/components/ai/PhotoMathInspector';
import { LeitnerMindMapHub } from '@/components/assessment/LeitnerMindMapHub';
import { ExamRadarHub } from '@/components/assessment/ExamRadarHub';
import { GamificationArena } from '@/components/assessment/GamificationArena';
import { chapterRegistry } from '@/registry/chapterRegistry';
import '@/data/chapters';
import { ExplanationTone } from '@/types/curriculum';
import {
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileQuestion,
  Keyboard,
  Layers,
  Lightbulb,
  PenTool,
  Radio,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';

export const App: React.FC = () => {
  const {
    theme,
    activeChapterId,
    schoolLevel,
    explanationTone,
    setExplanationTone,
    toggleMathKeyboard,
  } = useAppStore();

  const chapter = chapterRegistry.getActiveOrFirstChapter(activeChapterId);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<
    'assessment' | 'aiTutor' | 'lab' | 'lessons' | 'exercises' | 'prerequisites'
  >('assessment');
  const [activeAssessmentTool, setActiveAssessmentTool] = useState<
    'examRadar' | 'leitnerMindMap' | 'gamification'
  >('examRadar');
  const [activeLabTool, setActiveLabTool] = useState<
    'simulator' | 'scratchpad' | 'calculator'
  >('simulator');
  const [activeAiTool, setActiveAiTool] = useState<'socratic' | 'inspector'>('socratic');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-neon');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'neon') {
      root.classList.add('dark', 'theme-neon');
    }
  }, [theme]);

  if (!chapter) {
    return <div className="p-8 text-center">در حال بارگذاری رجیستری فصول...</div>;
  }

  const currentLesson = chapter.lessons[selectedLessonIndex] || chapter.lessons[0];
  const currentToneData = currentLesson.tones[explanationTone];
  const currentLevelData = currentLesson.levels[schoolLevel];

  const tones: { id: ExplanationTone; label: string }[] = [
    { id: 'simple', label: '⚽ ساده و فوتبالی' },
    { id: 'standard', label: '📘 استاندارد امتحانی' },
    { id: 'advanced', label: '🧠 مفهومی و پیشرفته' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors pb-16">
      <ZenPomodoroBar />

      <main className="max-w-6xl mx-auto px-4 pt-5 space-y-6">
        <AdvancedPhasesContainer />
        <section className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  تمامی فازهای ۱ تا ۵ فعال شدند: نسخه کامل ریاضی‌یار هوشمند نهم
                </span>
                <button
                  onClick={toggleMathKeyboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  کیبورد ریاضی شناور
                </button>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {chapter.title} — {chapter.subtitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {chapter.description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full lg:w-auto">
              <div className="bg-slate-100 dark:bg-slate-800/90 px-3 py-2 rounded-2xl text-center">
                <div className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                  {chapter.lessons.length} درس
                </div>
                <div className="text-[11px] text-slate-500">در ۳ سطح و ۳ لحن</div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/90 px-3 py-2 rounded-2xl text-center">
                <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                  ۵ خانه لایتنر
                </div>
                <div className="text-[11px] text-slate-500">+ نقشه ذهنی قابل چاپ</div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/90 px-3 py-2 rounded-2xl text-center">
                <div className="text-lg font-black text-amber-600 dark:text-amber-400">
                  آزمون + رادار
                </div>
                <div className="text-[11px] text-slate-500">بانک اشتباهات من</div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800/90 px-3 py-2 rounded-2xl text-center">
                <div className="text-lg font-black text-purple-600 dark:text-purple-400">
                  دوئل ۶۰ ثانیه
                </div>
                <div className="text-[11px] text-slate-500">+ درخت مهارت فصل ۴</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('assessment')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'assessment'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Trophy className="w-4 h-4" />
              🏆 آزمون، لایتنر، رادار و دوئل (فاز ۵)
            </button>
            <button
              onClick={() => setActiveTab('aiTutor')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'aiTutor'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bot className="w-4 h-4" />
              🤖 معلم سقراطی و عیب‌یاب دست‌خط (فاز ۴)
            </button>
            <button
              onClick={() => setActiveTab('lab')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'lab'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Compass className="w-4 h-4" />
              🧪 آزمایشگاه رادیکال و تخته لمسی (فاز ۳)
            </button>
            <button
              onClick={() => setActiveTab('lessons')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'lessons'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              درس‌نامه (۳ لحن و ۳ سطح)
            </button>
            <button
              onClick={() => setActiveTab('exercises')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'exercises'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <FileQuestion className="w-4 h-4" />
              حل تمرین‌های کتاب ({chapter.textbookExercises.length})
            </button>
            <button
              onClick={() => setActiveTab('prerequisites')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'prerequisites'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              پیش‌نیازهای هفتم/هشتم و پادکست
            </button>
          </div>
        </section>

        {activeTab === 'assessment' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveAssessmentTool('examRadar')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeAssessmentTool === 'examRadar'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <FileCheck2 className="w-4 h-4" />
                ۱. آزمون‌ساز زمان‌دار، بانک اشتباهات من و کارنامه راداری
              </button>
              <button
                onClick={() => setActiveAssessmentTool('leitnerMindMap')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeAssessmentTool === 'leitnerMindMap'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Layers className="w-4 h-4" />
                ۲. جعبه لایتنر ۵ خانه‌ای هوشمند و نقشه ذهنی قابل چاپ
              </button>
              <button
                onClick={() => setActiveAssessmentTool('gamification')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeAssessmentTool === 'gamification'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Swords className="w-4 h-4" />
                ۳. درخت مهارت فصل ۴ (Skill Tree) و دوئل ریاضی ۶۰ ثانیه‌ای
              </button>
            </div>

            {activeAssessmentTool === 'examRadar' && <ExamRadarHub />}
            {activeAssessmentTool === 'leitnerMindMap' && <LeitnerMindMapHub />}
            {activeAssessmentTool === 'gamification' && <GamificationArena />}
          </div>
        )}

        {activeTab === 'aiTutor' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveAiTool('socratic')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeAiTool === 'socratic'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Bot className="w-4 h-4" />
                ۱. معلم خصوصی هوشمند (سقراطی، صوتی STT/TTS و آواتار سخنگو)
              </button>
              <button
                onClick={() => setActiveAiTool('inspector')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeAiTool === 'inspector'
                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Camera className="w-4 h-4" />
                ۲. عیب‌یاب دست‌خط با دوربین (Photo Math Inspector) + پادکست صوتی
              </button>
            </div>

            {activeAiTool === 'socratic' ? <SocraticAiTutor /> : <PhotoMathInspector />}
          </div>
        )}

        {activeTab === 'lab' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveLabTool('simulator')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeLabTool === 'simulator'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Compass className="w-4 h-4" />
                ۱. شبیه‌ساز محور رادیکال‌ها و حلزون فیثاغورث
              </button>
              <button
                onClick={() => setActiveLabTool('scratchpad')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeLabTool === 'scratchpad'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <PenTool className="w-4 h-4" />
                ۲. تخته چرک‌نویس هوشمند لمسی + سنجاق سوال
              </button>
              <button
                onClick={() => setActiveLabTool('calculator')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                  activeLabTool === 'calculator'
                    ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                    : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Keyboard className="w-4 h-4" />
                ۳. کیبورد فرمول‌ساز و محاسبه‌گر هوشمند فصل ۴
              </button>
            </div>

            {activeLabTool === 'simulator' && <RadicalSimulator />}
            {activeLabTool === 'scratchpad' && <MathScratchpad />}
            {activeLabTool === 'calculator' && <FloatingMathKeyboard inlineMode />}
          </div>
        )}

        {activeTab === 'lessons' && (
          <div className="space-y-5">
            <div className="flex overflow-x-auto gap-2 pb-1">
              {chapter.lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLessonIndex(idx)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition ${
                    selectedLessonIndex === idx
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'surface-card bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {lesson.title}
                </button>
              ))}
            </div>

            <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                  {currentLesson.title}
                </h3>

                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
                  {tones.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setExplanationTone(t.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        explanationTone === t.id
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-indigo-500/5 border border-indigo-500/20 p-4 space-y-3">
                <div className="font-bold text-sm sm:text-base text-indigo-700 dark:text-indigo-300">
                  {currentToneData.title}
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentToneData.narrative}
                </p>
                <div className="text-xs sm:text-sm bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-indigo-500/20 text-slate-700 dark:text-slate-300">
                  <strong className="text-indigo-600 dark:text-indigo-400">مثال و شهود: </strong>
                  {currentToneData.analogy}
                </div>
                <ul className="space-y-1.5 pt-1">
                  {currentToneData.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentLesson.coreFormulas.map((formula) => (
                  <div
                    key={formula.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-slate-800/40"
                  >
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                      {formula.name}
                    </div>
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-2.5 border border-slate-200/70 dark:border-slate-800 text-center">
                      <MathRenderer latex={formula.coloredBreakdownLatex || formula.latex} block />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                      {formula.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border-2 border-purple-500/30 bg-purple-500/5 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-extrabold text-purple-700 dark:text-purple-300">
                    🎯 {currentLevelData.badgeText}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    (قابل تغییر از نوار بالای صفحه)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {currentLevelData.summary}
                </p>
                {currentLevelData.extraFormulas.map((ef, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-purple-500/20"
                  >
                    <div className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">
                      {ef.title}
                    </div>
                    <MathRenderer latex={ef.latex} block />
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {ef.note}
                    </div>
                  </div>
                ))}
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-3 py-2 rounded-xl">
                  💡 نکته امتحانی: {currentLevelData.examTip}
                </div>
              </div>

              {currentLesson.interactiveExamples.map((ex) => (
                <div key={ex.id} className="pt-2">
                  <h4 className="font-bold text-sm sm:text-base mb-2">
                    ✍️ مثال گام‌به‌گام: {ex.title}
                  </h4>
                  <div className="bg-slate-100 dark:bg-slate-800/80 rounded-2xl p-3 mb-3 text-center">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{ex.problemText}</p>
                    <MathRenderer latex={ex.problemLatex} block />
                  </div>
                  <StepByStepMathResolver steps={ex.steps} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'exercises' && (
          <div className="space-y-4">
            {chapter.textbookExercises.map((ex) => (
              <div
                key={ex.id}
                className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                    {ex.sourceLabel} — صفحه {ex.pageNumber} ({ex.questionNumber})
                  </span>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    سطح: {ex.level === 'normal' ? 'مدارس عادی' : ex.level === 'nemooneh' ? 'نمونه دولتی' : 'تیزهوشان (سمپاد)'}
                  </span>
                </div>
                <p className="text-sm font-medium mb-2">{ex.questionText}</p>
                <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-3 text-center mb-3">
                  <MathRenderer latex={ex.questionLatex} block />
                </div>
                <div className="text-xs bg-amber-500/10 text-amber-800 dark:text-amber-300 px-3 py-2 rounded-xl mb-3">
                  💡 راهنمایی: {ex.hint}
                </div>
                <StepByStepMathResolver steps={ex.steps} />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'prerequisites' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {chapter.prerequisites.map((pre) => (
                <div
                  key={pre.id}
                  className="surface-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2"
                >
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    پیش‌نیاز پایه {pre.grade === 7 ? 'هفتم' : 'هشتم'} ({pre.durationMinutes} دقیقه)
                  </span>
                  <h4 className="font-bold text-sm">{pre.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{pre.description}</p>
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-2 text-center">
                    <MathRenderer latex={pre.coreFormulaLatex} block />
                  </div>
                </div>
              ))}
            </div>

            <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <Radio className="w-5 h-5" />
                <h3 className="font-extrabold text-base">{chapter.podcast.title}</h3>
              </div>
              <div className="space-y-2.5">
                {chapter.podcast.segments.map((seg) => (
                  <div
                    key={seg.id}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-200/60 dark:border-slate-800"
                  >
                    <div className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 mb-1">
                      🎙️ {seg.speaker}:
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{seg.text}</p>
                    {seg.formulaLatex && (
                      <div className="mt-2 bg-white dark:bg-slate-900 rounded-xl p-2 text-center">
                        <MathRenderer latex={seg.formulaLatex} block />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Global Floating Math Keyboard Drawer */}
      <FloatingMathKeyboard />
    </div>
  );
};

export default App;
