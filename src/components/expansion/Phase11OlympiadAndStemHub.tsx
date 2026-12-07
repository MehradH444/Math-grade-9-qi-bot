import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface OlympiadProblem {
  id: number;
  competition: 'المپیاد ریاضی نوجوانان' | 'مسابقه بین‌المللی کانگورو';
  topic: string;
  difficultyStars: number;
  promptText: string;
  promptLatex: string;
  options: { id: number; latex: string; trapExplanation?: string }[];
  correctOptionId: number;
  strategicHints: string[];
  proofStepsLatex: string[];
  olympiadInsight: string;
}

const OLYMPIAD_PROBLEMS: OlympiadProblem[] = [
  {
    id: 1,
    competition: 'المپیاد ریاضی نوجوانان',
    topic: 'مقایسه اعداد توانی غول‌پیکر بدون ماشین‌حساب',
    difficultyStars: 4,
    promptText: 'کدام‌یک از سه عدد توانی زیر از بقیه بزرگ‌تر است و ترتیب درست آن‌ها کدام گزینه است؟',
    promptLatex: 'A = 2^{300} \\quad , \\quad B = 3^{200} \\quad , \\quad C = 5^{100}',
    options: [
      { id: 1, latex: 'A > B > C', trapExplanation: 'تله: نگاه کردن صرف به بزرگی توان (۳۰۰) بدون هم‌توان کردن پایه‌ها.' },
      { id: 2, latex: 'B > A > C' },
      { id: 3, latex: 'C > B > A', trapExplanation: 'تله: نگاه کردن صرف به بزرگی پایه (۵) بدون توجه به توان.' },
      { id: 4, latex: 'A = B > C', trapExplanation: 'تله: فرض غلط 2^3 = 3^2.' }
    ],
    correctOptionId: 2,
    strategicHints: [
      'ایده ۱: وقتی توان‌ها مضرب عدد ۱۰۰ هستند (۳۰۰، ۲۰۰ و ۱۰۰)، بزرگ‌ترین مقسوم‌علیه مشترک توان‌ها یعنی ۱۰۰ را به عنوان توان بیرونی انتخاب کنید.',
      'ایده ۲: از قانون توانِ توان (a^m)^n = a^(m×n) استفاده کنید تا هر سه عدد به توان ۱۰۰ برسند.'
    ],
    proofStepsLatex: [
      'A = 2^{3 \\times 100} = (2^3)^{100} = 8^{100}',
      'B = 3^{2 \\times 100} = (3^2)^{100} = 9^{100} \\quad , \\quad C = 5^{100}',
      '9 > 8 > 5 \\implies 9^{100} > 8^{100} > 5^{100} \\implies B > A > C'
    ],
    olympiadInsight: 'تکنیک المپیادی هم‌توان‌سازی: برای مقایسه a^m و b^n با توان‌های بزرگ، توان‌ها را به صورت مضربی از ب.م.م آن‌ها، یعنی gcd(m,n)، بازنویسی کنید.'
  },
  {
    id: 2,
    competition: 'مسابقه بین‌المللی کانگورو',
    topic: 'آبنشار رادیکال‌های تو در تو (Nested Radicals)',
    difficultyStars: 3,
    promptText: 'حاصل عبارت رادیکالی تو در توی زیر برابر با کدام عدد صحیح است؟',
    promptLatex: 'K = \\sqrt{11 + \\sqrt{21 + \\sqrt{13 + \\sqrt{9}}}}',
    options: [
      { id: 1, latex: '3', trapExplanation: 'تله: متوقف شدن در لایه دوم (جذر ۱۶ برابر ۴ است نه ۳).' },
      { id: 2, latex: '4' },
      { id: 3, latex: '5', trapExplanation: 'تله: اشتباه در جمع 21 + 4 = 25.' },
      { id: 4, latex: '6', trapExplanation: 'تله: جمع کردن ۱۱ با ۲۵ بدون جذر گرفتن از ۲۵.' }
    ],
    correctOptionId: 2,
    strategicHints: [
      'ایده ۱: در رادیکال‌های تو در تو، همیشه از «داخلی‌ترین رادیکال» (سمت راست‌ترین بخش زیر رادیکال) شروع به باز کردن کنید.',
      'ایده ۲: در هر مرحله یک مربع کامل ساخته می‌شود: ابتدا √9 = 3، سپس 13 + 3 = 16 و همین‌طور به بیرون بیایید.'
    ],
    proofStepsLatex: [
      '\\sqrt{9} = 3 \\implies \\sqrt{13 + 3} = \\sqrt{16} = 4',
      '\\sqrt{21 + 4} = \\sqrt{25} = 5',
      'K = \\sqrt{11 + 5} = \\sqrt{16} = 4'
    ],
    olympiadInsight: 'در سوالات کانگورو، رادیکال‌های تو در تو مانند پیاز از هسته مرکزی به سمت بیرون لایه‌لایه به مربع کامل تبدیل می‌شوند.'
  },
  {
    id: 3,
    competition: 'المپیاد ریاضی نوجوانان',
    topic: 'زنجیره اتحاد مربع کامل برای توان‌های چهارم معکوس',
    difficultyStars: 5,
    promptText: 'اگر مجموع عددی غیرصفر با معکوس خودش برابر ۳ باشد، مجموع توان چهارم آن عدد با معکوس توان چهارمش چند است؟',
    promptLatex: 'x + \\frac{1}{x} = 3 \\implies x^4 + \\frac{1}{x^4} = ?',
    options: [
      { id: 1, latex: '81', trapExplanation: 'تله: به توان ۴ رساندن مستقیم عدد ۳ (3^4 = 81) بدون در نظر گرفتن جملات وسط اتحاد!' },
      { id: 2, latex: '49', trapExplanation: 'تله: فراموش کردن کم کردن عدد ۲ در مرحله دوم توان‌رسانی (7^2 = 49).' },
      { id: 3, latex: '47' },
      { id: 4, latex: '79', trapExplanation: 'تله: کم کردن فقط یک واحد ۲ از ۸۱.' }
    ],
    correctOptionId: 3,
    strategicHints: [
      'ایده ۱: اگر دو طرف رابطه x + 1/x = 3 را به توان ۲ برسانید، حاصل‌ضرب دو جمله در عبارت 2(x)(1/x) برابر با عدد ثابت ۲ می‌شود!',
      'ایده ۲: ابتدا x^2 + 1/x^2 را پیدا کنید و سپس نتیجه را یک بار دیگر به توان ۲ برسانید تا x^4 + 1/x^4 ساخته شود.'
    ],
    proofStepsLatex: [
      '\\left(x + \\frac{1}{x}\\right)^2 = 3^2 \\implies x^2 + 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 9 \\implies x^2 + \\frac{1}{x^2} = 9 - 2 = 7',
      '\\left(x^2 + \\frac{1}{x^2}\\right)^2 = 7^2 \\implies x^4 + 2(x^2)\\left(\\frac{1}{x^2}\\right) + \\frac{1}{x^4} = 49',
      'x^4 + \\frac{1}{x^4} = 49 - 2 = 47'
    ],
    olympiadInsight: 'فرمول بازگشتی طلایی المپیاد: اگر x + 1/x = k باشد، آنگاه x^2 + 1/x^2 = k^2 - 2 و x^4 + 1/x^4 = (k^2 - 2)^2 - 2 است.'
  },
  {
    id: 4,
    competition: 'مسابقه بین‌المللی کانگورو',
    topic: 'تناوب رقم یکان در توان‌های بسیار بزرگ',
    difficultyStars: 4,
    promptText: 'رقم یکانِ عدد حاصل از مجموع دو عبارت توانی زیر کدام است؟',
    promptLatex: 'U = 7^{2025} + 3^{2024}',
    options: [
      { id: 1, latex: '0', trapExplanation: 'تله: فرض اینکه یکان هر دو عدد برابر ۷ و ۳ است (7+3=10).' },
      { id: 2, latex: '8' },
      { id: 3, latex: '6', trapExplanation: 'تله: اشتباه در باقی‌مانده تقسیم توان بر دوره تناوب ۴.' },
      { id: 4, latex: '4', trapExplanation: 'تله: در نظر گرفتن 3^4 با یکان ۳ به جای ۱.' }
    ],
    correctOptionId: 2,
    strategicHints: [
      'ایده ۱: رقم یکان توان‌های عدد ۷ به صورت دوره‌ای هر ۴ مرحله تکرار می‌شود: 7^1→7, 7^2→9, 7^3→3, 7^4→1.',
      'ایده ۲: باقی‌مانده تقسیم توان (۲۰۲۵ و ۲۰۲۴) بر عدد ۴ را حساب کنید تا جایگاه هر کدام در چرخه ۴ تایی مشخص شود.'
    ],
    proofStepsLatex: [
      '2025 = 4 \\times 506 + 1 \\implies \\text{Ones}(7^{2025}) = \\text{Ones}(7^1) = 7',
      '2024 = 4 \\times 506 + 0 \\implies \\text{Ones}(3^{2024}) = \\text{Ones}(3^4) = 1',
      '\\text{Ones}(U) = \\text{Ones}(7 + 1) = 8'
    ],
    olympiadInsight: 'دوره تناوب رقم یکان هر رقم در مبنای ۱۰ حداکثر ۴ است؛ بنابراین باقی‌مانده توان بر ۴ کلید حل تمام سوالات رقم یکان است.'
  },
  {
    id: 5,
    competition: 'المپیاد ریاضی نوجوانان',
    topic: 'مهندسی معکوس مجموعه‌های توانی (فصل ۱ و ۴)',
    difficultyStars: 4,
    promptText: 'مجموعه A دارای m عضو و مجموعه B دارای n عضو است. اگر تعداد زیرمجموعه‌های A به علاوه تعداد زیرمجموعه‌های B برابر با ۱۶۰ باشد، تعداد اعضای مجموعه (A ∪ B) حداکثر چند عضو می‌تواند باشد؟',
    promptLatex: '2^m + 2^n = 160 \\implies \\max n(A \\cup B) = m + n = ?',
    options: [
      { id: 1, latex: '12' },
      { id: 2, latex: '10', trapExplanation: 'تله: حدس زدن 2^5 + 2^5 بدون چک کردن مجموع ۱۶۰.' },
      { id: 3, latex: '13', trapExplanation: 'تله: خطا در تجزیه ۱۶۰ به مجموع دو توان از عدد ۲.' },
      { id: 4, latex: '11', trapExplanation: 'تله: اشتباه در توان 2^7 = 128 و 2^5 = 32.' }
    ],
    correctOptionId: 1,
    strategicHints: [
      'ایده ۱: هر عدد طبیعی را فقط به یک روش می‌توان به صورت مجموع توان‌های متمایز عدد ۲ نوشت (مبنای ۲).',
      'ایده ۲: بزرگ‌ترین توان ۲ که از ۱۶۰ کوچک‌تر است یعنی ۱۲۸ (2^7) را از ۱۶۰ کم کنید؛ چه عددی باقی می‌ماند؟'
    ],
    proofStepsLatex: [
      '160 = 128 + 32 = 2^7 + 2^5',
      '\\{m, n\\} = \\{7, 5\\} \\implies \\max n(A \\cup B) = m + n = 7 + 5 = 12'
    ],
    olympiadInsight: 'ترکیب فصل ۱ (تعداد زیرمجموعه‌ها 2^n) با فصل ۴ (معادلات توانی و فاکتورگیری از کوچک‌ترین توان) از محبوب‌ترین سوالات المپیاد نهم است.'
  }
];

