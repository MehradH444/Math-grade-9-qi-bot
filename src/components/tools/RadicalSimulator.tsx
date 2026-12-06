import React, { useState } from 'react';
import { MathRenderer } from '@/components/math/MathRenderer';
import { useAppStore } from '@/store/useAppStore';
import {
  CheckCircle2,
  Compass,
  Info,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
} from 'lucide-react';

interface RadicalPreset {
  id: string;
  label: string;
  latex: string;
  startPoint: number;
  baseLeg: number;
  heightLeg: number;
  direction: 1 | -1;
  examNote: string;
}

const RADICAL_PRESETS: RadicalPreset[] = [
  {
    id: 'sqrt2',
    label: '√2 روی محور',
    latex: '\\sqrt{2} = \\sqrt{1^2 + 1^2} \\approx 1.414',
    startPoint: 0,
    baseLeg: 1,
    heightLeg: 1,
    direction: 1,
    examNote: 'از نقطه ۰، یک واحد به راست و یک واحد به بالا می‌رویم. وتر مثلث برابر رادیکال ۲ است.',
  },
  {
    id: 'sqrt5',
    label: '√5 روی محور',
    latex: '\\sqrt{5} = \\sqrt{2^2 + 1^2} \\approx 2.236',
    startPoint: 0,
    baseLeg: 2,
    heightLeg: 1,
    direction: 1,
    examNote: 'عدد ۵ را به صورت مجموع دو مجذور کامل (۴ + ۱) می‌نویسیم؛ یعنی ضلع افقی ۲ و ضلع عمودی ۱.',
  },
  {
    id: 'sqrt10',
    label: '√10 روی محور',
    latex: '\\sqrt{10} = \\sqrt{3^2 + 1^2} \\approx 3.162',
    startPoint: 0,
    baseLeg: 3,
    heightLeg: 1,
    direction: 1,
    examNote: '۱۰ برابر است با ۳ به توان ۲ به علاوه ۱ به توان ۲؛ پس ضلع افقی ۳ و ضلع عمودی ۱ واحد است.',
  },
  {
    id: 'sqrt13',
    label: '√13 روی محور',
    latex: '\\sqrt{13} = \\sqrt{3^2 + 2^2} \\approx 3.605',
    startPoint: 0,
    baseLeg: 3,
    heightLeg: 2,
    direction: 1,
    examNote: '۱۳ برابر است با ۹ + ۴؛ بنابراین مثلث قائم‌الزاویه‌ای با اضلاع ۳ و ۲ می‌سازیم.',
  },
  {
    id: 'minus-sqrt2',
    label: '-√2 (سمت چپ)',
    latex: '-\\sqrt{2} = 0 - \\sqrt{1^2 + 1^2} \\approx -1.414',
    startPoint: 0,
    baseLeg: 1,
    heightLeg: 1,
    direction: -1,
    examNote: 'چون علامت پشت رادیکال منفی است، از نقطه ۰ به سمت چپ محور حرکت می‌کنیم و کمان پرگار را به چپ می‌زنیم.',
  },
  {
    id: 'shifted-1-plus-sqrt2',
    label: '1 + √2 (شروع از ۱)',
    latex: '1 + \\sqrt{2} = 1 + \\sqrt{1^2 + 1^2} \\approx 2.414',
    startPoint: 1,
    baseLeg: 1,
    heightLeg: 1,
    direction: 1,
    examNote: 'تله امتحانی! وقتی عددی با رادیکال جمع می‌شود (مثل ۱ + رادیکال ۲)، سوزن پرگار و نقطه شروع مثلث باید روی عدد ۱ باشد، نه صفر!',
  },
  {
    id: 'shifted-2-minus-sqrt5',
    label: '2 - √5 (شروع از ۲ به چپ)',
    latex: '2 - \\sqrt{5} = 2 - \\sqrt{2^2 + 1^2} \\approx -0.236',
    startPoint: 2,
    baseLeg: 2,
    heightLeg: 1,
    direction: -1,
    examNote: 'سوزن پرگار را روی عدد ۲ می‌گذاریم، ۲ واحد به چپ و ۱ واحد بالا می‌رویم و کمان را به سمت چپ محور می‌زنیم.',
  },
];

