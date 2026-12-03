import React, { useMemo } from 'react';
import katex from 'katex';
import { MathStep, StepHighlightColor } from '@/types/curriculum';
import { ArrowDown, CheckCircle2, Sparkles } from 'lucide-react';

interface MathRendererProps {
  latex: string;
  block?: boolean;
  className?: string;
}

/**
 * کامپوننت رندر ایمن و سریع فرمول‌های LaTeX با KaTeX
 * کاملاً سازگار با محیط راست‌چین (RTL) و پشتیبانی از دستور \textcolor برای هایلایت مراحل
 */
export const MathRenderer: React.FC<MathRendererProps> = ({
  latex,
  block = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return `<span class="text-rose-500 font-mono text-sm">${latex}</span>`;
    }
  }, [latex, block]);

  return (
    <span
      className={`${block ? 'katex-block-container my-2' : 'katex-container mx-1'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface StepByStepMathProps {
  steps: MathStep[];
  activeStepIndex?: number;
  onSelectStep?: (index: number) => void;
}

const COLOR_BADGE_STYLES: Record<
  StepHighlightColor,
  { border: string; bg: string; badge: string; dot: string }
> = {
  emerald: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/5',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500',
  },
  amber: {
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/5',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  sky: {
    border: 'border-sky-500/40',
    bg: 'bg-sky-500/5',
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
    dot: 'bg-sky-500',
  },
  rose: {
    border: 'border-rose-500/40',
    bg: 'bg-rose-500/5',
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-500',
  },
  purple: {
    border: 'border-purple-500/40',
    bg: 'bg-purple-500/5',
    badge: 'bg-purple-500/15 text-purple-700 dark:text-purple-300',
    dot: 'bg-purple-500',
  },
};

/**
 * نمایشگر گام‌به‌گام مراحل حل تمرین با قابلیت هایلایت رنگی بخش تغییریافته فرمول در هر خط
 */
export const StepByStepMathResolver: React.FC<StepByStepMathProps> = ({
  steps,
  activeStepIndex,
  onSelectStep,
}) => {
  return (
    <div className="space-y-3 my-4">
      {steps.map((step, index) => {
        const style = COLOR_BADGE_STYLES[step.highlightColor] || COLOR_BADGE_STYLES.emerald;
        const isSelected = activeStepIndex === undefined || activeStepIndex === index;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            <div
              onClick={() => onSelectStep && onSelectStep(index)}
              className={`surface-card rounded-2xl border p-4 transition-all duration-200 ${
                style.border
              } ${style.bg} ${
                onSelectStep ? 'cursor-pointer hover:shadow-md' : ''
              } ${!isSelected ? 'opacity-60' : 'shadow-sm'}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${style.badge}`}
                  >
                    <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                    گام {step.stepNumber}: {step.title}
                  </span>
                  {isLast && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      پاسخ نهایی
                    </span>
                  )}
                </div>

                {step.changedFragmentLatex && (
                  <div className="flex items-center gap-1.5 text-xs bg-white/80 dark:bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-slate-500 dark:text-slate-400">بخش ساده‌شده:</span>
                    <MathRenderer latex={step.changedFragmentLatex} />
                  </div>
                )}
              </div>

              {/* فرمول اصلی با رنگ‌بندی بخش تغییریافته نسبت به خط قبل */}
              <div className="bg-white/90 dark:bg-slate-900/90 rounded-xl px-4 py-3 my-2 border border-slate-200/70 dark:border-slate-800 text-center overflow-x-auto">
                <MathRenderer latex={step.coloredLatex || step.latex} block />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {step.explanation}
              </p>
            </div>

            {!isLast && (
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-slate-400 animate-bounce" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
