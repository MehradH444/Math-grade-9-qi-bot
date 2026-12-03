import React, { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { ZenPomodoroBar } from '@/components/ui/ZenPomodoroBar';
import { MathRenderer, StepByStepMathResolver } from '@/components/math/MathRenderer';
import { MathStep } from '@/types/curriculum';

const PHASE1_DEMO_STEPS: MathStep[] = [
  {
    id: 'demo-step-1',
    stepNumber: 1,
    title: 'تبدیل ریشه به توان کسری و تجزیه پایه',
    latex: '\\frac{\\sqrt[3]{16} \\times 2^{-1}}{\\sqrt{8}}',
    changedFragmentLatex: '16 = 2^4 ,\\; 8 = 2^3',
    coloredLatex: '\\frac{\\sqrt[3]{\\textcolor{#10b981}{2^4}} \\times 2^{-1}}{\\sqrt{\\textcolor{#0ea5e9}{2^3}}}',
    explanation: 'ابتدا اعداد ۱۶ و ۸ را به صورت توان‌هایی از پایه مشترک ۲ بازنویسی می‌کنیم.',
    highlightColor: 'emerald',
  },
  {
    id: 'demo-step-2',
    stepNumber: 2,
    title: 'ساده‌سازی رادیکال‌ها و اعمال قانون ضرب توان‌ها',
    latex: '\\frac{2 \\sqrt[3]{2} \\times 2^{-1}}{2\\sqrt{2}}',
    changedFragmentLatex: '2^1 \\times 2^{-1} = 2^0 = 1',
    coloredLatex: '\\frac{\\textcolor{#f59e0b}{2^1 \\times 2^{-1}} \\times \\sqrt[3]{2}}{2\\sqrt{2}} = \\frac{\\textcolor{#f59e0b}{1} \\times \\sqrt[3]{2}}{2\\sqrt{2}}',
    explanation: 'در صورت کسر، حاصل‌ضرب ۲ به توان ۱ در ۲ به توان منفی ۱ برابر ۲ به توان صفر یعنی ۱ می‌شود.',
    highlightColor: 'amber',
  },
  {
    id: 'demo-step-3',
    stepNumber: 3,
    title: 'گویا کردن مخرج با ضرب در عامل گویاکننده',
    latex: '\\frac{\\sqrt[3]{2}}{2\\sqrt{2}} \\times \\frac{\\sqrt{2}}{\\sqrt{2}} = \\frac{\\sqrt[3]{2}\\sqrt{2}}{4}',
    changedFragmentLatex: '\\times \\frac{\\sqrt{2}}{\\sqrt{2}}',
    coloredLatex: '\\frac{\\sqrt[3]{2}}{2\\sqrt{2}} \\times \\textcolor{#a855f7}{\\frac{\\sqrt{2}}{\\sqrt{2}}} = \\textcolor{#10b981}{\\frac{\\sqrt[6]{32}}{4}}',
    explanation: 'مخرج را با ضرب صورت و مخرج در رادیکال ۲ گویا می‌کنیم تا ریشه از مخرج حذف شود.',
    highlightColor: 'purple',
  },
];

export const App: React.FC = () => {
  const { theme } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-neon');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'neon') {
      root.classList.add('dark', 'theme-neon');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <ZenPomodoroBar />
      <main className="max-w-4xl mx-auto p-6">
        <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
              هسته فاز ۱ آماده است: تست موتور رندر فرمول و رنگ‌بندی گام‌به‌گام KaTeX
            </h2>
            <MathRenderer latex="a^{\frac{m}{n}} = \sqrt[n]{a^m}" />
          </div>
          <StepByStepMathResolver steps={PHASE1_DEMO_STEPS} />
        </div>
      </main>
    </div>
  );
};

export default App;
