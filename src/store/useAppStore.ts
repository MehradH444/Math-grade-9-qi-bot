import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  AmbientSoundType,
  AppRoute,
  BadgeItem,
  ExplanationTone,
  LeitnerCardProgress,
  MistakeRecord,
  SchoolLevel,
  ThemeMode,
} from '@/types/curriculum';
import { ambientAudio } from '@/utils/ambientAudio';

interface PomodoroState {
  isRunning: boolean;
  secondsLeft: number;
  mode: 'focus' | 'break';
  completedSessions: number;
}

interface AppState {
  // مسیریابی و فصل فعال
  activeChapterId: string;
  activeRoute: AppRoute;
  activeSubtopicId: string;

  // ظاهر، تم و حالت تمرکز (Zen Mode)
  theme: ThemeMode;
  isZenMode: boolean;
  ambientSound: AmbientSoundType;
  ambientVolume: number;
  pomodoro: PomodoroState;

  // تنظیمات آموزشی شخصی‌سازی‌شده
  schoolLevel: SchoolLevel;
  explanationTone: ExplanationTone;
  isSocraticMode: boolean;
  isFloatingKeyboardOpen: boolean;

  // گیمیفیکیشن (XP, Streak, Skill Tree, Badges)
  xp: number;
  streakDays: number;
  lastStudyDateIso: string;
  unlockedSkillIds: string[];
  completedLessonIds: string[];
  solvedExerciseIds: string[];
  badges: BadgeItem[];
  highScoreMathBattle: number;

  // تسلط راداری، جعبه لایتنر و بانک اشتباهات
  subtopicMastery: Record<string, number>;
  leitnerProgress: Record<string, LeitnerCardProgress>;
  mistakes: MistakeRecord[];

  // اکشن‌ها
  setActiveRoute: (route: AppRoute) => void;
  setActiveChapterId: (chapterId: string) => void;
  setActiveSubtopicId: (subtopicId: string) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleZenMode: () => void;
  setAmbientSound: (sound: AmbientSoundType) => void;
  setAmbientVolume: (volume: number) => void;
  togglePomodoro: () => void;
  resetPomodoro: () => void;
  tickPomodoro: () => void;

  setSchoolLevel: (level: SchoolLevel) => void;
  setExplanationTone: (tone: ExplanationTone) => void;
  toggleSocraticMode: () => void;
  toggleFloatingKeyboard: (forceState?: boolean) => void;

  addXp: (amount: number, reason?: string) => void;
  unlockSkill: (skillId: string) => void;
  markLessonCompleted: (lessonId: string, subtopicId: string) => void;
  markExerciseSolved: (exerciseId: string, subtopicId: string) => void;
  updateSubtopicMastery: (subtopicId: string, delta: number) => void;
  recordLeitnerReview: (cardId: string, remembered: boolean) => void;
  addMistake: (mistake: Omit<MistakeRecord, 'id' | 'createdAtIso' | 'resolved' | 'reviewCount'>) => void;
  resolveMistake: (mistakeId: string) => void;
  setHighScoreMathBattle: (score: number) => void;
}

const INITIAL_BADGES: BadgeItem[] = [
  {
    id: 'badge-first-step',
    title: 'مسافر توان‌ها',
    description: 'تکمیل اولین درس از فصل توان و ریشه',
    iconName: 'Sparkles',
    unlocked: false,
  },
  {
    id: 'badge-radical-master',
    title: 'شکارچی رادیکال',
    description: 'کسب تسلط بالای ۸۰٪ در مبحث رادیکال و گویا کردن مخرج',
    iconName: 'Award',
    unlocked: false,
  },
  {
    id: 'badge-sampad-challenger',
    title: 'ذهن سمپادی',
    description: 'حل حداقل ۳ تمرین یا آزمون در سطح تیزهوشان (سمپاد)',
    iconName: 'Brain',
    unlocked: false,
  },
  {
    id: 'badge-battle-champion',
    title: 'قهرمان دوئل',
    description: 'کسب امتیاز بالای ۱۰۰ در دوئل ریاضی ۶۰ ثانیه‌ای',
    iconName: 'Zap',
    unlocked: false,
  },
  {
    id: 'badge-leitner-guardian',
    title: 'حافظه الماسی',
    description: 'رساندن حداقل ۵ فلش‌کارت به خانه ۳ به بالای جعبه لایتنر',
    iconName: 'Layers',
    unlocked: false,
  },
];

