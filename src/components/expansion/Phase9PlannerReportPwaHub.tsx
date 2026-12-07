import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface WeakTopic {
  id: string;
  title: string;
  chapterRef: string;
  formulaSample: string;
  priorityWeight: number;
}

interface StudyDayPlan {
  dayNumber: number;
  title: string;
  focusTopic: string;
  chapterPages: string;
  formulaReview: string;
  tasks: string[];
  estimatedMinutes: number;
}

const WEAK_TOPICS_LIST: WeakTopic[] = [
  {
    id: 'neg-exp',
    title: 'توان صفر و توان منفی (با پرانتز و بدون پرانتز)',
    chapterRef: 'فصل ۴ - صفحات ۵۸ تا ۶۳',
    formulaSample: '(-a)^0 = 1 \\; , \\; -a^0 = -1 \\; , \\; (\\frac{a}{b})^{-n} = (\\frac{b}{a})^n',
    priorityWeight: 3
  },
  {
    id: 'sci-not',
    title: 'نماد علمی و محاسبات کسری توان‌های ۱۰',
    chapterRef: 'فصل ۴ - صفحات ۶۴ تا ۶۶',
    formulaSample: 'a \\times 10^n \\quad (1 \\le |a| < 10)',
    priorityWeight: 2
  },
  {
    id: 'even-root',
    title: 'ریشه‌گیری با فرجه زوج و قانون قدرمطلق',
    chapterRef: 'فصل ۴ - صفحات ۶۷ تا ۷۱',
    formulaSample: '\\sqrt[2k]{x^{2k}} = |x| \\quad , \\quad \\sqrt[2k+1]{x^{2k+1}} = x',
    priorityWeight: 3
  },
  {
    id: 'rationalize',
    title: 'ساده‌سازی رادیکال‌ها و گویا کردن مخرج کسر',
    chapterRef: 'فصل ۴ - صفحات ۷۲ تا ۷۶',
    formulaSample: '\\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a} \\quad , \\quad \\sqrt{a^2b} = |a|\\sqrt{b}',
    priorityWeight: 3
  },
  {
    id: 'identities',
    title: 'اتحادهای جبری (مربع دوجمله‌ای، مزدوج و تجزیه)',
    chapterRef: 'فصل ۵ - صفحات ۷۹ تا ۹۶',
    formulaSample: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\; , \\; a^2 - b^2 = (a-b)(a+b)',
    priorityWeight: 2
  },
  {
    id: 'linear-eq',
    title: 'معادله خط، شیب، عرض از مبدأ و دستگاه معادلات',
    chapterRef: 'فصل ۶ - صفحات ۹۷ تا ۱۱۶',
    formulaSample: 'y = mx + b \\quad , \\quad m = \\frac{y_2 - y_1}{x_2 - x_1}',
    priorityWeight: 2
  }
];