interface SpaceDestination {
  id: string;
  name: string;
  distanceKmMantissa: number;
  distanceKmExp: number;
  description: string;
}

const SPACE_DESTINATIONS: {
  id: string;
  name: string;
  distanceKmMantissa: number;
  distanceKmExp: number;
  description: string;
}[] = [
  {
    id: 'moon',
    name: 'کره ماه (نزدیک‌ترین همسایه زمین)',
    distanceKmMantissa: 3.84,
    distanceKmExp: 5,
    description: 'میانگین فاصله مرکز زمین تا ماه حدود ۳۸۴ هزار کیلومتر است.'
  },
  {
    id: 'sun',
    name: 'خورشید (یک واحد نجومی AU)',
    distanceKmMantissa: 1.5,
    distanceKmExp: 8,
    description: 'فاصله زمین تا خورشید ۱۵۰ میلیون کیلومتر است.'
  },
  {
    id: 'neptune',
    name: 'سیاره نپتون (مرز منظومه شمسی)',
    distanceKmMantissa: 4.5,
    distanceKmExp: 9,
    description: 'فاصله مدار نپتون حدود ۴.۵ میلیارد کیلومتر است.'
  },
  {
    id: 'proxima',
    name: 'ستاره پروکسیما قنطورس (نزدیک‌ترین ستاره پس از خورشید)',
    distanceKmMantissa: 4.02,
    distanceKmExp: 13,
    description: 'فاصله این ستاره حدود ۴.۲ سال نوری معادل ۴۰.۲ تریلیون کیلومتر است.'
  }
];