const INITIAL_MASTERY: Record<string, number> = {
  'sub-integer-exponents': 45,
  'sub-scientific-notation': 40,
  'sub-nth-roots': 35,
  'sub-radical-operations': 30,
  'sub-rationalizing': 25,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeChapterId: 'chapter-4',
      activeRoute: 'dashboard',
      activeSubtopicId: 'sub-integer-exponents',

      theme: 'light',
      isZenMode: false,
      ambientSound: 'none',
      ambientVolume: 0.25,
      pomodoro: {
        isRunning: false,
        secondsLeft: 25 * 60,
        mode: 'focus',
        completedSessions: 0,
      },

      schoolLevel: 'normal',
      explanationTone: 'standard',
      isSocraticMode: false,
      isFloatingKeyboardOpen: false,

      xp: 120,
      streakDays: 3,
      lastStudyDateIso: new Date().toISOString().split('T')[0],
      unlockedSkillIds: ['skill-1-integer-powers', 'skill-2-power-rules'],
      completedLessonIds: [],
      solvedExerciseIds: [],
      badges: INITIAL_BADGES,
      highScoreMathBattle: 0,

      subtopicMastery: INITIAL_MASTERY,
      leitnerProgress: {},
      mistakes: [],

      setActiveRoute: (route) => set({ activeRoute: route }),
      setActiveChapterId: (chapterId) => set({ activeChapterId: chapterId }),
      setActiveSubtopicId: (subtopicId) => set({ activeSubtopicId: subtopicId }),

      setTheme: (theme) => set({ theme }),

      toggleZenMode: () => {
        const nextZen = !get().isZenMode;
        set({ isZenMode: nextZen });
        if (!nextZen && get().ambientSound !== 'none') {
          ambientAudio.stop();
          set({ ambientSound: 'none' });
        }
      },

      setAmbientSound: (sound) => {
        ambientAudio.play(sound);
        set({ ambientSound: sound });
      },

      setAmbientVolume: (volume) => {
        ambientAudio.setVolume(volume);
        set({ ambientVolume: volume });
      },

      togglePomodoro: () =>
        set((state) => ({
          pomodoro: { ...state.pomodoro, isRunning: !state.pomodoro.isRunning },
        })),

      resetPomodoro: () =>
        set((state) => ({
          pomodoro: {
            ...state.pomodoro,
            isRunning: false,
            secondsLeft: state.pomodoro.mode === 'focus' ? 25 * 60 : 5 * 60,
          },
        })),

      tickPomodoro: () =>
        set((state) => {
          if (!state.pomodoro.isRunning) return state;
          if (state.pomodoro.secondsLeft > 1) {
            return {
              pomodoro: {
                ...state.pomodoro,
                secondsLeft: state.pomodoro.secondsLeft - 1,
              },
            };
          }
          const isFocusFinished = state.pomodoro.mode === 'focus';
          const nextMode = isFocusFinished ? 'break' : 'focus';
          return {
            xp: isFocusFinished ? state.xp + 30 : state.xp,
            pomodoro: {
              isRunning: false,
              mode: nextMode,
              secondsLeft: nextMode === 'focus' ? 25 * 60 : 5 * 60,
              completedSessions: isFocusFinished
                ? state.pomodoro.completedSessions + 1
                : state.pomodoro.completedSessions,
            },
          };
        }),

      setSchoolLevel: (level) => set({ schoolLevel: level }),
      setExplanationTone: (tone) => set({ explanationTone: tone }),
      toggleSocraticMode: () =>
        set((state) => ({ isSocraticMode: !state.isSocraticMode })),

      toggleFloatingKeyboard: (forceState) =>
        set((state) => ({
          isFloatingKeyboardOpen:
            typeof forceState === 'boolean'
              ? forceState
              : !state.isFloatingKeyboardOpen,
        })),

      addXp: (amount) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          const isNewDay = state.lastStudyDateIso !== today;
          return {
            xp: state.xp + amount,
            streakDays: isNewDay ? state.streakDays + 1 : state.streakDays,
            lastStudyDateIso: today,
          };
        }),

      unlockSkill: (skillId) =>
        set((state) => {
          if (state.unlockedSkillIds.includes(skillId)) return state;
          return {
            unlockedSkillIds: [...state.unlockedSkillIds, skillId],
          };
        }),

      markLessonCompleted: (lessonId, subtopicId) =>
        set((state) => {
          const alreadyDone = state.completedLessonIds.includes(lessonId);
          const nextCompleted = alreadyDone
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId];

          const currentMastery = state.subtopicMastery[subtopicId] ?? 30;
          const updatedMastery = Math.min(100, currentMastery + (alreadyDone ? 3 : 15));

          const nextBadges = state.badges.map((b) =>
            b.id === 'badge-first-step'
              ? { ...b, unlocked: true, unlockedAtIso: new Date().toISOString() }
              : b
          );

          return {
            completedLessonIds: nextCompleted,
            xp: alreadyDone ? state.xp + 5 : state.xp + 40,
            subtopicMastery: {
              ...state.subtopicMastery,
              [subtopicId]: updatedMastery,
            },
            badges: nextBadges,
          };
        }),

      markExerciseSolved: (exerciseId, subtopicId) =>
        set((state) => {
          const alreadySolved = state.solvedExerciseIds.includes(exerciseId);
          const nextSolved = alreadySolved
            ? state.solvedExerciseIds
            : [...state.solvedExerciseIds, exerciseId];
          const currentMastery = state.subtopicMastery[subtopicId] ?? 30;
          const updatedMastery = Math.min(100, currentMastery + (alreadySolved ? 2 : 10));

          const isSampad = state.schoolLevel === 'sampad';
          const nextBadges = state.badges.map((b) => {
            if (b.id === 'badge-sampad-challenger' && isSampad && nextSolved.length >= 3) {
              return { ...b, unlocked: true, unlockedAtIso: new Date().toISOString() };
            }
            if (b.id === 'badge-radical-master' && (state.subtopicMastery['sub-rationalizing'] ?? 0) >= 80) {
              return { ...b, unlocked: true, unlockedAtIso: new Date().toISOString() };
            }
            return b;
          });

          return {
            solvedExerciseIds: nextSolved,
            xp: alreadySolved ? state.xp + 5 : state.xp + 25,
            subtopicMastery: {
              ...state.subtopicMastery,
              [subtopicId]: updatedMastery,
            },
            badges: nextBadges,
          };
        }),

      updateSubtopicMastery: (subtopicId, delta) =>
        set((state) => {
          const current = state.subtopicMastery[subtopicId] ?? 40;
          const nextVal = Math.max(5, Math.min(100, current + delta));
          return {
            subtopicMastery: {
              ...state.subtopicMastery,
              [subtopicId]: nextVal,
            },
          };
        }),

      recordLeitnerReview: (cardId, remembered) =>
        set((state) => {
          const existing = state.leitnerProgress[cardId];
          const currentBox = existing?.box ?? 1;
          const nextBox = remembered
            ? (Math.min(5, currentBox + 1) as 1 | 2 | 3 | 4 | 5)
            : 1;

          // فاصله زمانی مرور استاندارد جعبه لایتنر: ۱، ۲، ۴، ۸، ۱۶ روز
          const daysInterval = Math.pow(2, nextBox - 1);
          const nextDate = new Date();
          nextDate.setDate(nextDate.getDate() + daysInterval);

          const updatedMap: Record<string, LeitnerCardProgress> = {
            ...state.leitnerProgress,
            [cardId]: {
              cardId,
              box: nextBox,
              lastReviewedIso: new Date().toISOString(),
              nextReviewIso: nextDate.toISOString(),
              correctStreak: remembered ? (existing?.correctStreak ?? 0) + 1 : 0,
            },
          };

          const highBoxCount = Object.values(updatedMap).filter((c) => c.box >= 3).length;
          const nextBadges = state.badges.map((b) =>
            b.id === 'badge-leitner-guardian' && highBoxCount >= 5
              ? { ...b, unlocked: true, unlockedAtIso: new Date().toISOString() }
              : b
          );

          return {
            leitnerProgress: updatedMap,
            xp: state.xp + (remembered ? 15 : 5),
            badges: nextBadges,
          };
        }),

      addMistake: (mistakeInput) =>
        set((state) => {
          const existingIndex = state.mistakes.findIndex(
            (m) => m.questionId === mistakeInput.questionId
          );
          if (existingIndex > -1) {
            const updated = [...state.mistakes];
            updated[existingIndex] = {
              ...updated[existingIndex],
              userAnswer: mistakeInput.userAnswer,
              resolved: false,
              reviewCount: updated[existingIndex].reviewCount + 1,
            };
            return { mistakes: updated };
          }
          const newRecord: MistakeRecord = {
            ...mistakeInput,
            id: `mistake-${Date.now()}`,
            createdAtIso: new Date().toISOString(),
            resolved: false,
            reviewCount: 0,
          };
          return { mistakes: [newRecord, ...state.mistakes] };
        }),

      resolveMistake: (mistakeId) =>
        set((state) => ({
          xp: state.xp + 20,
          mistakes: state.mistakes.map((m) =>
            m.id === mistakeId ? { ...m, resolved: true, reviewCount: m.reviewCount + 1 } : m
          ),
        })),

      setHighScoreMathBattle: (score) =>
        set((state) => {
          const best = Math.max(state.highScoreMathBattle, score);
          const nextBadges = state.badges.map((b) =>
            b.id === 'badge-battle-champion' && best >= 100
              ? { ...b, unlocked: true, unlockedAtIso: new Date().toISOString() }
              : b
          );
          return {
            highScoreMathBattle: best,
            badges: nextBadges,
          };
        }),
    }),
    {
      name: 'ir-math9-ai-storage-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        activeChapterId: state.activeChapterId,
        theme: state.theme,
        schoolLevel: state.schoolLevel,
        explanationTone: state.explanationTone,
        isSocraticMode: state.isSocraticMode,
        xp: state.xp,
        streakDays: state.streakDays,
        lastStudyDateIso: state.lastStudyDateIso,
        unlockedSkillIds: state.unlockedSkillIds,
        completedLessonIds: state.completedLessonIds,
        solvedExerciseIds: state.solvedExerciseIds,
        badges: state.badges,
        highScoreMathBattle: state.highScoreMathBattle,
        subtopicMastery: state.subtopicMastery,
        leitnerProgress: state.leitnerProgress,
        mistakes: state.mistakes,
      }),
    }
  )
);
