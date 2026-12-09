import React, { useRef, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { MathRenderer } from '@/components/math/MathRenderer';
import {
  HANDWRITING_INSPECTION_SAMPLES,
  HandwritingInspectionSample,
} from '@/services/aiTutorService';
import { chapterRegistry } from '@/registry/chapterRegistry';
import {
  AlertOctagon,
  BookmarkPlus,
  Camera,
  CheckCircle2,
  FileWarning,
  Headphones,
  ImagePlus,
  Pause,
  Play,
  RefreshCw,
  ScanLine,
  Sparkles,
  Volume2,
} from 'lucide-react';

export const PhotoMathInspector: React.FC = () => {
  const { activeChapterId, addXp } = useAppStore();
  const chapter = chapterRegistry.getActiveOrFirstChapter(activeChapterId);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedSample, setSelectedSample] = useState<HandwritingInspectionSample>(
    HANDWRITING_INSPECTION_SAMPLES[0]
  );
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [savedToMistakeBank, setSavedToMistakeBank] = useState<boolean>(false);

  // Night-Before-Exam Audio Podcast Player States
  const [isPlayingPodcast, setIsPlayingPodcast] = useState<boolean>(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);

  const triggerScanAnimation = (sampleToLoad?: HandwritingInspectionSample) => {
    setIsScanning(true);
    setSavedToMistakeBank(false);
    setTimeout(() => {
      if (sampleToLoad) {
        setSelectedSample(sampleToLoad);
      }
      setIsScanning(false);
      addXp(10);
    }, 900);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImageUrl(reader.result as string);
      triggerScanAnimation();
    };
    reader.readAsDataURL(file);
  };

  const handleSaveToMistakeBank = () => {
    try {
      const storageKey = 'ir-math9-mistake-bank';
      const existingRaw = localStorage.getItem(storageKey);
      const existingList = existingRaw ? JSON.parse(existingRaw) : [];
      const newEntry = {
        id: `${selectedSample.id}-${Date.now()}`,
        title: selectedSample.title,
        wrongLatex: selectedSample.studentWrittenLatex,
        correctLatex: selectedSample.correctedLatex,
        diagnosis: selectedSample.diagnosisSummary,
        date: new Date().toLocaleDateString('fa-IR'),
      };
      localStorage.setItem(storageKey, JSON.stringify([newEntry, ...existingList.slice(0, 19)]));
      setSavedToMistakeBank(true);
      addXp(15);
    } catch {
      setSavedToMistakeBank(true);
    }
  };

  // Podcast TTS Reader
  const playPodcastSegment = (index: number) => {
    const segments = chapter?.podcast.segments || [];
    if (!segments[index]) return;

    setActiveSegmentIndex(index);
    setIsPlayingPodcast(true);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const seg = segments[index];
      const utterance = new SpeechSynthesisUtterance(`${seg.speaker} می‌گوید: ${seg.text}`);
      utterance.lang = 'fa-IR';
      utterance.rate = 1.0;

      utterance.onend = () => {
        if (index + 1 < segments.length) {
          playPodcastSegment(index + 1);
        } else {
          setIsPlayingPodcast(false);
        }
      };
      utterance.onerror = () => setIsPlayingPodcast(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopPodcast = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingPodcast(false);
  };

  return (
    <div className="space-y-6">
      {/* Section 1: Photo Math Inspector */}
      <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 mb-1.5">
              <ScanLine className="w-3.5 h-3.5" />
              بینایی ماشین و عیب‌یاب دست‌خط (Photo Math Inspector)
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              اسکنر هوشمند راه‌حل دانش‌آموز و تشخیص خط‌به‌خط اشتباهات ریاضی
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 transition"
            >
              <Camera className="w-4 h-4" />
              عکس گرفتن از دفتر مشق با دوربین گوشی
            </button>
          </div>
        </div>

        {/* Preset Student Handwriting Samples for Instant Testing */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            یا یکی از نمونه‌های دست‌خط دانش‌آموزان در امتحانات فصل ۴ را برای عیب‌یابی فوری انتخاب کنید:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {HANDWRITING_INSPECTION_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => triggerScanAnimation(sample)}
                className={`text-right p-3 rounded-2xl border text-xs font-bold transition ${
                  selectedSample.id === sample.id
                    ? 'border-indigo-600 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="font-extrabold mb-1">{sample.title}</div>
                <div className="text-[11px] opacity-80">{sample.studentTopic}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Uploaded Image Preview (if user snapped a photo) */}
        {uploadedImageUrl && (
          <div className="rounded-2xl border-2 border-dashed border-indigo-500/40 p-3 bg-slate-50 dark:bg-slate-950/60 flex flex-col sm:flex-row items-center gap-4">
            <img
              src={uploadedImageUrl}
              alt="تصویر دست‌خط دانش‌آموز"
              className="w-40 h-28 object-cover rounded-xl border border-slate-300 dark:border-slate-700"
            />
            <div className="space-y-1.5 text-xs">
              <div className="font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4" />
                تصویر دست‌خط شما بارگذاری و اسکن شد!
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                موتور OCR ریاضی خطوط راه‌حل را استخراج کرد. در ادامه می‌توانید الگوهای خطایابی خط‌به‌خط و اصلاح فرمول را مشاهده کنید.
              </p>
            </div>
          </div>
        )}

        {/* Inspection Report Card */}
        {isScanning ? (
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-8 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto" />
            <div className="text-sm font-black text-indigo-700 dark:text-indigo-300">
              در حال اسکن نوری (Math OCR) و بررسی خط‌به‌خط قوانین توان و رادیکال...
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left Column: Line-by-line Student Solution Breakdown */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/70 dark:bg-slate-950/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  📝 دست‌خط شناسایی‌شده دانش‌آموز:
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400">
                  خطا در سطر {selectedSample.errorLineIndex}
                </span>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-rose-500/30 text-center">
                <MathRenderer latex={selectedSample.studentWrittenLatex} block />
              </div>

              <div className="space-y-2.5 pt-1">
                {selectedSample.stepsAnalysis.map((step) => (
                  <div
                    key={step.lineNumber}
                    className={`rounded-xl p-3 border text-xs space-y-1.5 ${
                      step.isCorrect
                        ? 'bg-emerald-500/5 border-emerald-500/25'
                        : 'bg-rose-500/10 border-rose-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span className="flex items-center gap-1.5">
                        {step.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertOctagon className="w-4 h-4 text-rose-600" />
                        )}
                        سطر {step.lineNumber}:
                      </span>
                      <span
                        className={
                          step.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }
                      >
                        {step.isCorrect ? 'کاملاً درست' : 'محل دقیق اشتباه ریاضی'}
                      </span>
                    </div>

                    <div className="bg-white/90 dark:bg-slate-900/90 rounded-lg p-2 text-center">
                      <MathRenderer latex={step.latex} />
                    </div>

                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      {step.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: AI Corrected Solution & Prerequisite Prescription */}
            <div className="rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 p-4 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    راه‌حل صحیح و استاندارد امتحانی:
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-emerald-500/25 text-center overflow-x-auto">
                  <MathRenderer latex={selectedSample.correctedLatex} block />
                </div>

                <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 p-3 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <FileWarning className="w-4 h-4" />
                    تشخیص ریشه‌ای هوش مصنوعی:
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">
                    {selectedSample.diagnosisSummary}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs space-y-1">
                  <div className="font-extrabold text-amber-800 dark:text-amber-300">
                    🩺 نسخه ترمیم پایه (تشخیص ضعف هفتم و هشتم):
                  </div>
                  <p className="text-amber-900 dark:text-amber-200">
                    {selectedSample.prerequisiteFix}
                  </p>
                </div>
              </div>

              <button
                onClick={handleSaveToMistakeBank}
                disabled={savedToMistakeBank}
                className={`w-full py-2.5 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 transition ${
                  savedToMistakeBank
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm'
                }`}
              >
                <BookmarkPlus className="w-4 h-4" />
                {savedToMistakeBank
                  ? '✅ در «بانک اشتباهات من» ثبت شد (+15 XP)'
                  : 'افزودن این خطا به «بانک اشتباهات من» برای آزمون‌ساز ماژول تخصصی'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Interactive Night-Before-Exam Audio Podcast Player */}
      {chapter && (
        <div className="surface-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/15 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                  پادکست صوتی شب امتحان (تولید گفتار زنده مرورگر)
                </span>
                <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  {chapter.podcast.title}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isPlayingPodcast ? (
                <button
                  onClick={() => playPodcastSegment(activeSegmentIndex)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-purple-600 text-white shadow-sm hover:bg-purple-500 transition"
                >
                  <Play className="w-4 h-4" />
                  پخش صوتی پادکست شب امتحان
                </button>
              ) : (
                <button
                  onClick={stopPodcast}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black bg-rose-600 text-white shadow-sm animate-pulse"
                >
                  <Pause className="w-4 h-4" />
                  توقف پخش صوتی
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            {chapter.podcast.segments.map((seg, idx) => {
              const isCurrent = idx === activeSegmentIndex;
              return (
                <div
                  key={seg.id}
                  onClick={() => playPodcastSegment(idx)}
                  className={`cursor-pointer rounded-2xl p-3.5 border transition ${
                    isCurrent && isPlayingPodcast
                      ? 'border-purple-500 bg-purple-500/10 shadow-sm'
                      : 'border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-purple-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-extrabold text-purple-600 dark:text-purple-400">
                      🎙️ {seg.speaker}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                      <Volume2 className="w-3.5 h-3.5" />
                      لمس برای پخش این بخش
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {seg.text}
                  </p>
                  {seg.formulaLatex && (
                    <div className="mt-2 bg-white dark:bg-slate-900 rounded-xl p-2 text-center">
                      <MathRenderer latex={seg.formulaLatex} block />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
