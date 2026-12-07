import React, { useState } from 'react';
import { Phase6NationalSampadHub } from './Phase6NationalSampadHub';
import { Phase7ProceduralAndAllChaptersHub } from './Phase7ProceduralAndAllChaptersHub';
import { Phase8FeynmanAndEscapeRoomHub } from './Phase8FeynmanAndEscapeRoomHub';
import { Phase9PlannerReportPwaHub } from './Phase9PlannerReportPwaHub';
import { Phase10CustomSolverAndTrapsHub } from './Phase10CustomSolverAndTrapsHub';

export const AdvancedPhasesContainer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activePhase, setActivePhase] = useState<number>(10);

  return (
    <div dir="rtl" className="w-full max-w-7xl mx-auto px-4 mt-4">
      <div className="bg-gradient-to-l from-indigo-900 via-slate-900 to-violet-900 text-white rounded-2xl p-4 shadow-lg border border-indigo-500/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold">
              بسته توسعه جامع (فاز ۶ تا ۱۷)
            </span>
            <h2 className="text-sm md:text-base font-extrabold">
              موتورهای پیشرفته نهایی، سمپاد، تولید سوال، فاینمن، برنامه‌ریز، حل‌کننده دلخواه و رادار تله‌ها
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition-all"
          >
            {isOpen ? '🔽 بستن پنل فازهای ۶ تا ۱۷' : '🔼 باز کردن پنل فازهای ۶ تا ۱۷'}
          </button>
        </div>

        {/* Phase Navigation Pills */}
        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-white/15">
          <button
            onClick={() => {
              setActivePhase(6);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 6
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۶: امتحان نهایی (بارم ۰.۲۵) و سمپاد
          </button>
          <button
            onClick={() => {
              setActivePhase(7);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 7
                ? 'bg-teal-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۷: تولید بی‌نهایت سوال پویا + ۸ فصل
          </button>
          <button
            onClick={() => {
              setActivePhase(8);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 8
                ? 'bg-orange-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۸: یادگیری معکوس فاینمن + اتاق فرار
          </button>
          <button
            onClick={() => {
              setActivePhase(9);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 9
                ? 'bg-cyan-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۹: برنامه‌ریز ۱۴ روزه + کارنامه والدین/دبیر + PWA
          </button>
          <button
            onClick={() => {
              setActivePhase(10);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 10
                ? 'bg-violet-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۰: حل‌کننده گام‌به‌گام عبارت دلخواه + رادار تله‌های امتحانی
          </button>
          <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 text-indigo-200 border border-white/10">
            ⏳ فاز ۱۱ (مرحله بعد): باشگاه المپیاد و کانگورو + شبیه‌ساز ریاضی در دنیای واقعی (STEM)
          </span>
        </div>
      </div>

      {isOpen && activePhase === 6 && <Phase6NationalSampadHub />}
      {isOpen && activePhase === 7 && <Phase7ProceduralAndAllChaptersHub />}
      {isOpen && activePhase === 8 && <Phase8FeynmanAndEscapeRoomHub />}
      {isOpen && activePhase === 9 && <Phase9PlannerReportPwaHub />}
      {isOpen && activePhase === 10 && <Phase10CustomSolverAndTrapsHub />}
    </div>
  );
};
