import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MathRenderer } from '@/components/math/MathRenderer';
import {
  Award,
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Swords,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';

interface SkillTreeNode {
  id: string;
  tier: number;
  title: string;
  subtitle: string;
  requiredXp: number;
  formulaLatex: string;
  challengeQuestion: string;
  challengeLatex: string;
  options: string[];
  correctIndex: number;
  rewardXp: number;
  badgeTitle: string;
}

interface DuelQuestion {
  id: string;
  prompt: string;
  latex: string;
  options: string[];
  correctIndex: number;
}

const CHAPTER4_SKILL_TREE: SkillTreeNode[] = [
  {
    id: 'skill-1',
    tier: 1,
    title: 'نگهبان توان‌های صحیح',
    subtitle: 'تسلط بر توان صفر، توان منفی و نقش پرانتز',
    requiredXp: 0,
    formulaLatex: 'a^{-n} = \\frac{1}{a^n} \\quad , \\quad (-a)^0 = 1',
    challengeQuestion: 'حاصل عبارت روبه‌رو برابر کدام گزینه است؟',
    challengeLatex: '(-5)^0 - 5^0 + 2^{-1}',
    options: ['\\frac{1}{2}', '2.5', '-\\frac{1}{2}', '1.5'],
    correctIndex: 0,
    rewardXp: 25,
    badgeTitle: 'نشان شوالیه توان',
  },
  {
    id: 'skill-2',
    tier: 2,
    title: 'مهندس نماد علمی',
    subtitle: 'نمایش نجومی و میکروسکوپی اعداد با پایه ۱۰',
    requiredXp: 40,
    formulaLatex: 'N = a \\times 10^n \\quad (1 \\le |a| < 10)',
    challengeQuestion: 'نماد علمی حاصل‌ضرب زیر کدام است؟',
    challengeLatex: '400 \\times 10^{-5}',
    options: [
      '4 \\times 10^{-3}',
      '4 \\times 10^{-7}',
      '40 \\times 10^{-4}',
      '0.4 \\times 10^{-2}',
    ],
    correctIndex: 0,
    rewardXp: 30,
    badgeTitle: 'نشان کاشف کهکشان',
  },
  {
    id: 'skill-3',
    tier: 3,
    title: 'شکارچی قدرمطلق و ریشه‌ها',
    subtitle: 'ریشه‌های زوج و فرد و تله قدرمطلق',
    requiredXp: 80,
    formulaLatex: '\\sqrt[2k]{a^{2k}} = |a| \\quad , \\quad \\sqrt[3]{a^3} = a',
    challengeQuestion: 'خروجی دقیق عبارت زیر کدام است؟',
    challengeLatex: '\\sqrt{(2 - \\sqrt{7})^2}',
    options: ['\\sqrt{7} - 2', '2 - \\sqrt{7}', '\\sqrt{7} + 2', '5'],
    correctIndex: 0,
    rewardXp: 35,
    badgeTitle: 'نشان سپر قدرمطلق',
  },
  {
    id: 'skill-4',
    tier: 4,
    title: 'معمار محور رادیکال‌ها',
    subtitle: 'حلزون فیثاغورث و نمایش اعداد گنگ روی محور',
    requiredXp: 120,
    formulaLatex: 'c = \\sqrt{a^2 + b^2}',
    challengeQuestion:
      'اگر سوزن پرگار روی عدد ۱ باشد و مثلثی با اضلاع ۲ و ۱ به سمت راست رسم کنیم، کمان پرگار کدام عدد را نشان می‌دهد؟',
    challengeLatex: '1 + \\sqrt{2^2 + 1^2}',
    options: ['1 + \\sqrt{5}', '\\sqrt{5}', '1 + \\sqrt{3}', '\\sqrt{6}'],
    correctIndex: 0,
    rewardXp: 40,
    badgeTitle: 'نشان پرگار طلایی فیثاغورث',
  },
  {
    id: 'skill-5',
    tier: 5,
    title: 'استاد اعظم گویاسازی (سمپاد)',
    subtitle: 'ضرب و جمع رادیکال‌ها و گویا کردن مخرج با مزدوج',
    requiredXp: 160,
    formulaLatex: '\\frac{c}{\\sqrt{a}-\\sqrt{b}} = \\frac{c(\\sqrt{a}+\\sqrt{b})}{a-b}',
    challengeQuestion: 'حاصل عبارت زیر پس از گویا کردن مخرج کدام است؟',
    challengeLatex: '\\frac{2}{\\sqrt{3} - 1} - \\sqrt{3}',
    options: ['1', '-1', '2\\sqrt{3} - 1', '0'],
    correctIndex: 0,
    rewardXp: 50,
    badgeTitle: 'تاج الماس فصل ۴',
  },
];

const DUEL_QUESTION_POOL: DuelQuestion[] = [
  {
    id: 'dq-1',
    prompt: 'حاصل (-2)^3 چیست؟',
    latex: '(-2)^3 = ?',
    options: ['-8', '+8', '-6', '+6'],
    correctIndex: 0,
  },
  {
    id: 'dq-2',
    prompt: 'حاصل -4^0 چیست؟',
    latex: '-4^0 = ?',
    options: ['-1', '+1', '0', '-4'],
    correctIndex: 0,
  },
  {
    id: 'dq-3',
    prompt: 'معکوس توانی:',
    latex: '3^{-2} = ?',
    options: ['\\frac{1}{9}', '-9', '-\\frac{1}{9}', '\\frac{1}{6}'],
    correctIndex: 0,
  },
  {
    id: 'dq-4',
    prompt: 'ریشه سوم منفی:',
    latex: '\\sqrt[3]{-27} = ?',
    options: ['-3', '+3', '-9', '\\text{ندارد}'],
    correctIndex: 0,
  },
  {
    id: 'dq-5',
    prompt: 'تبدیل توان کسری:',
    latex: '8^{\\frac{1}{3}} = ?',
    options: ['2', '4', '2.6', '\\sqrt{8}'],
    correctIndex: 0,
  },
  {
    id: 'dq-6',
    prompt: 'گویا کردن سریع:',
    latex: '\\frac{4}{\\sqrt{2}} = ?',
    options: ['2\\sqrt{2}', '4\\sqrt{2}', '\\sqrt{2}', '2'],
    correctIndex: 0,
  },
  {
    id: 'dq-7',
    prompt: 'جمع رادیکال‌های متشابه:',
    latex: '\\sqrt{12} + \\sqrt{3} = ?',
    options: ['3\\sqrt{3}', '\\sqrt{15}', '2\\sqrt{3}', '4\\sqrt{3}'],
    correctIndex: 0,
  },
  {
    id: 'dq-8',
    prompt: 'نماد علمی عدد کوچک:',
    latex: '0.005 = ?',
    options: ['5 \\times 10^{-3}', '5 \\times 10^{3}', '0.5 \\times 10^{-2}', '5 \\times 10^{-2}'],
    correctIndex: 0,
  },
  {
    id: 'dq-9',
    prompt: 'خروجی قدرمطلق رادیکال:',
    latex: '\\sqrt{(-9)^2} = ?',
    options: ['+9', '-9', '81', '3'],
    correctIndex: 0,
  },
  {
    id: 'dq-10',
    prompt: 'ضرب با پایه‌های برابر:',
    latex: '2^5 \\times 2^{-2} = ?',
    options: ['8', '128', '4', '16'],
    correctIndex: 0,
  },
];

const COMPLETED_SKILLS_KEY = 'ir-math9-completed-skills-v1';

export const GamificationArena: React.FC = () => {
  const { xp, addXp } = useAppStore();

  const [activeMode, setActiveMode] = useState<'skillTree' | 'duel'>('skillTree');

  // Skill Tree States
  const [completedSkills, setCompletedSkills] = useState<string[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<string>(CHAPTER4_SKILL_TREE[0].id);
  const [selectedChallengeOption, setSelectedChallengeOption] = useState<number | null>(null);
  const [challengeFeedback, setChallengeFeedback] = useState<'correct' | 'wrong' | null>(null);

  // 60-Second Math Duel States
  const [isDuelRunning, setIsDuelRunning] = useState<boolean>(false);
  const [duelFinished, setDuelFinished] = useState<boolean>(false);
  const [duelTimeLeft, setDuelTimeLeft] = useState<number>(60);
  const [duelQuestionIndex, setDuelQuestionIndex] = useState<number>(0);
  const [playerScore, setPlayerScore] = useState<number>(0);
  const [botScore, setBotScore] = useState<number>(0);
  const [comboStreak, setComboStreak] = useState<number>(0);
  const [botDifficulty, setBotDifficulty] = useState<'normal' | 'nemooneh' | 'sampad'>('nemooneh');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_SKILLS_KEY);
      if (saved) {
        setCompletedSkills(JSON.parse(saved));
      }
    } catch {
      // Ignore
    }
  }, []);

  // Duel 60-second timer & AI Bot scoring tick
  useEffect(() => {
    if (!isDuelRunning) return;

    const timer = setInterval(() => {
      setDuelTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsDuelRunning(false);
          setDuelFinished(true);
          return 0;
        }
        return prev - 1;
      });

      // AI rival bot chance to score every second based on difficulty
      const botChance =
        botDifficulty === 'normal' ? 0.14 : botDifficulty === 'nemooneh' ? 0.22 : 0.32;
      if (Math.random() < botChance) {
        setBotScore((prev) => prev + 10);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isDuelRunning, botDifficulty]);

  const activeNode =
    CHAPTER4_SKILL_TREE.find((n) => n.id === activeNodeId) || CHAPTER4_SKILL_TREE[0];

  const handleSolveSkillNode = (optionIdx: number) => {
    setSelectedChallengeOption(optionIdx);
    if (optionIdx === activeNode.correctIndex) {
      setChallengeFeedback('correct');
      if (!completedSkills.includes(activeNode.id)) {
        const updated = [...completedSkills, activeNode.id];
        setCompletedSkills(updated);
        try {
          localStorage.setItem(COMPLETED_SKILLS_KEY, JSON.stringify(updated));
        } catch {
          // Ignore
        }
        addXp(activeNode.rewardXp);
      }
    } else {
      setChallengeFeedback('wrong');
    }
  };

  const startDuel = () => {
    setPlayerScore(0);
    setBotScore(0);
    setComboStreak(0);
    setDuelQuestionIndex(0);
    setDuelTimeLeft(60);
    setDuelFinished(false);
    setIsDuelRunning(true);
  };

  const handleDuelAnswer = (optIdx: number) => {
    if (!isDuelRunning) return;
    const currentQ = DUEL_QUESTION_POOL[duelQuestionIndex % DUEL_QUESTION_POOL.length];

    if (optIdx === currentQ.correctIndex) {
      const nextCombo = comboStreak + 1;
      const bonus = nextCombo >= 3 ? 5 : 0;
      setComboStreak(nextCombo);
      setPlayerScore((prev) => prev + 10 + bonus);
      addXp(5);
    } else {
      setComboStreak(0);
      setPlayerScore((prev) => Math.max(0, prev - 3));
    }

    setDuelQuestionIndex((prev) => prev + 1);
  };

  const currentDuelQ = DUEL_QUESTION_POOL[duelQuestionIndex % DUEL_QUESTION_POOL.length];

  return (
    <div className="space-y-6">
      {/* Header & Sub-tab Switcher */}
      <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 mb-1">
            <Trophy className="w-3.5 h-3.5" />
            گیمیفیکیشن، درخت مهارت و رقابت سرعتی (فاز ۵)
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            درخت مهارت فصل ۴ (Skill Tree) و دوئل ریاضی ۶۰ ثانیه‌ای
          </h3>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-bold">
          <button
            onClick={() => setActiveMode('skillTree')}
            className={`px-4 py-2 rounded-xl transition ${
              activeMode === 'skillTree'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🌳 درخت مهارت فصل ۴ ({completedSkills.length}/5)
          </button>
          <button
            onClick={() => setActiveMode('duel')}
            className={`px-4 py-2 rounded-xl transition ${
              activeMode === 'duel'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            ⚔️ دوئل ریاضی ۶۰ ثانیه‌ای
          </button>
        </div>
      </div>

      {activeMode === 'skillTree' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: 5-Tier Skill Tree Nodes */}
          <div className="lg:col-span-5 space-y-3">
            {CHAPTER4_SKILL_TREE.map((node, index) => {
              const isCompleted = completedSkills.includes(node.id);
              const isUnlocked =
                xp >= node.requiredXp ||
                index === 0 ||
                completedSkills.includes(CHAPTER4_SKILL_TREE[index - 1]?.id);
              const isSelected = activeNode.id === node.id;

              return (
                <button
                  key={node.id}
                  onClick={() => {
                    setActiveNodeId(node.id);
                    setSelectedChallengeOption(null);
                    setChallengeFeedback(null);
                  }}
                  className={`w-full text-right p-4 rounded-3xl border-2 transition flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-500/10 shadow-sm'
                      : isCompleted
                      ? 'border-emerald-500/40 bg-emerald-500/5'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : isUnlocked
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : isUnlocked ? (
                        `مرحله ${node.tier}`
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                        {node.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {node.subtitle}
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-500/15 text-amber-700 dark:text-amber-300 shrink-0">
                    +{node.rewardXp} XP
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Skill Node Boss Challenge */}
          <div className="lg:col-span-7 surface-card rounded-3xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                  مرحله {activeNode.tier} از ۵ درخت مهارت فصل ۴
                </span>
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  {activeNode.title} — جایزه: {activeNode.badgeTitle}
                </h4>
              </div>

              {completedSkills.includes(activeNode.id) && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="w-4 h-4" />
                  فتح‌شده!
                </span>
              )}
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-3.5 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-[11px] font-bold text-slate-500 mb-1">
                فرمول کلیدی این گره مهارتی:
              </div>
              <MathRenderer latex={activeNode.formulaLatex} block />
            </div>

            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100">
                🎯 چالش بازگشایی نشان «{activeNode.badgeTitle}»:
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {activeNode.challengeQuestion}
              </p>
              <div className="bg-indigo-500/5 rounded-2xl p-3 border border-indigo-500/20 text-center">
                <MathRenderer latex={activeNode.challengeLatex} block />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {activeNode.options.map((opt, idx) => {
                  const isChosen = selectedChallengeOption === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSolveSkillNode(idx)}
                      className={`p-3 rounded-2xl border text-center transition ${
                        isChosen && challengeFeedback === 'correct'
                          ? 'border-emerald-500 bg-emerald-500/15'
                          : isChosen && challengeFeedback === 'wrong'
                          ? 'border-rose-500 bg-rose-500/15'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-indigo-500'
                      }`}
                    >
                      <MathRenderer latex={opt} />
                    </button>
                  );
                })}
              </div>

              {challengeFeedback === 'correct' && (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-3.5 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    آفرین! پاسخ کاملاً درست است و نشان «{activeNode.badgeTitle}» به همراه +{activeNode.rewardXp} XP ثبت شد!
                  </span>
                </div>
              )}

              {challengeFeedback === 'wrong' && (
                <div className="rounded-2xl bg-rose-500/15 border border-rose-500/30 p-3.5 text-xs font-bold text-rose-800 dark:text-rose-200">
                  ❌ دوباره دقت کن! به فرمول کلیدی بالای کادر و علامت‌ها نگاه کن و گزینه درست را بزن.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* 60-Second Math Duel Arena */
        <div className="surface-card rounded-3xl border-2 border-rose-500/30 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-md space-y-5">
          {/* Top Duel Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-l from-rose-600 via-indigo-700 to-purple-700 text-white p-4 rounded-2xl">
            <div className="flex items-center gap-3">
              <Swords className="w-7 h-7 text-amber-300" />
              <div>
                <h4 className="text-base sm:text-lg font-black">
                  میدان دوئل ریاضی ۶۰ ثانیه‌ای (شما در برابر ربات هوشمند)
                </h4>
                <p className="text-xs text-indigo-100">
                  ۳ پاسخ صحیح متوالی = فعال شدن ضریب کومبو (Combo +5)!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={botDifficulty}
                disabled={isDuelRunning}
                onChange={(e) =>
                  setBotDifficulty(e.target.value as 'normal' | 'nemooneh' | 'sampad')
                }
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white/15 text-white border border-white/25"
              >
                <option value="normal" className="text-slate-900">
                  حریف: ربات مدارس عادی
                </option>
                <option value="nemooneh" className="text-slate-900">
                  حریف: ربات نمونه دولتی
                </option>
                <option value="sampad" className="text-slate-900">
                  حریف: ربات تیزهوشان (سمپاد)
                </option>
              </select>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-black/30 font-mono text-sm font-black">
                <Timer className="w-4 h-4 text-amber-300" />
                {duelTimeLeft}s
              </div>
            </div>
          </div>

          {/* Scoreboard Battle Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <div className="rounded-2xl border-2 border-indigo-500/30 bg-indigo-500/10 p-3.5 text-center">
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-300">
                ⚡ امتیاز شما
              </div>
              <div className="text-2xl font-black text-indigo-700 dark:text-indigo-200 mt-1">
                {playerScore}
              </div>
              {comboStreak >= 2 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-600 dark:text-amber-400">
                  <Flame className="w-3.5 h-3.5" />
                  کومبو {comboStreak}x فعال!
                </span>
              )}
            </div>

            <div className="text-center space-y-2">
              {!isDuelRunning ? (
                <button
                  onClick={startDuel}
                  className="w-full py-3 px-5 rounded-2xl text-sm font-black bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-md flex items-center justify-center gap-2"
                >
                  {duelFinished ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {duelFinished ? 'شروع دوئل مجدد (۶۰ ثانیه)' : 'شروع دوئل ۶۰ ثانیه‌ای!'}
                </button>
              ) : (
                <div className="text-xs font-black text-rose-600 dark:text-rose-400 animate-pulse flex items-center justify-center gap-1">
                  <Zap className="w-4 h-4" />
                  سریع‌ترین گزینه درست را لمس کنید!
                </div>
              )}
            </div>

            <div className="rounded-2xl border-2 border-rose-500/30 bg-rose-500/10 p-3.5 text-center">
              <div className="text-xs font-bold text-rose-600 dark:text-rose-300">
                🤖 امتیاز ربات رقیب
              </div>
              <div className="text-2xl font-black text-rose-700 dark:text-rose-200 mt-1">
                {botScore}
              </div>
            </div>
          </div>

          {/* Active Duel Question Stage */}
          {isDuelRunning && (
            <div className="rounded-3xl border-2 border-indigo-500/30 bg-slate-50 dark:bg-slate-950 p-5 space-y-4 text-center">
              <div className="text-xs font-bold text-slate-500">
                سوال سرعتی شماره {duelQuestionIndex + 1}: {currentDuelQ.prompt}
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
                <MathRenderer latex={currentDuelQ.latex} block />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentDuelQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDuelAnswer(idx)}
                    className="p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-600 hover:bg-indigo-500/10 active:scale-95 transition"
                  >
                    <MathRenderer latex={opt} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Duel Finished Summary */}
          {duelFinished && (
            <div className="rounded-3xl border-2 border-amber-500/40 bg-amber-500/10 p-5 text-center space-y-2">
              <Crown className="w-10 h-10 text-amber-500 mx-auto" />
              <h5 className="text-lg font-black">
                {playerScore >= botScore
                  ? '🏆 پیروزی درخشان! شما ربات هوشمند فصل ۴ را شکست دادید!'
                  : '⚡ رقابت نزدیک بود! یک دور دیگر بازی کن تا ربات را شکست دهی!'}
              </h5>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                نتیجه نهایی: شما {playerScore} امتیاز — ربات رقیب {botScore} امتیاز
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