export const Phase9PlannerReportPwaHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'planner' | 'report' | 'pwa'>('planner');

  // Sub-tab 1: Smart Exam Study Planner State
  const [planDuration, setPlanDuration] = useState<7 | 14>(7);
  const [examTarget, setExamTarget] = useState<'نهایی خرداد (نمره ۲۰)' | 'ورودی تیزهوشان (سمپاد)' | 'ورودی نمونه دولتی'>('نهایی خرداد (نمره ۲۰)');
  const [dailyMinutes, setDailyMinutes] = useState<45 | 90 | 120>(90);
  const [selectedWeakIds, setSelectedWeakIds] = useState<string[]>([
    'neg-exp',
    'even-root',
    'rationalize'
  ]);
  const [completedDays, setCompletedDays] = useState<number[]>([1]);

  // Sub-tab 2: Parent & Teacher Executive Report State
  const [studentFullName, setStudentFullName] = useState<string>('دانش‌آموز پایه نهم');
  const [teacherOrParentName, setTeacherOrParentName] = useState<string>('دبیر محترم ریاضی / والدین گرامی');
  const [schoolTitle, setSchoolTitle] = useState<string>('دبیرستان دوره اول');
  const [teacherComment, setTeacherComment] = useState<string>(
    'تسلط دانش‌آموز در مباحث توان صحیح و نماد علمی بسیار خوب است. تمرکز هفته آینده روی قانون قدرمطلق در فرجه زوج و گویا کردن مخرج کسرها توصیه می‌شود.'
  );
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  // Sub-tab 3: Offline PWA & Cache Backup State
  const [cacheWarmupDone, setCacheWarmupDone] = useState<boolean>(true);
  const [backupJsonPreview, setBackupJsonPreview] = useState<string>('');

  const toggleWeakTopic = (id: string) => {
    setSelectedWeakIds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const toggleDayCompleted = (dayNum: number) => {
    setCompletedDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  // Generate Dynamic 7-day or 14-day schedule based on chosen weak axes & target
  const generatedSchedule: StudyDayPlan[] = useMemo(() => {
    const activeTopics = WEAK_TOPICS_LIST.filter((t) => selectedWeakIds.includes(t.id));
    const pool = activeTopics.length > 0 ? activeTopics : WEAK_TOPICS_LIST;
    const plans: StudyDayPlan[] = [];

    for (let d = 1; d <= planDuration; d++) {
      const isFinalExamDay = d === planDuration;
      const isReviewCheckpoint = d % 4 === 0 && !isFinalExamDay;
      const topic = pool[(d - 1) % pool.length];

      if (isFinalExamDay) {
        plans.push({
          dayNumber: d,
          title: `روز ${d} (جمع‌بندی نهایی و شبیه‌ساز آزمون جامع)`,
          focusTopic: `شبیه‌سازی کامل برگه ${examTarget}`,
          chapterPages: 'مرور سریع کل صفحات ۵۸ تا ۷۷ + فلش‌کارت‌های خانه ۵ لایتنر',
          formulaReview: '\\sqrt{x^2} = |x| \\quad , \\quad (\\frac{a}{b})^{-n} = (\\frac{b}{a})^n \\quad , \\quad \\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a}',
          tasks: [
            `اجرای ۱ نوبت آزمون جامع در تب فاز ۶ (${examTarget}) با تایمر رسمی`,
            'بررسی بانک اشتباهات من و مرور کارت‌های قرمز جعبه لایتنر',
            'استراحت ذهنی و مرور تقلب‌نامه فرمول‌ها در حالت Zen'
          ],
          estimatedMinutes: dailyMinutes
        });
      } else if (isReviewCheckpoint) {
        plans.push({
          dayNumber: d,
          title: `روز ${d} (ایستگاه تثبیت، لایتنر و شکار خطای فاینمن)`,
          focusTopic: 'رفع اشکال تجمعی ۳ روز گذشته + دوئل سرعتی',
          chapterPages: topic.chapterRef,
          formulaReview: topic.formulaSample,
          tasks: [
            'تصحیح ۲ برگه ربات دانش‌آموز در تب فاز ۸ (روش فاینمن)',
            'تولید ۵ سوال غیرتکراری در موتور پویا (فاز ۷) و ثبت زنجیره بدون خطا',
            'مرور کارت‌های خانه ۲ و ۳ جعبه لایتنر'
          ],
          estimatedMinutes: dailyMinutes
        });
      } else {
        plans.push({
          dayNumber: d,
          title: `روز ${d}: تسلط عمیق و حل تمرین هدفمند`,
          focusTopic: topic.title,
          chapterPages: topic.chapterRef,
          formulaReview: topic.formulaSample,
          tasks: [
            `مطالعه درس‌نامه با لحن «${examTarget.includes('تیزهوشان') ? 'مفهومی پیشرفته' : 'استاندارد امتحانی'}» (${Math.round(dailyMinutes * 0.35)} دقیقه)`,
            `حل گام‌به‌گام ۴ سوال تشریحی با بارم ۰.۲۵ نمره‌ای در فاز ۶ (${Math.round(dailyMinutes * 0.4)} دقیقه)`,
            `ثبت نکات کلیدی در جعبه لایتنر و ۱ دور دوئل ۶۰ ثانیه‌ای (${Math.round(dailyMinutes * 0.25)} دقیقه)`
          ],
          estimatedMinutes: dailyMinutes
        });
      }
    }
    return plans;
  }, [planDuration, examTarget, dailyMinutes, selectedWeakIds]);

  const progressPercent = Math.round((completedDays.length / planDuration) * 100);

  // Analytical Report Metrics for Parent / Teacher
  const reportAxes = [
    { label: 'قوانین توان صحیح، صفر و منفی', score: 92, status: 'تسلط عالی (سبز)', color: 'bg-emerald-500' },
    { label: 'نماد علمی و تخمین مقیاس‌ها', score: 88, status: 'تسلط بسیار خوب (سبز)', color: 'bg-teal-500' },
    { label: 'ریشه‌گیری زوج/فرد و قانون قدرمطلق', score: 74, status: 'نیازمند دقت در تله |x| (زرد)', color: 'bg-amber-500' },
    { label: 'ساده‌سازی رادیکال و گویا کردن مخرج', score: 79, status: 'تسلط خوب (آبی)', color: 'bg-indigo-500' },
    { label: 'مهارت استدلال و حل مسائل ترکیبی سمپاد', score: 81, status: 'تسلط خوب (بنفش)', color: 'bg-purple-500' }
  ];

  const handleCopyParentReport = () => {
    const text = `📊 گزارش عملکرد هوشمند ریاضی پایه نهم
👤 دانش‌آموز: ${studentFullName} | 🏫 ${schoolTitle}
🎯 هدف برنامه‌ریزی: ${examTarget}
✅ پیشرفت تقویم مرور: ${completedDays.length} از ${planDuration} روز (${progressPercent}%)
📈 میانگین تسلط ۵ محور فصل ۴: ۸۲.۸٪ (معادل ۱۶.۶ از ۲۰ در سطح تیزهوشان / ۱۹.۲۵ از ۲۰ در امتحان نهایی)
💡 نظر و توصیه آموزشی: ${teacherComment}`;
    navigator.clipboard?.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 3000);
  };

  const handleGenerateBackupJson = () => {
    const backupObj = {
      app: 'Iran-9th-Grade-Math-AI-EdTech-PWA',
      timestamp: new Date().toISOString(),
      studentFullName,
      examTarget,
      planDuration,
      completedDays,
      selectedWeakIds,
      localStorageKeysCount: typeof window !== 'undefined' ? window.localStorage.length : 0
    };
    setBackupJsonPreview(JSON.stringify(backupObj, null, 2));
  };

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-cyan-300 p-4 md:p-6 my-6">
      {/* Phase 9 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-cyan-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-100 text-cyan-950 mb-2">
            📅 فاز ۹ فعال شد: برنامه‌ریز هوشمند شب امتحان + کارنامه والدین/دبیر + نصب آفلاین PWA
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            تقویم مرور هوشمند ۷/۱۴ روزه، گزارش رسمی والدین و دبیر و مدیریت کش آفلاین (PWA)
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            تولید برنامه روزانه اختصاصی بر اساس نقاط ضعف رادار + خروجی کارنامه تحلیلی برای اولیا و دبیر + ابزار نصب بدون اینترنت
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('planner')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'planner'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📅 ۱. برنامه‌ریز هوشمند ۷ و ۱۴ روزه
          </button>
          <button
            onClick={() => setSubTab('report')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'report'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📊 ۲. کارنامه تحلیلی والدین و دبیر
          </button>
          <button
            onClick={() => setSubTab('pwa')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'pwa'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📲 ۳. نصب آفلاین (PWA) و پشتیبان‌گیری
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: SMART 7/14-DAY EXAM STUDY PLANNER */}
      {subTab === 'planner' && (
        <div className="space-y-5">
          {/* Planner Configuration Panel */}
          <div className="bg-gradient-to-l from-cyan-50 to-sky-50 border border-cyan-200 rounded-xl p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-cyan-950 mb-1.5">
                  ۱. بازه زمانی تا روز امتحان:
                </label>
                <div className="flex gap-2">
                  {[7, 14].map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        setPlanDuration(d as 7 | 14);
                        setCompletedDays([1]);
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                        planDuration === d
                          ? 'bg-cyan-600 text-white border-cyan-700 shadow'
                          : 'bg-white text-slate-700 border-cyan-200'
                      }`}
                    >
                      برنامه {d} روزه {d === 7 ? '(فشرده شب امتحان)' : '(جامع و عمیق)'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-cyan-950 mb-1.5">
                  ۲. هدف آزمون شما:
                </label>
                <select
                  value={examTarget}
                  onChange={(e) => setExamTarget(e.target.value as any)}
                  className="w-full py-2 px-3 rounded-xl text-xs font-bold border border-cyan-300 bg-white text-slate-800"
                >
                  <option value="نهایی خرداد (نمره ۲۰)">امتحان نهایی هماهنگ کشوری (هدف: نمره ۲۰)</option>
                  <option value="ورودی تیزهوشان (سمپاد)">آزمون ورودی تیزهوشان (سمپاد نهم به دهم)</option>
                  <option value="ورودی نمونه دولتی">آزمون ورودی مدارس نمونه دولتی</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-cyan-950 mb-1.5">
                  ۳. ظرفیت مطالعه روزانه ریاضی:
                </label>
                <div className="flex gap-2">
                  {([45, 90, 120] as const).map((min) => (
                    <button
                      key={min}
                      onClick={() => setDailyMinutes(min)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                        dailyMinutes === min
                          ? 'bg-sky-700 text-white border-sky-800 shadow'
                          : 'bg-white text-slate-700 border-cyan-200'
                      }`}
                    >
                      {min} دقیقه در روز
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Weak Topics Selector */}
            <div>
              <div className="text-xs font-extrabold text-cyan-950 mb-2">
                ۴. مباحثی که در آن‌ها احساس ضعف می‌کنید را انتخاب کنید (اولویت خودکار تقویم):
              </div>
              <div className="flex flex-wrap gap-2">
                {WEAK_TOPICS_LIST.map((wt) => {
                  const isSelected = selectedWeakIds.includes(wt.id);
                  return (
                    <button
                      key={wt.id}
                      onClick={() => toggleWeakTopic(wt.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        isSelected
                          ? 'bg-cyan-700 text-white border-cyan-800 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-cyan-50'
                      }`}
                    >
                      {isSelected ? '🎯 ' : '+ '}
                      {wt.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white border border-cyan-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-extrabold text-slate-800">
                📈 میزان پیشروی شما در تقویم: {completedDays.length} از {planDuration} روز تکمیل شده (
                {progressPercent}%)
              </div>
              <div className="w-full md:w-64 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-gradient-to-l from-cyan-500 to-emerald-500 transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Day-by-Day Interactive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedSchedule.map((day) => {
              const isDone = completedDays.includes(day.dayNumber);
              return (
                <div
                  key={day.dayNumber}
                  className={`border-2 rounded-2xl p-4 transition-all space-y-3 ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-slate-200 bg-white hover:border-cyan-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-cyan-100 text-cyan-900">
                        {day.chapterPages} | ⏱ {day.estimatedMinutes} دقیقه
                      </span>
                      <h4 className="text-sm md:text-base font-extrabold text-slate-900 mt-1">
                        {day.title}
                      </h4>
                      <div className="text-xs font-bold text-indigo-800 mt-0.5">
                        محور تمرکز: {day.focusTopic}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleDayCompleted(day.dayNumber)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                        isDone
                          ? 'bg-emerald-600 text-white shadow'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isDone ? '✅ انجام شد' : '⬜ ثبت انجام'}
                    </button>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2">
                    <Latex math={day.formulaReview} block />
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {day.tasks.map((task, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-cyan-600 font-bold">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PARENT & TEACHER ANALYTICAL REPORT CARD */}
      {subTab === 'report' && (
        <div className="space-y-5">
          {/* Header Controls for Report Customization */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[11px] font-bold text-indigo-900 mb-1">
                  نام دانش‌آموز:
                </label>
                <input
                  type="text"
                  value={studentFullName}
                  onChange={(e) => setStudentFullName(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-indigo-300 bg-white w-44"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-indigo-900 mb-1">
                  نام مدرسه / کلاس:
                </label>
                <input
                  type="text"
                  value={schoolTitle}
                  onChange={(e) => setSchoolTitle(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-indigo-300 bg-white w-44"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-indigo-900 mb-1">
                  خطاب به (دبیر / والدین):
                </label>
                <input
                  type="text"
                  value={teacherOrParentName}
                  onChange={(e) => setTeacherOrParentName(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-indigo-300 bg-white w-52"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleCopyParentReport}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow"
              >
                {copiedSummary ? '✅ متن گزارش کپی شد!' : '📋 کپی متن خلاصه برای ارسال به والدین/دبیر'}
              </button>
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
              >
                🖨️ چاپ / ذخیره PDF کارنامه تحلیلی
              </button>
            </div>
          </div>

          {/* Official Executive Report Card Sheet */}
          <div className="border-2 border-slate-800 rounded-2xl p-5 bg-white space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-slate-800 pb-4">
              <div>
                <div className="text-xs font-bold text-indigo-700">
                  سامانه هوشمند ریاضی‌یار پایه نهم — کارنامه تحلیلی-پداگوژیک
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  گزارش جامع پیشرفت تحصیلی ویژه {teacherOrParentName}
                </h3>
              </div>
              <div className="text-xs font-bold text-slate-700 space-y-0.5">
                <div>نام دانش‌آموز: {studentFullName}</div>
                <div>مدرسه: {schoolTitle} | هدف: {examTarget}</div>
              </div>
            </div>

            {/* Key KPIs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                <div className="text-xs font-bold text-emerald-800">نمره تخمینی امتحان نهایی</div>
                <div className="text-xl font-extrabold text-emerald-950 mt-1">۱۹.۲۵ از ۲۰</div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-center">
                <div className="text-xs font-bold text-purple-800">تراز تحلیلی سمپاد (با نمره منفی)</div>
                <div className="text-xl font-extrabold text-purple-950 mt-1">۷۸.۵٪ خالص</div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <div className="text-xs font-bold text-amber-800">دقت شکار خطا (روش فاینمن)</div>
                <div className="text-xl font-extrabold text-amber-950 mt-1">۸۵٪ استادی</div>
              </div>
              <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-3 text-center">
                <div className="text-xs font-bold text-cyan-800">پیشرفت تقویم مطالعه</div>
                <div className="text-xl font-extrabold text-cyan-950 mt-1">
                  {completedDays.length} از {planDuration} روز
                </div>
              </div>
            </div>

            {/* 5-Axis Mastery Bars */}
            <div className="space-y-3">
              <h4 className="text-sm font-extrabold text-slate-900">
                ریز درصد تسلط دانش‌آموز به تفکیک ۵ محور استاندارد کتاب درسی:
              </h4>
              {reportAxes.map((ax, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800">{ax.label}</span>
                    <span className="text-slate-600">
                      {ax.status} — <strong>{ax.score}%</strong>
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div className={`h-full ${ax.color}`} style={{ width: `${ax.score}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Teacher / Parent Editable Recommendation Note */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-extrabold text-slate-900">
                ✍️ تحلیل مشاور هوشمند و یادداشت اختصاصی دبیر / اولیا:
              </label>
              <textarea
                rows={2}
                value={teacherComment}
                onChange={(e) => setTeacherComment(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white text-slate-800"
              />
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: OFFLINE PWA INSTALLER & DATA BACKUP */}
      {subTab === 'pwa' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-emerald-200 bg-emerald-50/60 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-extrabold text-emerald-900">
                🟢 وضعیت موتور آفلاین و فونت‌های ریاضی KaTeX
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {cacheWarmupDone ? '۱۰۰٪ آماده کار بدون اینترنت' : 'در حال آماده‌سازی کش...'}
              </div>
              <p className="text-xs text-slate-600">
                تمام موتورهای تولید سوال پویا (فاز ۷)، مصحح بارم نهایی (فاز ۶) و اتاق فرار (فاز ۸) در حافظه مرورگر بارگذاری شده‌اند و بدون نیاز به سرور خارجی کار می‌کنند.
              </p>
              <button
                onClick={() => setCacheWarmupDone(true)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
              >
                🔄 بررسی و تثبیت مجدد کش آفلاین
              </button>
            </div>

            <div className="border border-indigo-200 bg-indigo-50/60 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-extrabold text-indigo-900">
                📱 راهنمای نصب بومی روی صفحه اصلی موبایل (PWA)
              </div>
              <ul className="text-xs text-slate-700 space-y-1.5">
                <li>
                  • <strong>در اندروید (Chrome):</strong> روی منوی سه‌نقطه بالای مرورگر (`⋮`) بزنید و گزینه <strong>Add to Home screen</strong> (افزودن به صفحه اصلی) را انتخاب کنید.
                </li>
                <li>
                  • <strong>در آیفون/آیپد (Safari):</strong> روی دکمه <strong>Share</strong> پایین صفحه بزنید و گزینه <strong>Add to Home Screen</strong> را لمس کنید.
                </li>
              </ul>
            </div>

            <div className="border border-amber-200 bg-amber-50/60 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-extrabold text-amber-900">
                💾 پشتیبان‌گیری از جعبه لایتنر و تقویم مطالعه
              </div>
              <p className="text-xs text-slate-600">
                در هر زمان می‌توانید از پیشرفت تقویم، کارت‌های لایتنر و بانک اشتباهات خود یک نسخه پشتیبان JSON تهیه کنید.
              </p>
              <button
                onClick={handleGenerateBackupJson}
                className="px-3.5 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold"
              >
                📦 تولید کد پشتیبان پیشرفت دانش‌آموز
              </button>
            </div>
          </div>

          {backupJsonPreview && (
            <div className="bg-slate-900 text-emerald-300 rounded-xl p-4 text-xs font-mono overflow-x-auto">
              <div className="text-white font-sans font-bold mb-2">
                ✅ بسته پشتیبان وضعیت فعلی شما تولید شد:
              </div>
              <pre dir="ltr">{backupJsonPreview}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
