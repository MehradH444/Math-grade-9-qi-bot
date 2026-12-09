import React, { useState } from 'react';
import { Phase6NationalSampadHub } from './Phase6NationalSampadHub';
import { Phase7ProceduralAndAllChaptersHub } from './Phase7ProceduralAndAllChaptersHub';
import { Phase8FeynmanAndEscapeRoomHub } from './Phase8FeynmanAndEscapeRoomHub';
import { Phase9PlannerReportPwaHub } from './Phase9PlannerReportPwaHub';
import { Phase10CustomSolverAndTrapsHub } from './Phase10CustomSolverAndTrapsHub';
import { Phase11OlympiadAndStemHub } from './Phase11OlympiadAndStemHub';
import { Phase12MentalMathAndCreatorHub } from './Phase12MentalMathAndCreatorHub';
import { Phase13Grade10BridgeAndCounselorHub } from './Phase13Grade10BridgeAndCounselorHub';
import { Phase14GeometricProofAndVisualsHub } from './Phase14GeometricProofAndVisualsHub';
import { Phase15WordProblemAndWhatIfHub } from './Phase15WordProblemAndWhatIfHub';
import { Phase16VisualFocusAndGhostRaceHub } from './Phase16VisualFocusAndGhostRaceHub';
import { Phase17DictionaryAndCheatSheetHub } from './Phase17DictionaryAndCheatSheetHub';

type CategoryKey = 'exams' | 'labs' | 'skills' | 'reference';
type ModuleKey = 'specs' | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17;

interface ModuleItem {
  id: ModuleKey;
  category: CategoryKey;
  icon: string;
  title: string;
  subtitle: string;
}

const CATEGORIES: { id: CategoryKey; icon: string; label: string }[] = [
  { id: 'exams', icon: '🎯', label: 'آزمون و برنامه‌ریزی' },
  { id: 'labs', icon: '🧪', label: 'آزمایشگاه و حل‌کننده' },
  { id: 'skills', icon: '🚀', label: 'المپیاد، بازی و مهارت' },
  { id: 'reference', icon: '📚', label: 'شب امتحان و شناسنامه' },
];

const MODULES: ModuleItem[] = [
  { id: 6, category: 'exams', icon: '📝', title: 'شبیه‌ساز نهایی و سمپاد', subtitle: 'بارم‌بندی ۰.۲۵ و تیزهوشان' },
  { id: 9, category: 'exams', icon: '📅', title: 'برنامه‌ریز ۱۴ روزه و کارنامه', subtitle: 'گزارش پیشرفت برای والدین و دبیر' },
  { id: 16, category: 'exams', icon: '👁️', title: 'سپر ضدِ بی‌دقتی و مسابقه سایه', subtitle: 'تفکیک رنگی پرانتزها + Ghost Mode' },

  { id: 7, category: 'labs', icon: '🎲', title: 'تولید سوال پویا + ۸ فصل', subtitle: 'بانک بی‌نهایت تمرین و آزمایشگاه‌ها' },
  { id: 10, category: 'labs', icon: '🧮', title: 'حل‌کننده دلخواه و تله‌یاب', subtitle: 'حل گام‌به‌گام + رادار خطاها' },
  { id: 14, category: 'labs', icon: '📐', title: 'پازل اثبات هندسی و بصری', subtitle: 'چیدمان قضیه + اثبات مساحتی' },
  { id: 15, category: 'labs', icon: '🔍', title: 'مترجم کلامی و What-If', subtitle: 'تبدیل متن به معادله + اسلایدر زنده' },

  { id: 8, category: 'skills', icon: '👨‍🏫', title: 'یادگیری فاینمن و اتاق فرار', subtitle: 'آموزش معکوس و معماهای فصل ۴' },
  { id: 11, category: 'skills', icon: '🦘', title: 'باشگاه المپیاد، کانگورو و STEM', subtitle: 'چالش‌های علمی و ریاضی کاربردی' },
  { id: 12, category: 'skills', icon: '⚡', title: 'محاسبات ذهنی و طراح سوال', subtitle: 'تکنیک‌های سرعتی و طراحی آزمون' },

  { id: 17, category: 'reference', icon: '🏆', title: 'فرمول‌نامه و دیکشنری نمادها', subtitle: 'مرور شب امتحان و کارت‌های دوقلو' },
  { id: 13, category: 'reference', icon: '🌉', title: 'پل دهم/کنکور و هدایت تحصیلی', subtitle: 'پیش‌نمایش دهم و انتخاب رشته' },
  { id: 'specs', category: 'reference', icon: '👤', title: 'شناسنامه سامانه و سازنده', subtitle: 'معرفی فنی و طراح: مهراد حیدریان' },
];

