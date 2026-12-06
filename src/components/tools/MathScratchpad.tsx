import React, { useEffect, useRef, useState } from 'react';
import { MathRenderer, StepByStepMathResolver } from '@/components/math/MathRenderer';
import { useAppStore } from '@/store/useAppStore';
import { chapterRegistry } from '@/registry/chapterRegistry';
import {
  Download,
  Eraser,
  Eye,
  Grid,
  Highlighter,
  PenTool,
  Pin,
  Sparkles,
  Trash2,
  Undo2,
} from 'lucide-react';

type PaperStyle = 'grid' | 'lined' | 'blank';
type ToolMode = 'pen' | 'highlighter' | 'eraser';

interface PenColorOption {
  id: string;
  label: string;
  hex: string;
}

const PEN_COLORS: PenColorOption[] = [
  { id: 'indigo', label: 'آبی امتحانی', hex: '#4f46e5' },
  { id: 'slate', label: 'مشکی/سربی', hex: '#1e293b' },
  { id: 'emerald', label: 'سبز نکته‌نویس', hex: '#10b981' },
  { id: 'rose', label: 'قرمز تصحیح', hex: '#e11d48' },
  { id: 'amber', label: 'نارنجی هایلایت', hex: '#f59e0b' },
];

export const MathScratchpad: React.FC = () => {
  const { activeChapterId, addXp } = useAppStore();
  const chapter = chapterRegistry.getActiveOrFirstChapter(activeChapterId);
  const exercises = chapter?.textbookExercises || [];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [toolMode, setToolMode] = useState<ToolMode>('pen');
  const [penColor, setPenColor] = useState<string>('#4f46e5');
  const [lineWidth, setLineWidth] = useState<number>(3);
  const [paperStyle, setPaperStyle] = useState<PaperStyle>('grid');
  const [history, setHistory] = useState<ImageData[]>([]);

  // Pinned Exercise & AI Solution Overlay States
  const [pinnedExerciseIndex, setPinnedExerciseIndex] = useState<number>(0);
  const [showAiSolution, setShowAiSolution] = useState<boolean>(false);
  const [aiStampOnCanvas, setAiStampOnCanvas] = useState<boolean>(false);

  const currentExercise = exercises[pinnedExerciseIndex] || exercises[0];

  // Initialize Canvas with high-DPI support
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 720;
    const height = 380;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const initialSnapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory([initialSnapshot]);
  }, []);

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-14), snap]);
  };

  const getPointerCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPointerCoords(e);

    ctx.beginPath();
    ctx.moveTo(x, y);

    if (toolMode === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
      ctx.globalAlpha = 1;
    } else if (toolMode === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = penColor;
      ctx.lineWidth = 16;
      ctx.globalAlpha = 0.28;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = penColor;
      ctx.lineWidth = lineWidth;
      ctx.globalAlpha = 1;
    }

    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPointerCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (canvas && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    setIsDrawing(false);
    saveSnapshot();
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nextHistory = history.slice(0, -1);
    const prevSnapshot = nextHistory[nextHistory.length - 1];
    ctx.putImageData(prevSnapshot, 0, 0);
    setHistory(nextHistory);
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setAiStampOnCanvas(false);
    saveSnapshot();
  };

  const handleDrawAiHintOnCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !currentExercise) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(79, 70, 229, 0.08)';
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.roundRect(16, 16, 330, 88, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#4338ca';
    ctx.font = 'bold 13px Vazirmatn, sans-serif';
    ctx.fillText('🤖 سرنخ هوش مصنوعی روی تخته:', 320, 42);

    ctx.fillStyle = '#1e293b';
    ctx.font = '12px Vazirmatn, sans-serif';
    const shortHint =
      currentExercise.hint.length > 52
        ? `${currentExercise.hint.slice(0, 52)}...`
        : currentExercise.hint;
    ctx.fillText(shortHint, 320, 68);
    ctx.fillText(`پاسخ نهایی: ${currentExercise.finalAnswerLatex}`, 320, 90);
    ctx.restore();

    setAiStampOnCanvas(true);
    saveSnapshot();
    addXp(5);
  };

  const handleDownloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `math9-chapter4-scratchpad-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    addXp(5);
  };

  const getPaperBackgroundStyle = (): React.CSSProperties => {
    if (paperStyle === 'grid') {
      return {
        backgroundImage:
          'linear-gradient(to right, rgba(148, 163, 184, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.22) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      };
    }
    if (paperStyle === 'lined') {
      return {
        backgroundImage:
          'linear-gradient(to bottom, rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
        backgroundSize: '100% 32px',
      };
    }
    return {};
  };

  return (
    <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-1.5">
            <PenTool className="w-3.5 h-3.5" />
            تخته هوشمند لمسی و چرک‌نویس تعاملی (HTML5 Canvas)
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            دفتر چرک‌نویس شطرنجی با قابلیت سنجاق سوال و رسم همزمان هوش مصنوعی
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleDrawAiHintOnCanvas}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 transition"
          >
            <Sparkles className="w-4 h-4" />
            {aiStampOnCanvas ? 'بروزرسانی سرنخ روی تخته' : 'درج سرنخ AI روی تخته'}
          </button>
          <button
            onClick={() => {
              setShowAiSolution((prev) => !prev);
              addXp(5);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 transition"
          >
            <Eye className="w-4 h-4" />
            {showAiSolution ? 'بستن راه‌حل گام‌به‌گام' : 'مقایسه با راه‌حل گام‌به‌گام AI'}
          </button>
        </div>
      </div>

      {/* Pinned Question Selector Bar */}
      {currentExercise && (
        <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
              <Pin className="w-4 h-4" />
              <span>سوال سنجاق‌شده بالای چرک‌نویس:</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {exercises.map((ex, idx) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setPinnedExerciseIndex(idx);
                    setShowAiSolution(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    pinnedExerciseIndex === idx
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  سوال {idx + 1} (ص {ex.pageNumber})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center bg-white dark:bg-slate-900 rounded-xl p-3 border border-indigo-500/15">
            <div className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                [{currentExercise.sourceLabel}]:{' '}
              </span>
              {currentExercise.questionText}
            </div>
            <div className="text-center bg-slate-50 dark:bg-slate-800/70 rounded-lg p-2">
              <MathRenderer latex={currentExercise.questionLatex} block />
            </div>
          </div>
        </div>
      )}

      {/* Drawing Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700">
        {/* Tool Modes */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setToolMode('pen')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              toolMode === 'pen'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            قلم
          </button>
          <button
            onClick={() => setToolMode('highlighter')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              toolMode === 'highlighter'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" />
            ماژیک هایلایت
          </button>
          <button
            onClick={() => setToolMode('eraser')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              toolMode === 'eraser'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" />
            پاک‌کن
          </button>
        </div>

        {/* Pen Colors & Width */}
        <div className="flex flex-wrap items-center gap-2">
          {PEN_COLORS.map((color) => (
            <button
              key={color.id}
              onClick={() => {
                setPenColor(color.hex);
                if (toolMode === 'eraser') setToolMode('pen');
              }}
              title={color.label}
              className={`w-6 h-6 rounded-full border-2 transition ${
                penColor === color.hex && toolMode !== 'eraser'
                  ? 'scale-125 border-slate-900 dark:border-white shadow'
                  : 'border-transparent opacity-80'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}

          <select
            value={lineWidth}
            onChange={(e) => setLineWidth(Number(e.target.value))}
            className="px-2 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
          >
            <option value={2}>نوک ظریف (2px)</option>
            <option value={3}>نوک استاندارد (3px)</option>
            <option value={5}>نوک ضخیم (5px)</option>
          </select>
        </div>

        {/* Paper Style & Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() =>
              setPaperStyle((prev) =>
                prev === 'grid' ? 'lined' : prev === 'lined' ? 'blank' : 'grid'
              )
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
          >
            <Grid className="w-3.5 h-3.5" />
            کاغذ: {paperStyle === 'grid' ? 'شطرنجی' : paperStyle === 'lined' ? 'خط‌دار' : 'سفید'}
          </button>

          <button
            onClick={handleUndo}
            disabled={history.length <= 1}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 disabled:opacity-40"
          >
            <Undo2 className="w-3.5 h-3.5" />
            برگشت
          </button>

          <button
            onClick={handleClearCanvas}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400"
          >
            <Trash2 className="w-3.5 h-3.5" />
            پاکسازی کل تخته
          </button>

          <button
            onClick={handleDownloadCanvas}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          >
            <Download className="w-3.5 h-3.5" />
            ذخیره تصویر
          </button>
        </div>
      </div>

      {/* Touch Canvas Area */}
      <div
        className="relative rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden shadow-inner"
        style={getPaperBackgroundStyle()}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="w-full h-[380px] block cursor-crosshair"
        />
        <div className="pointer-events-none absolute bottom-2 left-3 text-[11px] text-slate-400 dark:text-slate-500 font-bold">
          ✍️ با انگشت یا قلم روی صفحه بنویسید (اسکرول صفحه داخل کادر تخته قفل شده است تا راحت بنویسید)
        </div>
      </div>

      {/* Side-by-Side AI Step-by-Step Comparison */}
      {showAiSolution && currentExercise && (
        <div className="rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-300">
              ✅ راه‌حل گام‌به‌گام هوش مصنوعی برای مقایسه با دست‌خط شما:
            </h4>
            <span className="text-xs font-bold text-slate-500">
              پاسخ نهایی: <MathRenderer latex={currentExercise.finalAnswerLatex} />
            </span>
          </div>
          <StepByStepMathResolver steps={currentExercise.steps} />
        </div>
      )}
    </div>
  );
};
