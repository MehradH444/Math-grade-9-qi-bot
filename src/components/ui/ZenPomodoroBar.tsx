import React, { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import {
  CloudRain,
  Eye,
  Flame,
  Keyboard,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { AmbientSoundType, SchoolLevel, ThemeMode } from '@/types/curriculum';

export const ZenPomodoroBar: React.FC = () => {
  const {
    theme,
    setTheme,
    isZenMode,
    toggleZenMode,
    ambientSound,
    setAmbientSound,
    pomodoro,
    togglePomodoro,
    resetPomodoro,
    tickPomodoro,
    xp,
    streakDays,
    schoolLevel,
    setSchoolLevel,
    isFloatingKeyboardOpen,
    toggleFloatingKeyboard,
  } = useAppStore();

  useEffect(() => {
    if (!pomodoro.isRunning) return;
    const interval = setInterval(() => {
      tickPomodoro();
    }, 1000);
    return () => clearInterval(interval);
  }, [pomodoro.isRunning, tickPomodoro]);

  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'روشن', icon: <Sun className="w-4 h-4" /> },
    { id: 'dark', label: 'تاریک', icon: <Moon className="w-4 h-4" /> },
    { id: 'neon', label: 'نئونی', icon: <Sparkles className="w-4 h-4" /> },
  ];

  const sounds: { id: AmbientSoundType; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: 'بی‌صدا', icon: <VolumeX className="w-3.5 h-3.5" /> },
    { id: 'rain', label: 'باران', icon: <CloudRain className="w-3.5 h-3.5" /> },
    { id: 'alpha', label: 'موج آلفا', icon: <Waves className="w-3.5 h-3.5" /> },
  ];

  const levels: { id: SchoolLevel; label: string; color: string }[] = [
    { id: 'normal', label: 'مدارس عادی', color: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
    { id: 'nemooneh', label: 'نمونه دولتی', color: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
    { id: 'sampad', label: 'تیزهوشان (سمپاد)', color: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30' },
  ];

  return (
    <header className="surface-card no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* برند و انتخاب سطح مدرسه */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
              √۹
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                سامانه ریاضی‌یار نهم
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                محوریت تخصصی فصل ۴ توان و ریشه | سازنده: مهراد حیدریان
              </p>
            </div>
          </div>

          {/* سوییچر سطح مدارس ایران */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {levels.map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSchoolLevel(lvl.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  schoolLevel === lvl.id
                    ? `${lvl.color} border shadow-sm`
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* تایمر پومودورو، صدای محیطی، امتیاز و کنترل‌های تم */}
        <div className="flex flex-wrap items-center gap-2">
          {/* تایمر پومودورو */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {pomodoro.mode === 'focus' ? 'تمرکز:' : 'استراحت:'}
            </span>
            <span className="font-mono font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {formatTime(pomodoro.secondsLeft)}
            </span>
            <button
              onClick={togglePomodoro}
              title={pomodoro.isRunning ? 'توقف تایمر' : 'شروع پومودورو'}
              className="p-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              {pomodoro.isRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <button
              onClick={resetPomodoro}
              title="بازنشانی تایمر"
              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>

          {/* انتخابگر صدای محیطی Web Audio API */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <Volume2 className="w-3.5 h-3.5 text-slate-400 mr-1" />
            {sounds.map((snd) => (
              <button
                key={snd.id}
                onClick={() => setAmbientSound(snd.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition ${
                  ambientSound === snd.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-700'
                }`}
              >
                {snd.icon}
                <span>{snd.label}</span>
              </button>
            ))}
          </div>

          {/* دکمه کیبورد ریاضی شناور */}
          <button
            onClick={() => toggleFloatingKeyboard()}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              isFloatingKeyboardOpen
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">کیبورد ریاضی</span>
          </button>

          {/* دکمه حالت تمرکز (Zen Mode) */}
          <button
            onClick={toggleZenMode}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
              isZenMode
                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isZenMode ? 'خروج از Zen' : 'حالت Zen'}</span>
          </button>

          {/* امتیاز XP و زنجیره مطالعه (Streak) */}
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-xl">
            <span className="flex items-center gap-1 text-xs font-extrabold text-amber-600 dark:text-amber-400">
              <Flame className="w-3.5 h-3.5 fill-amber-500" />
              {streakDays} روز
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
              {xp} XP
            </span>
          </div>

          {/* تغییر تم (روشن / تاریک / نئونی) */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                title={`تم ${t.label}`}
                className={`p-1.5 rounded-lg text-xs transition ${
                  theme === t.id
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {t.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