export const AdvancedPhasesContainer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('reference');
  const [activeModule, setActiveModule] = useState<ModuleKey>('specs');
  const [showAllTools, setShowAllTools] = useState(false);

  const visibleModules = showAllTools
    ? MODULES
    : MODULES.filter((m) => m.category === activeCategory);

  const currentModuleInfo = MODULES.find((m) => m.id === activeModule);

  const handleSelectCategory = (cat: CategoryKey) => {
    setActiveCategory(cat);
    setShowAllTools(false);
    const firstInCat = MODULES.find((m) => m.category === cat);
    if (firstInCat) {
      setActiveModule(firstInCat.id);
    }
    setIsOpen(true);
  };

  const handleSelectModule = (mod: ModuleItem) => {
    setActiveModule(mod.id);
    setActiveCategory(mod.category);
    setIsOpen(true);
  };

  return (
    <div dir="rtl" className="w-full max-w-7xl mx-auto px-3 sm:px-4 mt-5 mb-8">
      {/* Executive Glass Navigation Shell */}
      <div className="rounded-3xl bg-slate-900/95 backdrop-blur-xl text-white border border-slate-700/70 shadow-2xl overflow-hidden">
        {/* Top Brand & Controls Bar */}
        <div className="px-4 sm:px-6 py-4 bg-gradient-to-l from-indigo-950/90 via-slate-900 to-slate-900 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-lg shadow-lg shadow-indigo-500/20 shrink-0">
              ∑
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
                  سامانه ریاضی‌یار نهم با محوریت تخصصی فصل ۴ توان و ریشه
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-[11px] font-bold">
                  سازنده: مهراد حیدریان
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                دسترسی یکپارچه به ۱۳ ماژول آموزشی، آزمایشگاه گرافیکی، آزمون‌ساز و مرجع ۸ فصل کتاب
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAllTools((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                showAllTools
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {showAllTools ? '🗂️ بازگشت به دسته‌بندی' : '⊞ نمایش همه ۱۳ ابزار'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all"
            >
              {isOpen ? '▲ جمع کردن' : '▼ باز کردن'}
            </button>
          </div>
        </div>

        {/* Clean 4-Category Segmented Control */}
        <div className="px-4 sm:px-6 pt-3.5 pb-2 bg-slate-900/60">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
            {CATEGORIES.map((cat) => {
              const isActive = !showAllTools && activeCategory === cat.id;
              const count = MODULES.filter((m) => m.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                    isActive
                      ? 'bg-gradient-to-l from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/40'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-Module Clean Card Selector */}
        <div className="px-4 sm:px-6 pb-4 pt-2 bg-slate-900/60">
          <div className={`grid gap-2 ${showAllTools ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-' + Math.min(visibleModules.length, 4)}`}>
            {visibleModules.map((mod) => {
              const isSelected = activeModule === mod.id && isOpen;
              return (
                <button
                  key={String(mod.id)}
                  onClick={() => handleSelectModule(mod)}
                  className={`group text-right p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'bg-white text-slate-900 border-white shadow-lg ring-2 ring-indigo-400/60'
                      : 'bg-slate-800/50 text-slate-200 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 transition-transform group-hover:scale-105 ${
                      isSelected
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-slate-900/80 text-slate-200 border border-slate-700/70'
                    }`}
                  >
                    {mod.icon}
                  </span>
                  <div className="min-w-0">
                    <div className={`text-xs font-extrabold truncate ${isSelected ? 'text-slate-900' : 'text-white'}`}>
                      {mod.title}
                    </div>
                    <div className={`text-[11px] truncate mt-0.5 ${isSelected ? 'text-slate-500' : 'text-slate-400'}`}>
                      {mod.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Module Stage with Harmonized Pro Styling */}
      {isOpen && (
        <div className="khwarizmi-pro-workspace mt-4">
          {currentModuleInfo && (
            <div className="flex items-center justify-between px-4 py-2 mb-2 rounded-2xl bg-slate-900/60 border border-slate-700/50 text-xs text-slate-300">
              <div className="flex items-center gap-2 font-bold">
                <span>{currentModuleInfo.icon}</span>
                <span className="text-white">{currentModuleInfo.title}</span>
                <span className="hidden sm:inline text-slate-400">— {currentModuleInfo.subtitle}</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-bold">● فعال و آماده اجرا</span>
            </div>
          )}

          {activeModule === 'specs' && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 p-5 md:p-7 my-4 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-2">
                    📌 شناسنامه رسمی پروژه و مشخصات فنی
                  </span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">
                    سامانه ریاضی‌یار نهم با محوریت تخصصی فصل ۴ توان و ریشه
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    پلتفرم جامع آموزش تعاملی، آزمون‌سازی هوشمند و آزمایشگاه‌های گرافیکی ریاضی پایه نهم
                  </p>
                </div>
                <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl px-6 py-4 shadow-lg border border-indigo-500/30 text-center md:text-right shrink-0">
                  <div className="text-[11px] text-indigo-300 font-bold">طراح و سازنده سامانه</div>
                  <div className="text-lg font-extrabold mt-0.5 text-white">مهراد حیدریان</div>
                  <div className="text-[11px] text-emerald-300 mt-1">پایه نهم — نسخه جامع آفلاین و تحت‌وب</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-indigo-900 flex items-center gap-1.5">
                    <span>🎯</span> هدف و قلمرو آموزشی
                  </div>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pr-4 leading-relaxed">
                    <li>پوشش کامل و عمیق فصل ۴ (توان صحیح، نماد علمی، ریشه‌گیری، رادیکال و گویا کردن مخرج) در سه سطح عادی، نمونه دولتی و تیزهوشان</li>
                    <li>ارائه آزمایشگاه‌های تعاملی، تولید سوال پویا و فرمول‌نامه هوشمند برای هر ۸ فصل کتاب ریاضی نهم</li>
                    <li>آماده‌سازی استاندارد برای امتحانات نهایی (بارم‌بندی ۰.۲۵)، آزمون سمپاد و مسابقات کانگورو</li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
                    <span>⚙️</span> فناوری‌ها و معماری نرم‌افزار
                  </div>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pr-4 leading-relaxed">
                    <li>توسعه‌یافته با React، TypeScript و Vite با ساختار کاملاً ماژولار و توسعه‌پذیر</li>
                    <li>رندر استاندارد و دقیق فرمول‌های ریاضی با موتور KaTeX</li>
                    <li>طراحی واکنش‌گرا (موبایل و دسکتاپ) با Tailwind CSS و گرافیک برداری SVG</li>
                    <li>قابل اجرا به صورت ۱۰۰٪ آفلاین (تک‌فایل مستقل HTML و نسخه PWA)</li>
                  </ul>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                    <span>✨</span> بخش‌های کلیدی سامانه
                  </div>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc pr-4 leading-relaxed">
                    <li>درس‌نامه ۳ لحن، حل تمرین، جعبه لایتنر ۵ خانه‌ای، تخته لمسی و کارنامه راداری</li>
                    <li>موتور حل گام‌به‌گام عبارت دلخواه، رادار تله‌های امتحانی و سپر ضدِ خطای دید</li>
                    <li>پازل اثبات هندسی، مترجم مسئله کلامی، اتاق فرار، مربی محاسبات ذهنی و مشاور هدایت تحصیلی</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeModule === 6 && <Phase6NationalSampadHub />}
          {activeModule === 7 && <Phase7ProceduralAndAllChaptersHub />}
          {activeModule === 8 && <Phase8FeynmanAndEscapeRoomHub />}
          {activeModule === 9 && <Phase9PlannerReportPwaHub />}
          {activeModule === 10 && <Phase10CustomSolverAndTrapsHub />}
          {activeModule === 11 && <Phase11OlympiadAndStemHub />}
          {activeModule === 12 && <Phase12MentalMathAndCreatorHub />}
          {activeModule === 13 && <Phase13Grade10BridgeAndCounselorHub />}
          {activeModule === 14 && <Phase14GeometricProofAndVisualsHub />}
          {activeModule === 15 && <Phase15WordProblemAndWhatIfHub />}
          {activeModule === 16 && <Phase16VisualFocusAndGhostRaceHub />}
          {activeModule === 17 && <Phase17DictionaryAndCheatSheetHub />}
        </div>
      )}

      {/* Sleek Section Divider before Core Chapter 4 Curriculum */}
      <div className="mt-7 flex items-center gap-3 px-2">
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-700 to-slate-700" />
        <span className="text-[11px] font-bold text-slate-400 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700/70">
          بخش هسته آموزشی تخصصی فصل ۴ (درس‌نامه، حل تمرین، لایتنر، تخته لمسی و معلم سقراطی)
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-slate-700" />
      </div>
    </div>
  );
};
