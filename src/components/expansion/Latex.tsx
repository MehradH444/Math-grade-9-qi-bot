import React from 'react';
import katex from 'katex';

interface LatexProps {
  math: string;
  block?: boolean;
  className?: string;
}

export const Latex: React.FC<LatexProps> = ({ math, block = false, className = '' }) => {
  const html = React.useMemo(() => {
    try {
      const expr = block ? `\\displaystyle ${math}` : math;
      return katex.renderToString(expr, {
        throwOnError: false,
        displayMode: false,
      });
    } catch {
      return math;
    }
  }, [math, block]);

  if (block) {
    return (
      <div
        dir="ltr"
        className={`w-full my-2 py-1.5 px-2 flex justify-center items-center overflow-x-auto text-slate-900 text-base md:text-lg ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      dir="ltr"
      className={`inline-block mx-1 text-slate-900 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
