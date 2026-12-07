import React, { useState } from 'react';
import { Phase6NationalSampadHub } from './Phase6NationalSampadHub';
import { Phase7ProceduralAndAllChaptersHub } from './Phase7ProceduralAndAllChaptersHub';
import { Phase8FeynmanAndEscapeRoomHub } from './Phase8FeynmanAndEscapeRoomHub';
import { Phase9PlannerReportPwaHub } from './Phase9PlannerReportPwaHub';
import { Phase10CustomSolverAndTrapsHub } from './Phase10CustomSolverAndTrapsHub';
import { Phase11OlympiadAndStemHub } from './Phase11OlympiadAndStemHub';
import { Phase12MentalMathAndCreatorHub } from './Phase12MentalMathAndCreatorHub';
import { Phase13Grade10BridgeAndCounselorHub } from './Phase13Grade10BridgeAndCounselorHub';
import { Phase14GeometricProofAndVisualsHub } from './Phase14GeometricProofAndVisualsHub';
import { Phase15WordProblemAndWhatIfHub } from './Phase15WordProblemAndWhatIfHub';
import { Phase16VisualFocusAndGhostRaceHub } from './Phase16VisualFocusAndGhostRaceHub';
import { Phase17DictionaryAndCheatSheetHub } from './Phase17DictionaryAndCheatSheetHub';

export const AdvancedPhasesContainer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activePhase, setActivePhase] = useState<number>(17);

  return (
    <div dir="rtl" className="w-full max-w-7xl mx-auto px-4 mt-4">
      <div className="bg-gradient-to-l from-indigo-950 via-slate-900 to-emerald-950 text-white rounded-2xl p-4 shadow-lg border border-amber-400/40">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold">
              🎉 تمامی ۱۷ فاز فعال شدند (نسخه جامع بی‌رقیب ریاضی نهم)
            </span>
            <h2 className="text-sm md:text-base font-extrabold">
              مجموعه کامل موتورهای امتحان نهایی، سمپاد، سوال پویا، فاینمن، برنامه‌ریز، حل‌کننده دلخواه، المپیاد، محاسبات ذهنی، پل دهم، اثبات هندسی، مترجم کلامی، ضدِ بی‌دقتی و تقلب‌نامه
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition-all"
          >
            {isOpen ? '🔽 بستن پنل فازهای ۶ تا ۱۷' : '🔼 باز کردن پنل فازهای ۶ تا ۱۷'}
          </button>
        </div>

        {/* Phase Navigation Pills (All Phases 6 to 17 Active!) */}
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
            ✅ فاز ۶: امتحان نهایی و سمپاد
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
            ✅ فاز ۷: سوال پویا + ۸ فصل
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
            ✅ فاز ۸: فاینمن + اتاق فرار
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
            ✅ فاز ۹: برنامه‌ریز ۱۴ روزه + کارنامه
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
            ✅ فاز ۱۰: حل‌کننده دلخواه + رادار تله‌ها
          </button>
          <button
            onClick={() => {
              setActivePhase(11);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 11
                ? 'bg-emerald-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۱: المپیاد و کانگورو + STEM
          </button>
          <button
            onClick={() => {
              setActivePhase(12);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 12
                ? 'bg-fuchsia-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۲: محاسبات ذهنی + طراح سوال شو
          </button>
          <button
            onClick={() => {
              setActivePhase(13);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 13
                ? 'bg-blue-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۳: پل نهم به دهم و کنکور + هدایت تحصیلی
          </button>
          <button
            onClick={() => {
              setActivePhase(14);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 14
                ? 'bg-lime-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۴: پازل اثبات هندسی + اثبات بصری
          </button>
          <button
            onClick={() => {
              setActivePhase(15);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 15
                ? 'bg-sky-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۵: مترجم کلامی + آزمایشگاه What-If
          </button>
          <button
            onClick={() => {
              setActivePhase(16);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 16
                ? 'bg-rose-400 text-slate-950 shadow'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            ✅ فاز ۱۶: ضدِ خطای دید + مسابقه با سایه (Ghost)
          </button>
          <button
            onClick={() => {
              setActivePhase(17);
              setIsOpen(true);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activePhase === 17
                ? 'bg-yellow-300 text-slate-950 shadow ring-2 ring-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            🏆 فاز ۱۷: تقلب‌نامه هوشمند شب امتحان + دیکشنری نمادها + «اشتباه نگیرید!»
          </button>
        </div>
      </div>

      {isOpen && activePhase === 6 && <Phase6NationalSampadHub />}
      {isOpen && activePhase === 7 && <Phase7ProceduralAndAllChaptersHub />}
      {isOpen && activePhase === 8 && <Phase8FeynmanAndEscapeRoomHub />}
      {isOpen && activePhase === 9 && <Phase9PlannerReportPwaHub />}
      {isOpen && activePhase === 10 && <Phase10CustomSolverAndTrapsHub />}
      {isOpen && activePhase === 11 && <Phase11OlympiadAndStemHub />}
      {isOpen && activePhase === 12 && <Phase12MentalMathAndCreatorHub />}
      {isOpen && activePhase === 13 && <Phase13Grade10BridgeAndCounselorHub />}
      {isOpen && activePhase === 14 && <Phase14GeometricProofAndVisualsHub />}
      {isOpen && activePhase === 15 && <Phase15WordProblemAndWhatIfHub />}
      {isOpen && activePhase === 16 && <Phase16VisualFocusAndGhostRaceHub />}
      {isOpen && activePhase === 17 && <Phase17DictionaryAndCheatSheetHub />}
    </div>
  );
};
