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
      return katex.renderToString(math, {
        throwOnError: false,
        displayMode: block,
      });
    } catch {
      return math;
    }
  }, [math, block]);

  return (
    <span
      dir="ltr"
      className={`inline-block ${block ? 'w-full my-2 text-center' : 'mx-1'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
