import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { chapterRegistry } from '@/registry/chapterRegistry';
import { MathRenderer } from '@/components/math/MathRenderer';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Network,
  PlusCircle,
  Printer,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';

interface LeitnerCardProgress {
  cardId: string;
  box: 1 | 2 | 3 | 4 | 5;
  lastReviewed: string;
  reviewCount: number;
}

interface CustomFlashcard {
  id: string;
  frontTitle: string;
  frontLatex: string;
  backExplanation: string;
  trapWarning?: string;
}

const LEITNER_BOX_INFO: {
  box: 1 | 2 | 3 | 4 | 5;
  title: string;
  intervalLabel: string;
  colorClass: string;
}[] = [
  {
    box: 1,
    title: 'خانه ۱ (مرور روزانه)',
    intervalLabel: 'کارت‌های جدید یا دشوار',
    colorClass: 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  {
    box: 2,
    title: 'خانه ۲ (هر ۲ روز)',
    intervalLabel: 'یادگیری اولیه',
    colorClass: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  {
    box: 3,
    title: 'خانه ۳ (هر ۴ روز)',
    intervalLabel: 'تثبیت میان‌مدت',
    colorClass: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  },
  {
    box: 4,
    title: 'خانه ۴ (هر ۸ روز)',
    intervalLabel: 'تسلط بالا',
    colorClass: 'border-purple-500/40 bg-purple-500/10 text-purple-700 dark:text-purple-300',
  },
  {
    box: 5,
    title: 'خانه ۵ (حافظه بلندمدت)',
    intervalLabel: 'تسلط ۱۰۰٪ امتحانی',
    colorClass: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
];

const STORAGE_KEY_LEITNER = 'ir-math9-leitner-progress-v1';
const STORAGE_KEY_CUSTOM_CARDS = 'ir-math9-custom-flashcards-v1';

export const LeitnerMindMapHub: React.FC = () => {
  const { activeChapterId, addXp } = useAppStore();
  const chapter = chapterRegistry.getActiveOrFirstChapter(activeChapterId);

  const [activeView, setActiveView] = useState<'leitner' | 'mindmap'>('leitner');
  const [selectedBox, setSelectedBox] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const [progressMap, setProgressMap] = useState<Record<string, LeitnerCardProgress>>({});
  const [customCards, setCustomCards] = useState<CustomFlashcard[]>([]);

  // New Custom Card Modal Form State
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newLatex, setNewLatex] = useState<string>('');
  const [newExplanation, setNewExplanation] = useState<string>('');
  const [newTrap, setNewTrap] = useState<string>('');

  const baseCards = chapter?.flashcards || [];
  const allCards: CustomFlashcard[] = [...baseCards, ...customCards];

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(STORAGE_KEY_LEITNER);
      if (savedProgress) {
        setProgressMap(JSON.parse(savedProgress));
      }
      const savedCustom = localStorage.getItem(STORAGE_KEY_CUSTOM_CARDS);
      if (savedCustom) {
        setCustomCards(JSON.parse(savedCustom));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveProgressMap = (nextMap: Record<string, LeitnerCardProgress>) => {
    setProgressMap(nextMap);
    try {
      localStorage.setItem(STORAGE_KEY_LEITNER, JSON.stringify(nextMap));
    } catch {
      // Ignore storage errors
    }
  };

  const getCardBox = (cardId: string): 1 | 2 | 3 | 4 | 5 => {
    return progressMap[cardId]?.box || 1;
  };

  const filteredCards =
    selectedBox === 0
      ? allCards
      : allCards.filter((card) => getCardBox(card.id) === selectedBox);

  const activeCard = filteredCards[currentIndex] || filteredCards[0];

  const handleMarkCard = (known: boolean) => {
    if (!activeCard) return;
    const currentBox = getCardBox(activeCard.id);
    const nextBox = known ? (Math.min(5, currentBox + 1) as 1 | 2 | 3 | 4 | 5) : 1;

    const updated: Record<string, LeitnerCardProgress> = {
      ...progressMap,
      [activeCard.id]: {
        cardId: activeCard.id,
        box: nextBox,
        lastReviewed: new Date().toLocaleDateString('fa-IR'),
        reviewCount: (progressMap[activeCard.id]?.reviewCount || 0) + 1,
      },
    };

    saveProgressMap(updated);
    setIsFlipped(false);
    addXp(known ? 10 : 3);

    if (currentIndex + 1 < filteredCards.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleAddCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newExplanation.trim()) return;

    const created: CustomFlashcard = {
      id: `custom-fc-${Date.now()}`,
      frontTitle: newTitle.trim(),
      frontLatex: newLatex.trim() || 'a^n',
      backExplanation: newExplanation.trim(),
      trapWarning: newTrap.trim() || undefined,
    };

    const nextList = [created, ...customCards];
    setCustomCards(nextList);
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_CARDS, JSON.stringify(nextList));
    } catch {
      // Ignore
    }

    setNewTitle('');
    setNewLatex('');
    setNewExplanation('');
    setNewTrap('');
    setShowAddForm(false);
    addXp(15);
  };

  const handleResetLeitner = () => {
    saveProgressMap({});
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handlePrintMindMap = () => {
    window.print();
    addXp(5);
  };

  if (!chapter) return null;

  return (
    <div className="space-y-6">
      {/* Sub-navigation Header */}
      <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 mb-1">
            <Layers className="w-3.5 h-3.5" />
            سیستم تکرار فاصله‌دار (Spaced Repetition) و خلاصه‌نویسی بصری
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            جعبه لایتنر ۵ خانه‌ای هوشمند و نقشه ذهنی قابل چاپ فصل ۴
          </h3>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-bold">
          <button
            onClick={() => setActiveView('leitner')}
            className={`px-4 py-2 rounded-xl transition ${
              activeView === 'leitner'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🗃️ جعبه لایتنر ۵ خانه‌ای ({allCards.length} کارت)
          </button>
          <button
            onClick={() => setActiveView('mindmap')}
            className={`px-4 py-2 rounded-xl transition ${
              activeView === 'mindmap'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🗺️ نقشه ذهنی درختی و پوستر شب امتحان
          </button>
        </div>
      </div>

      {activeView === 'leitner' ? (
        <div className="space-y-5">
          {/* 5 Leitner Boxes Status Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            <button
              onClick={() => {
                setSelectedBox(0);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`p-3 rounded-2xl border text-right transition ${
                selectedBox === 0
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <Archive className="w-4 h-4" />
                <span className="text-lg font-black">{allCards.length}</span>
              </div>
              <div className="text-xs font-extrabold mt-1">همه کارت‌ها</div>
              <div className="text-[10px] opacity-80">مرور کل بانک فصل ۴</div>
            </button>

            {LEITNER_BOX_INFO.map((b) => {
              const count = allCards.filter((c) => getCardBox(c.id) === b.box).length;
              const isSelected = selectedBox === b.box;
              return (
                <button
                  key={b.box}
                  onClick={() => {
                    setSelectedBox(b.box);
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`p-3 rounded-2xl border text-right transition ${
                    isSelected
                      ? 'ring-2 ring-indigo-600 ' + b.colorClass
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black">خانه {b.box}</span>
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                      {count}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold mt-1">{b.title}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {b.intervalLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Bar: Add Custom Flashcard & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition"
            >
              <PlusCircle className="w-4 h-4" />
              {showAddForm ? 'بستن فرم کارت جدید' : 'افزودن فلش‌کارت شخصی به خانه ۱ (+15 XP)'}
            </button>

            <button
              onClick={handleResetLeitner}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300/70 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              بازنشانی همه کارت‌ها به خانه ۱
            </button>
          </div>

          {/* Custom Card Creation Form */}
          {showAddForm && (
            <form
              onSubmit={handleAddCustomCard}
              className="surface-card rounded-2xl border-2 border-indigo-500/30 bg-indigo-500/5 p-4 space-y-3"
            >
              <div className="text-xs font-black text-indigo-700 dark:text-indigo-300">
                ✨ ساخت فلش‌کارت جدید برای جعبه لایتنر:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="عنوان روی کارت (مثلاً: فرمول گویا کردن فرجه ۳)"
                  className="px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={newLatex}
                  onChange={(e) => setNewLatex(e.target.value)}
                  placeholder="LaTeX Formula (e.g. \sqrt[3]{a^2})"
                  className="px-3 py-2 rounded-xl text-xs font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <textarea
                required
                rows={2}
                value={newExplanation}
                onChange={(e) => setNewExplanation(e.target.value)}
                placeholder="توضیح پشت کارت و نکته کلیدی..."
                className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              />
              <input
                type="text"
                value={newTrap}
                onChange={(e) => setNewTrap(e.target.value)}
                placeholder="هشدار تله امتحانی (اختیاری)"
                className="w-full px-3 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-black bg-indigo-600 text-white hover:bg-indigo-500 transition"
              >
                ذخیره کارت در جعبه لایتنر
              </button>
            </form>
          )}

          {/* Interactive 3D Flashcard Stage */}
          {activeCard ? (
            <div className="surface-card rounded-3xl border-2 border-indigo-500/25 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-3 py-1 rounded-full font-black bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  کارت {currentIndex + 1} از {filteredCards.length} — قرارگرفته در خانه{' '}
                  {getCardBox(activeCard.id)} لایتنر
                </span>
                <span className="text-slate-500 font-bold">
                  تعداد مرور این کارت: {progressMap[activeCard.id]?.reviewCount || 0} بار
                </span>
              </div>

              {/* Card Body (Tap to Flip) */}
              <div
                onClick={() => setIsFlipped((prev) => !prev)}
                className="cursor-pointer rounded-3xl border-2 border-dashed border-indigo-500/30 bg-gradient-to-b from-slate-50 to-indigo-50/30 dark:from-slate-950 dark:to-indigo-950/20 p-6 sm:p-8 min-h-[250px] flex flex-col items-center justify-center text-center transition-all hover:border-indigo-500"
              >
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-600 text-white mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isFlipped ? 'پشت کارت (پاسخ و تله امتحانی)' : 'روی کارت (برای مشاهده پاسخ لمس کنید)'}
                </span>

                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-4">
                  {activeCard.frontTitle}
                </h4>

                <div className="bg-white dark:bg-slate-900 rounded-2xl px-6 py-4 border border-slate-200 dark:border-slate-800 shadow-sm max-w-xl w-full overflow-x-auto">
                  <MathRenderer latex={activeCard.frontLatex} block />
                </div>

                {isFlipped && (
                  <div className="mt-5 space-y-3 max-w-2xl text-right animate-in fade-in">
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      <strong className="text-emerald-700 dark:text-emerald-400 block mb-1">
                        ✅ توضیح و راه‌حل مفهومی:
                      </strong>
                      {activeCard.backExplanation}
                    </div>

                    {activeCard.trapWarning && (
                      <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>⚠️ تله امتحانی: {activeCard.trapWarning}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Leitner Decision Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentIndex((prev) =>
                        prev - 1 >= 0 ? prev - 1 : filteredCards.length - 1
                      );
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                  >
                    <ChevronRight className="w-4 h-4" />
                    قبلی
                  </button>
                  <button
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                  >
                    {isFlipped ? 'برگرداندن به روی کارت' : '👀 نمایش پاسخ پشت کارت'}
                  </button>
                  <button
                    onClick={() => {
                      setIsFlipped(false);
                      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800"
                  >
                    بعدی
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleMarkCard(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-rose-600 text-white hover:bg-rose-500 transition shadow-sm"
                  >
                    <XCircle className="w-4 h-4" />
                    نیاز به مرور دارم (برگشت به خانه ۱)
                  </button>
                  <button
                    onClick={() => handleMarkCard(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    کاملاً بلدم! (صعود به خانه بعدی +10 XP)
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
              <Trophy className="w-10 h-10 text-amber-500 mx-auto" />
              <div className="text-base font-black">
                در حال حاضر هیچ کارتی در خانه {selectedBox} وجود ندارد!
              </div>
              <p className="text-xs text-slate-500">
                روی «همه کارت‌ها» یا «خانه ۱» کلیک کنید و با پاسخ دادن، کارت‌ها را به خانه‌های بالاتر ارتقا دهید.
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Printable Interactive Mind Map View */
        <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2.5">
              <Network className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h4 className="text-base sm:text-lg font-black">{chapter.mindMap.title}</h4>
                <p className="text-xs text-slate-500">
                  خلاصه کل فرمول‌ها و تله‌های امتحانی صفحات ۵۸ تا ۷۶ در یک نگاه
                </p>
              </div>
            </div>

            <button
              onClick={handlePrintMindMap}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-sm"
            >
              <Printer className="w-4 h-4" />
              چاپ / ذخیره PDF نقشه ذهنی شب امتحان
            </button>
          </div>

          {/* Root Node */}
          <div className="max-w-xl mx-auto rounded-2xl border-2 border-indigo-600 bg-indigo-600/10 p-4 text-center space-y-2">
            <div className="text-sm sm:text-base font-black text-indigo-700 dark:text-indigo-300">
              🌟 هسته مرکزی: {chapter.mindMap.title}
            </div>
            {chapter.mindMap.formulaLatex && (
              <div className="bg-white dark:bg-slate-900 rounded-xl p-2">
                <MathRenderer latex={chapter.mindMap.formulaLatex} block />
              </div>
            )}
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {chapter.mindMap.description}
            </p>
          </div>

          {/* Branch Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapter.mindMap.children?.map((node, index) => (
              <div
                key={node.id}
                className={`rounded-2xl border-2 p-4 space-y-2.5 transition hover:shadow-md ${node.colorClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">
                    شاخه {index + 1}: {node.title}
                  </span>
                </div>
                {node.formulaLatex && (
                  <div className="bg-white/90 dark:bg-slate-900/90 rounded-xl p-2.5 text-center overflow-x-auto">
                    <MathRenderer latex={node.formulaLatex} block />
                  </div>
                )}
                <p className="text-xs leading-relaxed">{node.description}</p>
                {node.examTrap && (
                  <div className="text-[11px] font-bold bg-black/5 dark:bg-white/5 p-2 rounded-xl">
                    ⚠️ تله امتحانی: {node.examTrap}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