export const RadicalSimulator: React.FC = () => {
  const { addXp } = useAppStore();

  const [activeView, setActiveView] = useState<'numberLine' | 'spiral'>('numberLine');
  const [startPoint, setStartPoint] = useState<number>(0);
  const [baseLeg, setBaseLeg] = useState<number>(2);
  const [heightLeg, setHeightLeg] = useState<number>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showCompassArc, setShowCompassArc] = useState<boolean>(true);
  const [spiralSteps, setSpiralSteps] = useState<number>(6);

  const radicand = baseLeg * baseLeg + heightLeg * heightLeg;
  const radius = Math.sqrt(radicand);
  const targetPoint = startPoint + direction * radius;

  const applyPreset = (preset: RadicalPreset) => {
    setStartPoint(preset.startPoint);
    setBaseLeg(preset.baseLeg);
    setHeightLeg(preset.heightLeg);
    setDirection(preset.direction);
    setShowCompassArc(true);
    addXp(5);
  };

  // SVG Coordinate Mapping for Number Line (-4 to +6)
  const svgWidth = 760;
  const svgHeight = 290;
  const axisY = 215;
  const minUnit = -4;
  const maxUnit = 6;
  const unitPixels = svgWidth / (maxUnit - minUnit + 1); // ~69px per unit

  const toSvgX = (unitVal: number) => (unitVal - minUnit + 0.5) * unitPixels;
  const toSvgY = (unitHeight: number) => axisY - unitHeight * unitPixels;

  const startX = toSvgX(startPoint);
  const baseEndX = toSvgX(startPoint + direction * baseLeg);
  const topVertexX = baseEndX;
  const topVertexY = toSvgY(heightLeg);
  const finalArcX = toSvgX(targetPoint);

  // SVG Arc Path from (topVertexX, topVertexY) to (finalArcX, axisY)
  const rPx = radius * unitPixels;
  const sweepFlag = direction === 1 ? 1 : 0;
  const arcPath = `M ${topVertexX} ${topVertexY} A ${rPx} ${rPx} 0 0 ${sweepFlag} ${finalArcX} ${axisY}`;

  // Formula string for current custom setup
  const signChar = direction === 1 ? '+' : '-';
  const dynamicLatex =
    startPoint === 0
      ? `${direction === -1 ? '-' : ''}\\sqrt{${baseLeg}^2 + ${heightLeg}^2} = ${
          direction === -1 ? '-' : ''
        }\\sqrt{${radicand}} \\approx ${targetPoint.toFixed(3)}`
      : `${startPoint} ${signChar} \\sqrt{${baseLeg}^2 + ${heightLeg}^2} = ${startPoint} ${signChar} \\sqrt{${radicand}} \\approx ${targetPoint.toFixed(3)}`;

  // Build Pythagorean Spiral triangles (sqrt(2) up to sqrt(n+1))
  const buildSpiralTriangles = (count: number) => {
    const centerX = 350;
    const centerY = 175;
    const scale = 44;

    const triangles: {
      index: number;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      x3: number;
      y3: number;
      radicandVal: number;
    }[] = [];

    let currentAngle = 0;
    for (let k = 1; k <= count; k++) {
      const r1 = Math.sqrt(k);
      const x2 = centerX + r1 * scale * Math.cos(currentAngle);
      const y2 = centerY - r1 * scale * Math.sin(currentAngle);

      const deltaAngle = Math.atan(1 / r1);
      const nextAngle = currentAngle + deltaAngle;
      const r2 = Math.sqrt(k + 1);

      const x3 = centerX + r2 * scale * Math.cos(nextAngle);
      const y3 = centerY - r2 * scale * Math.sin(nextAngle);

      triangles.push({
        index: k,
        x1: centerX,
        y1: centerY,
        x2,
        y2,
        x3,
        y3,
        radicandVal: k + 1,
      });

      currentAngle = nextAngle;
    }
    return triangles;
  };

  const spiralTriangles = buildSpiralTriangles(spiralSteps);

  return (
    <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-1.5">
            <Compass className="w-3.5 h-3.5" />
            آزمایشگاه هندسه و اعداد گنگ (فصل ۴)
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            شبیه‌ساز نمایش رادیکال‌ها روی محور اعداد و حلزون فیثاغورث
          </h3>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-bold">
          <button
            onClick={() => setActiveView('numberLine')}
            className={`px-3.5 py-1.5 rounded-xl transition ${
              activeView === 'numberLine'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            📏 محور اعداد و کمان پرگار
          </button>
          <button
            onClick={() => setActiveView('spiral')}
            className={`px-3.5 py-1.5 rounded-xl transition ${
              activeView === 'spiral'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            🐚 حلزون رادیکالی فیثاغورث
          </button>
        </div>
      </div>

      {activeView === 'numberLine' ? (
        <div className="space-y-5">
          {/* Exam Preset Buttons */}
          <div>
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              سوالات پرتکرار امتحانی (روی هر کدام بزنید تا رسم پرگار را ببینید):
            </div>
            <div className="flex flex-wrap gap-2">
              {RADICAL_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="rounded-2xl border-2 border-indigo-500/20 bg-slate-50 dark:bg-slate-950 p-3 overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full min-w-[580px] h-auto select-none"
            >
              {/* Grid lines */}
              {Array.from({ length: maxUnit - minUnit + 1 }, (_, i) => minUnit + i).map((u) => {
                const x = toSvgX(u);
                return (
                  <g key={u}>
                    <line
                      x1={x}
                      y1={25}
                      x2={x}
                      y2={axisY + 15}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  </g>
                );
              })}

              {[1, 2, 3].map((h) => (
                <line
                  key={h}
                  x1={20}
                  y1={toSvgY(h)}
                  x2={svgWidth - 20}
                  y2={toSvgY(h)}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ))}

              {/* Main Number Line Axis */}
              <line
                x1={20}
                y1={axisY}
                x2={svgWidth - 20}
                y2={axisY}
                stroke="currentColor"
                className="text-slate-700 dark:text-slate-300"
                strokeWidth="2.5"
              />

              {/* Tick marks & numbers */}
              {Array.from({ length: maxUnit - minUnit + 1 }, (_, i) => minUnit + i).map((u) => {
                const x = toSvgX(u);
                return (
                  <g key={u}>
                    <line
                      x1={x}
                      y1={axisY - 6}
                      x2={x}
                      y2={axisY + 6}
                      stroke="currentColor"
                      className="text-slate-800 dark:text-slate-200"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={axisY + 24}
                      textAnchor="middle"
                      className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold"
                    >
                      {u}
                    </text>
                  </g>
                );
              })}

              {/* Right Triangle Polygon */}
              <polygon
                points={`${startX},${axisY} ${baseEndX},${axisY} ${topVertexX},${topVertexY}`}
                fill="rgba(79, 70, 229, 0.14)"
                stroke="#4f46e5"
                strokeWidth="2.5"
              />

              {/* Right-angle square marker */}
              <rect
                x={direction === 1 ? baseEndX - 12 : baseEndX}
                y={axisY - 12}
                width={12}
                height={12}
                fill="none"
                stroke="#4f46e5"
                strokeWidth="1.5"
              />

              {/* Compass Arc */}
              {showCompassArc && (
                <path
                  d={arcPath}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
              )}

              {/* Start Point (Needle of Compass) */}
              <circle cx={startX} cy={axisY} r={5.5} fill="#4f46e5" />
              <text
                x={startX}
                y={axisY + 42}
                textAnchor="middle"
                className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-extrabold"
              >
                سوزن پرگار ({startPoint})
              </text>

              {/* Top Vertex Point */}
              <circle cx={topVertexX} cy={topVertexY} r={5} fill="#10b981" />
              <text
                x={topVertexX}
                y={topVertexY - 10}
                textAnchor="middle"
                className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-extrabold"
              >
                وتر = √{radicand}
              </text>

              {/* Final Radical Point on Number Line */}
              <circle cx={finalArcX} cy={axisY} r={6.5} fill="#e11d48" />
              <text
                x={finalArcX}
                y={axisY - 14}
                textAnchor="middle"
                className="fill-rose-600 dark:fill-rose-400 text-[12px] font-black"
              >
                {startPoint === 0
                  ? `${direction === -1 ? '-' : ''}√${radicand}`
                  : `${startPoint}${signChar}√${radicand}`}
              </text>
            </svg>
          </div>

          {/* Controls & Live Formula */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/60 dark:bg-slate-800/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" />
                  تنظیم دستی مثلث قائم‌الزاویه:
                </span>
                <button
                  onClick={() => setShowCompassArc((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300"
                >
                  <Play className="w-3.5 h-3.5" />
                  {showCompassArc ? 'پنهان کردن کمان پرگار' : 'رسم کمان پرگار'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold mb-1">نقطه شروع (سوزن):</label>
                  <select
                    value={startPoint}
                    onChange={(e) => setStartPoint(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    {[-2, -1, 0, 1, 2].map((val) => (
                      <option key={val} value={val}>
                        عدد {val}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold mb-1">ضلع افقی (a):</label>
                  <select
                    value={baseLeg}
                    onChange={(e) => setBaseLeg(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    {[1, 2, 3].map((val) => (
                      <option key={val} value={val}>
                        {val} واحد
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold mb-1">ضلع عمودی (b):</label>
                  <select
                    value={heightLeg}
                    onChange={(e) => setHeightLeg(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    {[1, 2, 3].map((val) => (
                      <option key={val} value={val}>
                        {val} واحد
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold mb-1">جهت کمان:</label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(Number(e.target.value) as 1 | -1)}
                    className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    <option value={1}>به راست (+)</option>
                    <option value={-1}>به چپ (-)</option>
                  </select>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-indigo-500/20 text-center">
                <MathRenderer latex={dynamicLatex} block />
              </div>
            </div>

            {/* Step-by-Step Exam Rubric Guide */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2.5">
              <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <Info className="w-4 h-4" />
                فرمول گرفتن نمره کامل در امتحان نهایی نهم (۴ گام):
              </div>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>گام ۱ (تجزیه فیثاغورث):</strong> عدد زیر رادیکال ({radicand}) را به صورت مجموع دو مربع کامل بنویسید: ${baseLeg}^2 + {heightLeg}^2 = {radicand}$.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>گام ۲ (نقطه شروع):</strong> از نقطه <strong>{startPoint}</strong> روی محور، به اندازه <strong>{baseLeg} واحد</strong> به سمت{' '}
                    <strong>{direction === 1 ? 'راست' : 'چپ'}</strong> حرکت کنید.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>گام ۳ (رسم عمود و وتر):</strong> به اندازه <strong>{heightLeg} واحد</strong> عمود بالا بروید و وتر را به نقطه شروع ({startPoint}) وصل کنید.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>گام ۴ (زدن کمان پرگار):</strong> سوزن پرگار را روی <strong>{startPoint}</strong> بگذارید، به اندازه وتر باز کنید و کمان را به سمت{' '}
                    <strong>{direction === 1 ? 'راست' : 'چپ'}</strong> روی محور بزنید تا نقطه دقیق <strong>{targetPoint.toFixed(2)}</strong> مشخص شود.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* Pythagorean Spiral Mode */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs sm:text-sm font-bold">
              تعداد مراحل حلزون فیثاغورث: تا{' '}
              <span className="text-indigo-600 dark:text-indigo-400 font-black">
                √{spiralSteps + 1}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1}
                max={15}
                value={spiralSteps}
                onChange={(e) => setSpiralSteps(Number(e.target.value))}
                className="w-36 sm:w-48 accent-indigo-600"
              />
              <button
                onClick={() => setSpiralSteps(6)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                بازنشانی
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 overflow-x-auto">
            <svg viewBox="0 0 700 350" className="w-full min-w-[500px] h-auto">
              {spiralTriangles.map((tri) => (
                <g key={tri.index}>
                  <polygon
                    points={`${tri.x1},${tri.y1} ${tri.x2},${tri.y2} ${tri.x3},${tri.y3}`}
                    fill={`hsla(${(tri.index * 28) % 360}, 80%, 60%, 0.18)`}
                    stroke={`hsl(${(tri.index * 28) % 360}, 75%, 48%)`}
                    strokeWidth="2"
                  />
                  <circle
                    cx={tri.x3}
                    cy={tri.y3}
                    r={4}
                    fill={`hsl(${(tri.index * 28) % 360}, 75%, 45%)`}
                  />
                  <text
                    x={tri.x3 + (tri.x3 - tri.x1) * 0.14}
                    y={tri.y3 + (tri.y3 - tri.y1) * 0.14}
                    textAnchor="middle"
                    className="fill-slate-800 dark:fill-slate-200 text-[11px] font-extrabold"
                  >
                    √{tri.radicandVal}
                  </text>
                </g>
              ))}
              <circle cx={350} cy={175} r={5} fill="#4f46e5" />
            </svg>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 bg-indigo-500/10 border border-indigo-500/20 p-3.5 rounded-2xl">
            💡 <strong>نکته کتاب درسی (صفحه ۷۰):</strong> در حلزون فیثاغورث، وتر هر مثلث قائم‌الزاویه به عنوان ضلع مثلث بعدی استفاده می‌شود و ضلع عمود بر آن همیشه برابر با ۱ واحد است؛ بنابراین به ترتیب اعداد{' '}
            <MathRenderer latex="\sqrt{2}, \sqrt{3}, \sqrt{4}=2, \sqrt{5}, \dots" /> ساخته می‌شوند.
          </div>
        </div>
      )}
    </div>
  );
};