const SPACE_VEHICLES = [
  {
    id: 'light',
    name: 'پرتو لیزر و امواج رادیویی (سرعت نور)',
    speedKmsMantissa: 3,
    speedKmsExp: 5
  },
  {
    id: 'parker',
    name: 'سریع‌ترین کاوشگر ساخت بشر (پارکر خورشیدی)',
    speedKmsMantissa: 2,
    speedKmsExp: 2
  },
  {
    id: 'voyager',
    name: 'فضاپیمای میان‌ستاره‌ای وویجر ۱',
    speedKmsMantissa: 1.7,
    speedKmsExp: 1
  }
];

export const Phase11OlympiadAndStemHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'olympiad' | 'stem'>('olympiad');

  // Sub-tab 1: Olympiad & Kangaroo Club State
  const [selectedProblemIdx, setSelectedProblemIdx] = useState<number>(0);
  const [pickedOptions, setPickedOptions] = useState<Record<number, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, number>>({});
  const [showFullProof, setShowFullProof] = useState<Record<number, boolean>>({});

  // Sub-tab 2: STEM Real-World Labs State
  const [activeStemLab, setActiveStemLab] = useState<'astro' | 'nano' | 'traffic' | 'arch'>('astro');

  // Lab 1: Astronomy Scientific Notation State
  const [destId, setDestId] = useState<string>('sun');
  const [vehicleId, setVehicleId] = useState<string>('light');

  // Lab 2: Nano-scale & Biology Powers of 10 State
  const [nanoSmallExp, setNanoSmallExp] = useState<number>(-10); // e.g., Hydrogen atom 10^-10 m
  const [nanoLargeExp, setNanoLargeExp] = useState<number>(-4); // e.g., Human hair 10^-4 m

  // Lab 3: Traffic Engineering Radical Skid-Mark Speed Calculator
  const [skidMeters, setSkidMeters] = useState<number>(40);
  const [roadFriction, setRoadFriction] = useState<number>(0.8); // 0.8 dry, 0.5 wet, 0.2 icy

  // Lab 4: Civil Engineering Dome & Silo 3D Volume/Surface Area (Ch 8 + Ch 4)
  const [siloRadius, setSiloRadius] = useState<number>(6);
  const [siloConeHeight, setSiloConeHeight] = useState<number>(8);

  const currentOlympiad = OLYMPIAD_PROBLEMS[selectedProblemIdx];
  const currentPicked = pickedOptions[currentOlympiad.id];
  const currentHintCount = revealedHints[currentOlympiad.id] || 0;

  const solvedOlympiadCount = useMemo(() => {
    return OLYMPIAD_PROBLEMS.filter((p) => pickedOptions[p.id] === p.correctOptionId).length;
  }, [pickedOptions]);

  // Astronomy Scientific Notation Math
  const astroCalc = useMemo(() => {
    const dest = SPACE_DESTINATIONS.find((d) => d.id === destId) || SPACE_DESTINATIONS[0];
    const veh = SPACE_VEHICLES.find((v) => v.id === vehicleId) || SPACE_VEHICLES[0];
    let rawRatio = dest.distanceKmMantissa / veh.speedKmsMantissa;
    let rawExp = dest.distanceKmExp - veh.speedKmsExp;
    // Normalize to standard scientific notation 1 <= a < 10
    if (rawRatio < 1) {
      rawRatio *= 10;
      rawExp -= 1;
    }
    const secondsTotal = rawRatio * Math.pow(10, rawExp);
    const minutes = secondsTotal / 60;
    const hours = minutes / 60;
    const days = hours / 24;
    const years = days / 365.25;

    let humanReadable = `${secondsTotal.toFixed(1)} ثانیه`;
    if (years >= 1) humanReadable = `${years.toFixed(1)} سال`;
    else if (days >= 1) humanReadable = `${days.toFixed(1)} شبانه‌روز`;
    else if (hours >= 1) humanReadable = `${hours.toFixed(1)} ساعت`;
    else if (minutes >= 1) humanReadable = `${minutes.toFixed(1)} دقیقه`;

    return {
      dest,
      veh,
      normMantissa: Number(rawRatio.toFixed(2)),
      normExp: rawExp,
      humanReadable
    };
  }, [destId, vehicleId]);

  // Traffic Engineering Skid Mark Speed Calculation: v = sqrt(250 * f * d)
  const trafficCalc = useMemo(() => {
    const insideRad = Math.round(250 * roadFriction * skidMeters);
    const speedKmh = Math.sqrt(insideRad);
    // Simplify radical insideRad = s^2 * rem
    let maxSq = 1;
    for (let i = Math.floor(Math.sqrt(insideRad)); i >= 2; i--) {
      if (insideRad % (i * i) === 0) {
        maxSq = i;
        break;
      }
    }
    const rem = insideRad / (maxSq * maxSq);
    return { insideRad, speedKmh: speedKmh.toFixed(1), maxSq, rem };
  }, [skidMeters, roadFriction]);

  // Civil Engineering Cone Roof + Hemisphere Silo Calculation
  const archCalc = useMemo(() => {
    const slantL = Math.sqrt(siloRadius * siloRadius + siloConeHeight * siloConeHeight);
    const coneVolumePi = (1 / 3) * siloRadius * siloRadius * siloConeHeight;
    const coneLateralAreaPi = siloRadius * slantL;
    const hemisphereVolPi = (2 / 3) * Math.pow(siloRadius, 3);
    return {
      slantL: Number(slantL.toFixed(2)),
      isPythagoreanInt: Number.isInteger(slantL),
      coneVolumePi: Number(coneVolumePi.toFixed(1)),
      coneLateralAreaPi: Number(coneLateralAreaPi.toFixed(1)),
      hemisphereVolPi: Number(hemisphereVolPi.toFixed(1)),
      totalLiters: Math.round(coneVolumePi * Math.PI * 1000)
    };
  }, [siloRadius, siloConeHeight]);

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-emerald-300 p-4 md:p-6 my-6">
      {/* Phase 11 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-950 mb-2">
            🏅 فاز ۱۱ فعال شد: باشگاه المپیاد و کانگورو + شبیه‌ساز ریاضی در دنیای واقعی (STEM)
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            آزمایشگاه سوالات المپیاد نوجوانان، کانگورو و شبیه‌ساز نجوم، نانو و مهندسی
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            حل مسائل خلاقانه و چندمرحله‌ای المپیاد و کانگورو با راهنمای استراتژیک + کاربرد زنده توان، نماد علمی، رادیکال و حجم در مهندسی و علوم
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('olympiad')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'olympiad'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🦘 ۱. باشگاه المپیاد و مسابقات کانگورو
          </button>
          <button
            onClick={() => setSubTab('stem')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'stem'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🚀 ۲. شبیه‌ساز ریاضی در دنیای واقعی (STEM)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: OLYMPIAD & KANGAROO CLUB */}
      {subTab === 'olympiad' && (
        <div className="space-y-5">
          {/* Problem Selector & Trophy Score */}
          <div className="bg-gradient-to-l from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-emerald-950">چالش‌های المپیاد و کانگورو:</span>
              {OLYMPIAD_PROBLEMS.map((prob, idx) => {
                const isSolved = pickedOptions[prob.id] === prob.correctOptionId;
                return (
                  <button
                    key={prob.id}
                    onClick={() => setSelectedProblemIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedProblemIdx === idx
                        ? 'bg-emerald-700 text-white shadow'
                        : isSolved
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-white text-slate-700 border border-emerald-200'
                    }`}
                  >
                    {isSolved ? '🏆 ' : '🧩 '}چالش {idx + 1}: {prob.topic.slice(0, 20)}...
                  </button>
                );
              })}
            </div>

            <div className="bg-white px-4 py-2 rounded-xl border border-emerald-300 text-xs font-extrabold text-emerald-900">
              🥇 مدال‌های المپیاد شما: {solvedOlympiadCount} از {OLYMPIAD_PROBLEMS.length} چالش
            </div>
          </div>

          {/* Active Olympiad Problem Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-950 text-xs font-extrabold">
                  {currentOlympiad.competition}
                </span>
                <span className="text-xs font-bold text-amber-600">
                  {'⭐'.repeat(currentOlympiad.difficultyStars)} سطح دشواری المپیادی
                </span>
              </div>
              <span className="text-xs font-bold text-slate-600">
                مبحث: {currentOlympiad.topic}
              </span>
            </div>

            <p className="text-sm md:text-base font-extrabold text-slate-900">
              {currentOlympiad.promptText}
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <Latex math={currentOlympiad.promptLatex} block />
            </div>

            {/* Strategic Hint Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() =>
                  setRevealedHints((prev) => ({
                    ...prev,
                    [currentOlympiad.id]: Math.min(
                      (prev[currentOlympiad.id] || 0) + 1,
                      currentOlympiad.strategicHints.length
                    )
                  }))
                }
                className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition-all"
              >
                💡 دریافت ایده استراتژیک المپیاد ({currentHintCount}/{currentOlympiad.strategicHints.length})
              </button>
              <button
                onClick={() =>
                  setShowFullProof((prev) => ({
                    ...prev,
                    [currentOlympiad.id]: !prev[currentOlympiad.id]
                  }))
                }
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all"
              >
                {showFullProof[currentOlympiad.id]
                  ? 'مخفی کردن اثبات کامل المپیادی'
                  : '📜 مشاهده اثبات کامل المپیادی'}
              </button>
            </div>

            {currentHintCount > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 space-y-1.5">
                {currentOlympiad.strategicHints.slice(0, currentHintCount).map((h, i) => (
                  <div key={i} className="text-xs font-bold text-amber-950">
                    🔑 {h}
                  </div>
                ))}
              </div>
            )}

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentOlympiad.options.map((opt) => {
                const isSelected = currentPicked === opt.id;
                const isCorrect = opt.id === currentOlympiad.correctOptionId;
                let style = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                if (currentPicked !== undefined) {
                  if (isCorrect) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold';
                  } else if (isSelected) {
                    style = 'border-rose-500 bg-rose-50 text-rose-950 font-extrabold';
                  }
                }
                return (
                  <div key={opt.id} className="flex flex-col">
                    <button
                      onClick={() =>
                        setPickedOptions((prev) => ({ ...prev, [currentOlympiad.id]: opt.id }))
                      }
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all ${style}`}
                    >
                      <span className="text-xs font-bold">گزینه {opt.id}:</span>
                      <Latex math={opt.latex} />
                    </button>
                    {currentPicked !== undefined && opt.trapExplanation && (
                      <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 mt-1">
                        ⚠️ {opt.trapExplanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Full Olympiad Proof Reveal */}
            {(currentPicked !== undefined || showFullProof[currentOlympiad.id]) && (
              <div className="mt-4 bg-emerald-50/70 border-2 border-emerald-200 rounded-xl p-4 space-y-2.5">
                <div className="text-xs md:text-sm font-extrabold text-emerald-950">
                  🏅 اثبات تشریحی و تکنیک المپیادی:
                </div>
                {currentOlympiad.proofStepsLatex.map((st, idx) => (
                  <div key={idx} className="bg-white border border-emerald-100 rounded-lg p-2">
                    <Latex math={st} block />
                  </div>
                ))}
                <div className="bg-indigo-100/80 text-indigo-950 text-xs font-bold px-3 py-2 rounded-lg">
                  💎 {currentOlympiad.olympiadInsight}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: STEM REAL-WORLD SIMULATORS */}
      {subTab === 'stem' && (
        <div className="space-y-5">
          {/* 4 STEM Labs Switcher */}
          <div className="bg-gradient-to-l from-indigo-50 to-cyan-50 border border-indigo-200 rounded-xl p-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-indigo-950 ml-2">
              آزمایشگاه کاربرد ریاضی در علوم و مهندسی (STEM):
            </span>
            {[
              { id: 'astro', label: '🌌 ۱. نجوم و سفر فضایی (نماد علمی فصل ۴)' },
              { id: 'nano', label: '🧬 ۲. نانوتکنولوژی و ویروس‌شناسی (توان منفی فصل ۴)' },
              { id: 'traffic', label: '🚗 ۳. کارشناسی سرعت خودرو از خط ترمز (رادیکال فصل ۴)' },
              { id: 'arch', label: '🏗️ ۴. مهندسی سازه و سیلوهای گنبدی (حجم و فیثاغورس فصل ۸)' }
            ].map((lab) => (
              <button
                key={lab.id}
                onClick={() => setActiveStemLab(lab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeStemLab === lab.id
                    ? 'bg-indigo-700 text-white shadow'
                    : 'bg-white text-slate-700 border border-indigo-200 hover:bg-indigo-100/50'
                }`}
              >
                {lab.label}
              </button>
            ))}
          </div>

          {/* LAB 1: ASTRONOMY & SPACE TRAVEL WITH SCIENTIFIC NOTATION */}
          {activeStemLab === 'astro' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                🌌 آزمایشگاه نجوم: محاسبه زمان رسیدن سیگنال و فضاپیما به مقاصد کیهانی با نماد علمی
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    ۱. مقصد کیهانی را انتخاب کنید (فاصله از زمین بر حسب km):
                  </label>
                  <select
                    value={destId}
                    onChange={(e) => setDestId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    {SPACE_DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.distanceKmMantissa} × 10^{d.distanceKmExp} km)
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-slate-500 mt-1">{astroCalc.dest.description}</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    ۲. وسیله یا موج ارسالی را انتخاب کنید (سرعت بر حسب km/s):
                  </label>
                  <select
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    {SPACE_VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.speedKmsMantissa} × 10^{v.speedKmsExp} km/s)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-3">
                <div className="text-xs font-extrabold text-indigo-950">
                  فرمول فیزیکی زمان سفر (تقسیم دو عدد در نماد علمی):
                </div>
                <div className="bg-white border border-indigo-100 rounded-xl p-3">
                  <Latex
                    math={`t = \\frac{d}{v} = \\frac{${astroCalc.dest.distanceKmMantissa} \\times 10^{${astroCalc.dest.distanceKmExp}}\\text{ km}}{${astroCalc.veh.speedKmsMantissa} \\times 10^{${astroCalc.veh.speedKmsExp}}\\text{ km/s}} = ${astroCalc.normMantissa} \\times 10^{${astroCalc.normExp}}\\text{ seconds}`}
                    block
                  />
                </div>
                <div className="bg-emerald-100/80 border border-emerald-300 rounded-xl p-3 flex flex-wrap items-center justify-between text-xs font-extrabold text-emerald-950">
                  <span>⏱ زمان واقعی سفر تا {astroCalc.dest.name}:</span>
                  <span className="text-sm md:text-base">{astroCalc.humanReadable}</span>
                </div>
              </div>
            </div>
          )}

          {/* LAB 2: NANOTECHNOLOGY & CELLULAR SCALE */}
          {activeStemLab === 'nano' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                🧬 آزمایشگاه نانوتکنولوژی و زیست‌شناسی: مقایسه مقیاس‌های میکروسکوپی با توان‌های منفی ۱۰
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    شیء نانومقیاس (کوچک‌تر):
                  </label>
                  <select
                    value={nanoSmallExp}
                    onChange={(e) => setNanoSmallExp(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value={-10}>اتم هیدروژن (قطر تقریبی 10⁻¹⁰ متر)</option>
                    <option value={-9}>رشته مولکول DNA (عرض تقریبی 10⁻⁹ متر = ۱ نانومتر)</option>
                    <option value={-7}>ویروس تنفسی (قطر تقریبی 10⁻⁷ متر)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    ساختار زیستی (بزرگ‌تر):
                  </label>
                  <select
                    value={nanoLargeExp}
                    onChange={(e) => setNanoLargeExp(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value={-5}>گلبول قرمز خون انسان (قطر تقریبی 10⁻⁵ متر)</option>
                    <option value={-4}>ضخامت یک تار موی انسان (حدود 10⁻⁴ متر)</option>
                    <option value={-2}>قطر قرنیه چشم انسان (حدود 10⁻² متر = ۱ سانتی‌متر)</option>
                  </select>
                </div>
              </div>

              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-extrabold text-indigo-950">
                  محاسبه نسبت بزرگی با قانون تقسیم توان‌های منفی (کم کردن توان مخرج از صورت):
                </div>
                <div className="bg-white border border-indigo-100 rounded-xl p-3">
                  <Latex
                    math={`\\text{Ratio} = \\frac{10^{${nanoLargeExp}}}{10^{${nanoSmallExp}}} = 10^{${nanoLargeExp} - (${nanoSmallExp})} = 10^{${
                      nanoLargeExp - nanoSmallExp
                    }} = ${(Math.pow(10, nanoLargeExp - nanoSmallExp)).toLocaleString('en-US')}`}
                    block
                  />
                </div>
                <div className="text-xs font-bold text-emerald-900 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                  🔬 یعنی اگر{' '}
                  <strong>
                    {Math.pow(10, nanoLargeExp - nanoSmallExp).toLocaleString('en-US')}
                  </strong>{' '}
                  عدد از شیء اول را کنار هم بچینیم، تازه به اندازه عرضِ شیء دوم می‌شود!
                </div>
              </div>
            </div>
          )}

          {/* LAB 3: TRAFFIC ENGINEERING SKID-MARK RADICAL FORMULA */}
          {activeStemLab === 'traffic' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                🚗 مهندسی ترافیک و کارشناسی تصادفات: محاسبه سرعت خودرو از روی طول خط ترمز با رادیکال‌ها
              </h3>
              <p className="text-xs text-slate-600">
                پلیس راهنمایی و رانندگی برای تشخیص سرعت خودرو قبل از ترمز ناگهانی از فرمول فیزیکی{' '}
                <Latex math="v = \sqrt{250 \times f \times d}" /> استفاده می‌کند که در آن d طول خط ترمز روی آسفالت (به متر) و f ضریب اصطکاک جاده است.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    طول خط ترمز اندازه‌گیری‌شده روی آسفالت (d = {skidMeters} متر):
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={120}
                    step={5}
                    value={skidMeters}
                    onChange={(e) => setSkidMeters(Number(e.target.value))}
                    className="w-full mt-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    وضعیت سطح جاده (ضریب اصطکاک f):
                  </label>
                  <div className="flex gap-2 mt-1">
                    {[
                      { val: 0.8, label: 'آسفالت خشک (f=0.8)' },
                      { val: 0.5, label: 'جاده بارانی (f=0.5)' },
                      { val: 0.2, label: 'جاده یخبندان (f=0.2)' }
                    ].map((r) => (
                      <button
                        key={r.val}
                        onClick={() => setRoadFriction(r.val)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold border ${
                          roadFriction === r.val
                            ? 'bg-indigo-600 text-white border-indigo-700'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-2.5">
                <div className="bg-white border border-indigo-100 rounded-xl p-3">
                  <Latex
                    math={`v = \\sqrt{250 \\times ${roadFriction} \\times ${skidMeters}} = \\sqrt{${trafficCalc.insideRad}} = ${trafficCalc.maxSq}${
                      trafficCalc.rem === 1 ? '' : `\\sqrt{${trafficCalc.rem}}`
                    } \\approx ${trafficCalc.speedKmh}\\text{ km/h}`}
                    block
                  />
                </div>
                <div
                  className={`p-3 rounded-xl border text-xs font-extrabold ${
                    Number(trafficCalc.speedKmh) > 100
                      ? 'bg-rose-50 border-rose-300 text-rose-900'
                      : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  }`}
                >
                  🚨 نتیجه کارشناسی سرعت: خودرو در لحظه ترمزگیری با سرعت{' '}
                  <strong>{trafficCalc.speedKmh} کیلومتر بر ساعت</strong> در حرکت بوده است{' '}
                  {Number(trafficCalc.speedKmh) > 100
                    ? '(تخلف سرعت غیرمجاز در بزرگراه شهری!)'
                    : '(در محدوده سرعت مجاز بزرگراه).'}
                </div>
              </div>
            </div>
          )}

          {/* LAB 4: CIVIL ENGINEERING 3D SILO & DOME */}
          {activeStemLab === 'arch' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                🏗️ مهندسی عمران و سازه (فصل ۸ و ۴): طراحی سقف مخروطی و گنبد نیم‌کره‌ای سیلوهای صنعتی
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    شعاع دهانه سیلو (r = {siloRadius} متر):
                  </label>
                  <input
                    type="range"
                    min={3}
                    max={12}
                    value={siloRadius}
                    onChange={(e) => setSiloRadius(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ارتفاع سقف مخروطی (h = {siloConeHeight} متر):
                  </label>
                  <input
                    type="range"
                    min={4}
                    max={16}
                    value={siloConeHeight}
                    onChange={(e) => setSiloConeHeight(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </div>
              </div>

              <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-2.5">
                <div className="bg-white border border-indigo-100 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-600 mb-1">
                    ۱. طول ورق شیروانی سقف (مولد مخروط با رابطه رادیکالی فیثاغورس):
                  </div>
                  <Latex
                    math={`l = \\sqrt{r^2 + h^2} = \\sqrt{${siloRadius}^2 + ${siloConeHeight}^2} = \\sqrt{${
                      siloRadius * siloRadius + siloConeHeight * siloConeHeight
                    }} = ${archCalc.slantL}\\text{ m}`}
                    block
                  />
                </div>
                <div className="bg-white border border-indigo-100 rounded-xl p-3">
                  <div className="text-xs font-bold text-slate-600 mb-1">
                    ۲. مقایسه حجم سقف مخروطی با سقف گنبدی نیم‌کره‌ای به همان شعاع:
                  </div>
                  <Latex
                    math={`V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h = ${archCalc.coneVolumePi}\\pi\\text{ m}^3 \\quad , \\quad V_{\\text{hemisphere}} = \\frac{2}{3}\\pi r^3 = ${archCalc.hemisphereVolPi}\\pi\\text{ m}^3`}
                    block
                  />
                </div>
                <div className="text-xs font-bold text-emerald-950 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg">
                  📦 ظرفیت ذخیره‌سازی بخش مخروطی سازه برابر با{' '}
                  <strong>{archCalc.totalLiters.toLocaleString('en-US')} لیتر</strong> است.
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
