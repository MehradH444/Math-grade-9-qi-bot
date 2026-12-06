import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface GeneratedQuestion {
  id: string;
  templateName: string;
  difficulty: 'مدارس عادی' | 'نمونه دولتی' | 'تیزهوشان (سمپاد)';
  promptText: string;
  promptLatex: string;
  options: { id: number; latex: string; trapNote?: string }[];
  correctId: number;
  stepsLatex: string[];
  pedagogicalRule: string;
}

interface ChapterModule {
  chapterNum: number;
  title: string;
  pages: string;
  badge: string;
  summary: string;
  keyFormulas: { title: string; latex: string }[];
  examTip: string;
}

const ALL_8_CHAPTERS: ChapterModule[] = [
  {
    chapterNum: 1,
    title: 'فصل ۱: مجموعه‌ها',
    pages: 'صفحه ۱ تا ۱۸ کتاب درسی',
    badge: 'نمودار ون و زیرمجموعه‌ها',
    summary: 'نمایش مجموعه‌ها با زبان ریاضی، زیرمجموعه‌ها (2^n)، اجتماع، اشتراک، تفاضل و احتمال.',
    keyFormulas: [
      { title: 'تعداد زیرمجموعه‌های مجموعه n عضوی', latex: 'N = 2^n \\quad , \\quad N_{\\text{proper}} = 2^n - 1' },
      { title: 'قانون شمارش اعضا (اجتماع دو مجموعه)', latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)' },
      { title: 'تفاضل دو مجموعه', latex: 'A - B = \\{x \\mid x \\in A \\land x \\notin B\\} = A - (A \\cap B)' }
    ],
    examTip: 'نکته امتحانی: مجموعه تهی (∅) زیرمجموعه تمام مجموعه‌هاست و مجموعه {{∅}} یک عضو دارد، نه صفر عضو!'
  },
  {
    chapterNum: 2,
    title: 'فصل ۲: عددهای حقیقی',
    pages: 'صفحه ۱۹ تا ۳۶ کتاب درسی',
    badge: 'اعداد گویا، گنگ و قدرمطلق',
    summary: 'ساختار اعداد حقیقی (R = Q ∪ Q\')، نمایش رادیکال‌ها روی محور، فاصله و قدرمطلق.',
    keyFormulas: [
      { title: 'رابطه مجموعه‌های عددی', latex: '\\mathbb{N} \\subset \\mathbb{W} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\quad , \\quad \\mathbb{Q} \\cap \\mathbb{Q}\' = \\varnothing' },
      { title: 'تعریف هندسی و جبری قدرمطلق', latex: '|a| = \\begin{cases} a & a \\ge 0 \\\\ -a & a < 0 \\end{cases}' },
      { title: 'نمایش کسر متناوب ساده به صورت کسری', latex: '0.\\overline{ab} = \\frac{ab}{99}' }
    ],
    examTip: 'نکته امتحانی: برای خروج عبارت از داخل قدرمطلق، ابتدا علامت داخل قدرمطلق را تعیین کنید؛ اگر منفی بود، کل عبارت را در یک منفی ضرب کنید.'
  },
  {
    chapterNum: 3,
    title: 'فصل ۳: استدلال و اثبات در هندسه',
    pages: 'صفحه ۳۷ تا ۵۶ کتاب درسی',
    badge: 'هم‌نهشتی و تشابه مثلث‌ها',
    summary: 'استدلال استقرایی و استنتاجی، فرض و حکم، هم‌نهشتی مثلث‌ها و نسبت تشابه.',
    keyFormulas: [
      { title: 'نسبت تشابه در اضلاع و محیط', latex: '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} = \\frac{P_1}{P_2} = k' },
      { title: 'نسبت مساحت دو شکل متشابه', latex: '\\frac{S_1}{S_2} = k^2' },
      { title: 'قضیه تالس در مثلث (DE || BC)', latex: '\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}' }
    ],
    examTip: 'نکته امتحانی: نسبت ارتفاع‌ها، میانه‌ها و نیمسازهای نظیر در دو مثلث متشابه برابر با k است، اما نسبت مساحت‌ها برابر k² می‌باشد.'
  },
  {
    chapterNum: 4,
    title: 'فصل ۴: توان و ریشه (هسته تخصصی)',
    pages: 'صفحه ۵۷ تا ۷۷ کتاب درسی',
    badge: 'توان صحیح، نماد علمی و رادیکال',
    summary: 'قوانین توان‌های صحیح و منفی، نماد علمی، ریشه‌گیری زوج و فرد، گویا کردن مخرج.',
    keyFormulas: [
      { title: 'توان منفی و توان صفر', latex: 'a^0 = 1 \\;(a \\neq 0) \\quad , \\quad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n' },
      { title: 'ریشه زوج و فرد', latex: '\\sqrt[2k]{x^{2k}} = |x| \\quad , \\quad \\sqrt[2k+1]{x^{2k+1}} = x' },
      { title: 'ضرب و تقسیم رادیکال‌های هم‌فرجه', latex: '\\sqrt[n]{a} \\times \\sqrt[n]{b} = \\sqrt[n]{ab} \\quad , \\quad \\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a}' }
    ],
    examTip: 'نکته امتحانی: رادیکال روی جمع و تفریق توزیع‌پذیر نیست؛ ابتدا داخل رادیکال را جمع یا تفریق کنید و سپس ریشه بگیرید.'
  },
  {
    chapterNum: 5,
    title: 'فصل ۵: عبارت‌های جبری',
    pages: 'صفحه ۷۹ تا ۹۶ کتاب درسی',
    badge: 'اتحادها، تجزیه و نابرابری‌ها',
    summary: 'اتحاد مربع دوجمله‌ای، مزدوج، جمله مشترک، تجزیه به روش‌های مختلف و دستگاه نامعادلات.',
    keyFormulas: [
      { title: 'اتحاد مربع دوجمله‌ای', latex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2' },
      { title: 'اتحاد مزدوج', latex: '(a - b)(a + b) = a^2 - b^2' },
      { title: 'اتحاد جمله مشترک', latex: '(x + a)(x + b) = x^2 + (a+b)x + ab' }
    ],
    examTip: 'نکته امتحانی: برای تجزیه هر عبارت جبری، اولین قدم همیشه بررسی امکان «فاکتورگیری» از عامل مشترک است.'
  },
  {
    chapterNum: 6,
    title: 'فصل ۶: خط و معادلات خطی',
    pages: 'صفحه ۹۷ تا ۱۱۶ کتاب درسی',
    badge: 'شیب خط، عرض از مبدأ و دستگاه',
    summary: 'معادله خط y = mx + b، محاسبه شیب از روی دو نقطه، رسم خط و حل دستگاه دو معادله.',
    keyFormulas: [
      { title: 'فرمول استاندارد معادله خط و شیب', latex: 'y = mx + b \\quad , \\quad m = \\frac{y_2 - y_1}{x_2 - x_1}' },
      { title: 'شرط موازی بودن دو خط', latex: 'L_1 \\parallel L_2 \\iff m_1 = m_2 \\; (b_1 \\neq b_2)' },
      { title: 'طول از مبدأ (y=0) و عرض از مبدأ (x=0)', latex: 'x_{\\text{int}} = -\\frac{b}{m} \\quad , \\quad y_{\\text{int}} = b' }
    ],
    examTip: 'نکته امتحانی: قبل از خواندن شیب (ضریب x) و عرض از مبدأ (عدد ثابت)، حتماً معادله خط را بر حسب y تنها (ضریب y برابر ۱) مرتب کنید.'
  },
  {
    chapterNum: 7,
    title: 'فصل ۷: عبارت‌های گویا',
    pages: 'صفحه ۱۱۷ تا ۱۳۲ کتاب درسی',
    badge: 'مقادیر غیرمجاز، ساده‌سازی و تقسیم',
    summary: 'تعریف عبارت گویا، ریشه‌های مخرج، ساده‌سازی با تجزیه، چهار عمل اصلی روی کسرهای جبری.',
    keyFormulas: [
      { title: 'شرط تعریف‌شدن عبارت گویا', latex: 'R(x) = \\frac{P(x)}{Q(x)} \\implies Q(x) \\neq 0' },
      { title: 'تقسیم دو عبارت گویا', latex: '\\frac{A}{B} \\div \\frac{C}{D} = \\frac{A}{B} \\times \\frac{D}{C}' },
      { title: 'ساده‌سازی با قرینه‌سازی', latex: '\\frac{a - b}{b - a} = \\frac{-(b - a)}{b - a} = -1 \\; (a \\neq b)' }
    ],
    examTip: 'نکته امتحانی: مقادیر غیرمجاز مخرج را باید «قبل از ساده کردن صورت و مخرج» پیدا کنید!'
  },
  {
    chapterNum: 8,
    title: 'فصل ۸: حجم و مساحت',
    pages: 'صفحه ۱۳۳ تا ۱۴۸ کتاب درسی',
    badge: 'کره، هرم، مخروط و مقاطع سه‌بعدی',
    summary: 'حجم و مساحت کره و نیم‌کره، حجم هرم و مخروط، دوران اشکال دوبعدی حول محور.',
    keyFormulas: [
      { title: 'حجم و مساحت رویه کره به شعاع r', latex: 'V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3 \\quad , \\quad S_{\\text{sphere}} = 4\\pi r^2' },
      { title: 'حجم هرم و مخروط با مساحت قاعده S و ارتفاع h', latex: 'V_{\\text{pyramid}} = \\frac{1}{3} S h \\quad , \\quad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h' },
      { title: 'رابطه فیثاغورس بین شعاع، ارتفاع و مولد مخروط', latex: 'l^2 = r^2 + h^2' }
    ],
    examTip: 'نکته امتحانی: مساحت کل یک نیم‌کره توپر برابر با 3πr² است (2πr² رویه منحنی + πr² دایره قاعده).'
  }
];

export const Phase7ProceduralAndAllChaptersHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'procedural' | 'chapters'>('procedural');

  // Procedural Question Engine State
  const [selectedTemplate, setSelectedTemplate] = useState<number>(0); // 0 = All random, 1..5 specific
  const [difficulty, setDifficulty] = useState<'مدارس عادی' | 'نمونه دولتی' | 'تیزهوشان (سمپاد)'>('نمونه دولتی');
  const [seedCounter, setSeedCounter] = useState<number>(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [solvedStreak, setSolvedStreak] = useState<number>(0);
  const [totalGeneratedCount, setTotalGeneratedCount] = useState<number>(1);

  // Interactive 8-Chapter Lab States
  const [activeChapter, setActiveChapter] = useState<number>(1);
  // Ch1 Sets Lab state
  const [setAInput, setSetAInput] = useState<string>('1, 2, 3, 4');
  const [setBInput, setSetBInput] = useState<string>('3, 4, 5, 6, 7');
  // Ch5 Algebra Identities Lab state
  const [algA, setAlgA] = useState<number>(3);
  const [algB, setAlgB] = useState<number>(5);
  // Ch6 Linear Graph Lab state
  const [slopeM, setSlopeM] = useState<number>(2);
  const [interceptB, setInterceptB] = useState<number>(-1);
  // Ch8 3D Volume Lab state
  const [radiusR, setRadiusR] = useState<number>(3);
  const [heightH, setHeightH] = useState<number>(4);

  // Algorithmic Procedural Question Generator (Guarantees clean mathematical answers)
  const currentQuestion: GeneratedQuestion = useMemo(() => {
    const activeTpl = selectedTemplate === 0 ? ((seedCounter - 1) % 5) + 1 : selectedTemplate;
    const mult = difficulty === 'مدارس عادی' ? 1 : difficulty === 'نمونه دولتی' ? 2 : 3;

    if (activeTpl === 1) {
      // Template 1: Integer & Negative Exponents
      const baseA = (seedCounter % 4) + 2; // 2..5
      const k = (seedCounter % 3) + 2; // 2..4
      const expNeg = 2;
      const correctVal = k * k + 1;
      const trap1 = k * k - 1;
      const trap2 = -(k * k) + 1;
      const trap3 = 2 * k + 1;

      return {
        id: `proc-1-${seedCounter}`,
        templateName: 'الگوریتم ۱: توان‌های صحیح، صفر و منفی',
        difficulty,
        promptText: `حاصل عبارت توانی زیر را به ساده‌ترین صورت بیابید (کد تصادفی #${seedCounter * 17}):`,
        promptLatex: `E = (-${baseA * mult})^0 + ${baseA}^0 + \\left(\\frac{1}{${k}}\\right)^{-${expNeg}} - (-1)^2`,
        options: [
          { id: 1, latex: `${correctVal}` },
          { id: 2, latex: `${trap1}`, trapNote: 'تله: در نظر گرفتن (-a)^0 برابر با -1 به‌جای +1.' },
          { id: 3, latex: `${trap2}`, trapNote: 'تله: منفی کردن عدد در توان منفی به‌جای معکوس کردن کسر.' },
          { id: 4, latex: `${trap3}`, trapNote: 'تله: ضرب پایه در توان به‌جای به توان رساندن.' }
        ],
        correctId: 1,
        stepsLatex: [
          `(-${baseA * mult})^0 = 1 \\quad , \\quad ${baseA}^0 = 1`,
          `\\left(\\frac{1}{${k}}\\right)^{-2} = (${k})^2 = ${k * k}`,
          `E = 1 + 1 + ${k * k} - 1 = ${correctVal}`
        ],
        pedagogicalRule: 'هر عدد غیرصفر داخل پرانتز به توان صفر برابر +1 است و توان منفی جای صورت و مخرج را عوض می‌کند.'
      };
    }

    if (activeTpl === 2) {
      // Template 2: Radical Simplification & Addition
      const primes = [2, 3, 5, 7];
      const p = primes[seedCounter % primes.length];
      const c1 = (seedCounter % 3) + 2; // 2..4
      const c2 = (seedCounter % 2) + 5; // 5..6
      const c3 = 2;
      const rad1 = c1 * c1 * p;
      const rad2 = c2 * c2 * p;
      const rad3 = c3 * c3 * p;
      const netCoeff = 2 * c1 + c2 - c3;

      return {
        id: `proc-2-${seedCounter}`,
        templateName: 'الگوریتم ۲: ساده‌سازی و جمع و تفریق رادیکال‌ها',
        difficulty,
        promptText: `حاصل عبارت رادیکالی زیر پس از تجزیه به مربع کامل کدام است (کد تصادفی #${seedCounter * 23}):`,
        promptLatex: `R = 2\\sqrt{${rad1}} + \\sqrt{${rad2}} - \\sqrt{${rad3}}`,
        options: [
          { id: 1, latex: `${netCoeff - 2}\\sqrt{${p}}`, trapNote: 'تله: فراموش کردن ضرب عدد خارج‌شده در ضریب ۲ پشت رادیکال اول.' },
          { id: 2, latex: `${netCoeff}\\sqrt{${p}}` },
          { id: 3, latex: `${netCoeff + 2 * c3}\\sqrt{${p}}`, trapNote: 'تله: جمع کردن جمله سوم به‌جای تفریق آن.' },
          { id: 4, latex: `\\sqrt{${rad1 + rad2 - rad3}}`, trapNote: 'تله خطرناک: جمع و تفریق مستقیم اعداد زیر رادیکال!' }
        ],
        correctId: 2,
        stepsLatex: [
          `2\\sqrt{${c1}^2 \\times ${p}} = 2(${c1})\\sqrt{${p}} = ${2 * c1}\\sqrt{${p}}`,
          `\\sqrt{${c2}^2 \\times ${p}} = ${c2}\\sqrt{${p}} \\quad , \\quad \\sqrt{${c3}^2 \\times ${p}} = ${c3}\\sqrt{${p}}`,
          `R = (${2 * c1} + ${c2} - ${c3})\\sqrt{${p}} = ${netCoeff}\\sqrt{${p}}`
        ],
        pedagogicalRule: 'برای جمع و تفریق رادیکال‌ها، ابتدا هر عدد را به حاصل‌ضرب یک مربع کامل در عدد اول تجزیه کنید.'
      };
    }

    if (activeTpl === 3) {
      // Template 3: Scientific Notation Division
      const b = (seedCounter % 4) + 2; // 2..5
      const q = (seedCounter % 3) + 2; // 2..4
      const a = b * q;
      const expTop = (seedCounter % 5) + 4; // 4..8
      const expBot = -((seedCounter % 3) + 2); // -2..-4
      const finalExp = expTop - expBot;

      return {
        id: `proc-3-${seedCounter}`,
        templateName: 'الگوریتم ۳: محاسبات کسری نماد علمی',
        difficulty,
        promptText: `نماد علمی حاصل عبارت کسری زیر کدام است (کد تصادفی #${seedCounter * 31}):`,
        promptLatex: `S = \\frac{${a} \\times 10^{${expTop}}}{${b} \\times 10^{${expBot}}}`,
        options: [
          { id: 1, latex: `${q} \\times 10^{${expTop + expBot}}`, trapNote: 'تله: جمع کردن توان مخرج با صورت به‌جای کم کردن توان منفی!' },
          { id: 2, latex: `${q} \\times 10^{${finalExp - 1}}`, trapNote: 'تله: خطا در جابه‌جایی ممیز.' },
          { id: 3, latex: `${q} \\times 10^{${finalExp}}` },
          { id: 4, latex: `${a * b} \\times 10^{${finalExp}}`, trapNote: 'تله: ضرب ضرایب عددی به‌جای تقسیم آن‌ها.' }
        ],
        correctId: 3,
        stepsLatex: [
          `\\frac{${a}}{${b}} = ${q}`,
          `\\frac{10^{${expTop}}}{10^{${expBot}}} = 10^{${expTop} - (${expBot})} = 10^{${finalExp}}`,
          `S = ${q} \\times 10^{${finalExp}}`
        ],
        pedagogicalRule: 'در تقسیم توان‌ها با پایه ۱۰، توان مخرج از توان صورت کم می‌شود: منفی در منفی تبدیل به مثبت می‌گردد.'
      };
    }

    if (activeTpl === 4) {
      // Template 4: Rationalizing the Denominator
      const r = [3, 5, 6, 7][seedCounter % 4];
      const multK = (seedCounter % 4) + 2;
      const num = r * multK;

      return {
        id: `proc-4-${seedCounter}`,
        templateName: 'الگوریتم ۴: گویا کردن مخرج کسر رادیکالی',
        difficulty,
        promptText: `پس از گویا کردن مخرج و ساده‌سازی کامل، حاصل کسر زیر کدام است (کد تصادفی #${seedCounter * 41}):`,
        promptLatex: `F = \\frac{${num}}{\\sqrt{${r}}}`,
        options: [
          { id: 1, latex: `${num}\\sqrt{${r}}`, trapNote: 'تله: فراموش کردن تقسیم صورت بر مخرج گویا شده.' },
          { id: 2, latex: `\\frac{\\sqrt{${r}}}{${multK}}`, trapNote: 'تله: معکوس کردن ضریب ساده شده.' },
          { id: 3, latex: `${multK}\\sqrt{${r}}` },
          { id: 4, latex: `${multK}`, trapNote: 'تله: حذف کامل رادیکال از صورت کسر.' }
        ],
        correctId: 3,
        stepsLatex: [
          `F = \\frac{${num}}{\\sqrt{${r}}} \\times \\frac{\\sqrt{${r}}}{\\sqrt{${r}}} = \\frac{${num}\\sqrt{${r}}}{${r}}`,
          `F = \\frac{${num}}{${r}}\\sqrt{${r}} = ${multK}\\sqrt{${r}}`
        ],
        pedagogicalRule: 'برای گویا کردن مخرج تک‌جمله‌ای √r، صورت و مخرج را در √r ضرب کرده و سپس ضریب عددی را ساده می‌کنیم.'
      };
    }

    // Template 5: Multi-chapter (Linear Equation & Algebraic Identity)
    const m = (seedCounter % 4) + 2;
    const x0 = (seedCounter % 3) + 1;
    const b = (seedCounter % 5) - 2;
    const y0 = m * x0 + b;

    return {
      id: `proc-5-${seedCounter}`,
      templateName: 'الگوریتم ۵: معادله خط و مقدار عبارت جبری',
      difficulty,
      promptText: `اگر نقطه A(${x0}, y) روی خط زیر قرار داشته باشد، مقدار عرض نقطه (y) کدام است (کد تصادفی #${seedCounter * 53}):`,
      promptLatex: `y = ${m}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} \\quad , \\quad x = ${x0}`,
      options: [
        { id: 1, latex: `${y0}` },
        { id: 2, latex: `${m * x0 - b}`, trapNote: 'تله: اشتباه در علامت عرض از مبدأ (b).' },
        { id: 3, latex: `${m + x0 + b}`, trapNote: 'تله: جمع کردن شیب با طول نقطه به‌جای ضرب.' },
        { id: 4, latex: `${y0 + m}`, trapNote: 'تله: اشتباه محاسباتی در جایگذاری x.' }
      ],
      correctId: 1,
      stepsLatex: [
        `y = ${m}(${x0}) ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`,
        `y = ${m * x0} ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} = ${y0}`
      ],
      pedagogicalRule: 'هر نقطه واقع بر یک خط، در معادله آن خط صدق می‌کند؛ کافی است طول نقطه را به جای x قرار دهیم.'
    };
  }, [selectedTemplate, difficulty, seedCounter]);

  const handleSelectOption = (optId: number) => {
    setSelectedOption(optId);
    if (optId === currentQuestion.correctId) {
      setSolvedStreak((s) => s + 1);
    } else {
      setSolvedStreak(0);
    }
  };

  const generateNewQuestion = () => {
    setSelectedOption(null);
    setSeedCounter((prev) => prev + 1);
    setTotalGeneratedCount((c) => c + 1);
  };

  // Helper for Chapter 1 Set operations
  const setLabData = useMemo(() => {
    const parseSet = (str: string) =>
      Array.from(
        new Set(
          str
            .split(/[،,]/)
            .map((s) => s.trim())
            .filter(Boolean)
        )
      );
    const A = parseSet(setAInput);
    const B = parseSet(setBInput);
    const union = Array.from(new Set([...A, ...B]));
    const intersection = A.filter((x) => B.includes(x));
    const diffAB = A.filter((x) => !B.includes(x));
    const diffBA = B.filter((x) => !A.includes(x));
    return { A, B, union, intersection, diffAB, diffBA, subsetsA: Math.pow(2, A.length) };
  }, [setAInput, setBInput]);

  const currentChapterObj =
    ALL_8_CHAPTERS.find((c) => c.chapterNum === activeChapter) || ALL_8_CHAPTERS[0];

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-teal-200 p-4 md:p-6 my-6">
      {/* Phase 7 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-teal-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-900 mb-2">
            🚀 فاز ۷ فعال شد: موتور تولید بی‌نهایت سوال پویا + آزمایشگاه تعاملی ۸ فصل کامل
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            موتور الگوریتمی سوالات غیرتکراری (Procedural Engine) و پوشش کامل فصل‌های ۱ تا ۸
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            تولید نامحدود سوال جدید با اعداد تصادفی خوش‌تعریف و پاسخ تشریحی خودکار + شبیه‌ساز تعاملی هر ۸ فصل کتاب ریاضی نهم
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('procedural')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'procedural'
                ? 'bg-teal-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🎲 ۱. موتور تولید بی‌نهایت سوال پویا
          </button>
          <button
            onClick={() => setSubTab('chapters')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'chapters'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📚 ۲. آزمایشگاه تعاملی هر ۸ فصل کتاب (فصل ۱ تا ۸)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: PROCEDURAL INFINITE QUESTION GENERATOR */}
      {subTab === 'procedural' && (
        <div className="space-y-5">
          {/* Control Bar */}
          <div className="bg-gradient-to-l from-teal-50 to-emerald-50 border border-teal-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-teal-950">قالب الگوریتم:</span>
              {[
                { id: 0, label: 'ترکیبی هوشمند (همه تیپ‌ها)' },
                { id: 1, label: 'توان صحیح و منفی' },
                { id: 2, label: 'ساده‌سازی رادیکال‌ها' },
                { id: 3, label: 'کسری نماد علمی' },
                { id: 4, label: 'گویا کردن مخرج' },
                { id: 5, label: 'معادله خط و جبر' }
              ].map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => {
                    setSelectedTemplate(tpl.id);
                    setSelectedOption(null);
                    setSeedCounter((s) => s + 1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedTemplate === tpl.id
                      ? 'bg-teal-700 text-white shadow'
                      : 'bg-white text-slate-700 border border-teal-200 hover:bg-teal-100/50'
                  }`}
                >
                  {tpl.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white px-3 py-1.5 rounded-xl border border-teal-200 text-xs font-bold text-teal-900">
                🔥 زنجیره پاسخ صحیح: {solvedStreak} | سوالات تولیدشده: {totalGeneratedCount}
              </div>
              <button
                onClick={generateNewQuestion}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs md:text-sm font-extrabold shadow-md transition-all"
              >
                🎲 تولید سوال جدید با اعداد تازه
              </button>
            </div>
          </div>

          {/* Generated Question Card */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-lg bg-teal-100 text-teal-900 text-xs font-extrabold">
                {currentQuestion.templateName}
              </span>
              <div className="flex items-center gap-1.5">
                {(['مدارس عادی', 'نمونه دولتی', 'تیزهوشان (سمپاد)'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setDifficulty(lvl);
                      setSelectedOption(null);
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                      difficulty === lvl
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm md:text-base font-bold text-slate-800">
              {currentQuestion.promptText}
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <Latex math={currentQuestion.promptLatex} block />
            </div>

            {/* Dynamic Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const isCorrect = opt.id === currentQuestion.correctId;
                let style = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                  } else if (isSelected) {
                    style = 'border-rose-500 bg-rose-50 text-rose-950 font-bold';
                  }
                }
                return (
                  <div key={opt.id} className="flex flex-col">
                    <button
                      onClick={() => handleSelectOption(opt.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${style}`}
                    >
                      <span className="text-xs font-bold">گزینه {opt.id}:</span>
                      <Latex math={opt.latex} />
                    </button>
                    {selectedOption !== null && opt.trapNote && (
                      <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1 mt-1">
                        ⚠️ {opt.trapNote}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Auto-Generated Step-by-Step Solution */}
            {selectedOption !== null && (
              <div className="mt-4 bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-teal-950">
                    ✅ راه‌حل تشریحی تولیدشده توسط موتور الگوریتمی:
                  </span>
                  <button
                    onClick={generateNewQuestion}
                    className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-bold"
                  >
                    سوال بعدی ⬅
                  </button>
                </div>
                {currentQuestion.stepsLatex.map((step, i) => (
                  <div key={i} className="bg-white border border-teal-100 rounded-lg p-2">
                    <Latex math={step} block />
                  </div>
                ))}
                <div className="text-xs font-bold text-indigo-950 bg-indigo-100/70 px-3 py-2 rounded-lg">
                  📌 قانون کلیدی: {currentQuestion.pedagogicalRule}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: ALL 8 CHAPTERS INTERACTIVE REGISTRY & LABS */}
      {subTab === 'chapters' && (
        <div className="space-y-6">
          {/* 8 Chapters Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
            {ALL_8_CHAPTERS.map((ch) => (
              <button
                key={ch.chapterNum}
                onClick={() => setActiveChapter(ch.chapterNum)}
                className={`p-2.5 rounded-xl border text-right transition-all ${
                  activeChapter === ch.chapterNum
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-md'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="text-[11px] opacity-80">فصل {ch.chapterNum}</div>
                <div className="text-xs font-extrabold truncate">
                  {ch.title.replace(/^فصل \d+:\s*/, '')}
                </div>
              </button>
            ))}
          </div>

          {/* Active Chapter Overview & Formulas */}
          <div className="border border-indigo-200 rounded-2xl p-5 bg-gradient-to-b from-indigo-50/40 to-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-900 text-xs font-bold ml-2">
                  {currentChapterObj.pages}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-teal-100 text-teal-900 text-xs font-bold">
                  {currentChapterObj.badge}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">
                  {currentChapterObj.title}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{currentChapterObj.summary}</p>
              </div>
            </div>

            {/* Key Formulas Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {currentChapterObj.keyFormulas.map((kf, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-between"
                >
                  <div className="text-xs font-bold text-indigo-900 mb-2">🔹 {kf.title}:</div>
                  <div className="bg-slate-50 rounded-lg p-2">
                    <Latex math={kf.latex} block />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs font-bold text-amber-950">
              💡 {currentChapterObj.examTip}
            </div>

            {/* Interactive Chapter-Specific Simulator */}
            {activeChapter === 1 && (
              <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-extrabold text-indigo-950">
                  🧪 آزمایشگاه زنده فصل ۱ (محاسبه‌گر اجتماع، اشتراک، تفاضل و نمودار ون):
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      اعضای مجموعه A (با ویرگول جدا کنید):
                    </label>
                    <input
                      type="text"
                      value={setAInput}
                      onChange={(e) => setSetAInput(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      اعضای مجموعه B (با ویرگول جدا کنید):
                    </label>
                    <input
                      type="text"
                      value={setBInput}
                      onChange={(e) => setSetBInput(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                  <div className="bg-indigo-50 p-2.5 rounded-lg border border-indigo-200">
                    <div className="font-bold text-indigo-900">اجتماع (A ∪ B):</div>
                    <div dir="ltr" className="font-mono mt-1">
                      {`{ ${setLabData.union.join(', ')} }`}
                    </div>
                  </div>
                  <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                    <div className="font-bold text-emerald-900">اشتراک (A ∩ B):</div>
                    <div dir="ltr" className="font-mono mt-1">
                      {setLabData.intersection.length
                        ? `{ ${setLabData.intersection.join(', ')} }`
                        : '∅'}
                    </div>
                  </div>
                  <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                    <div className="font-bold text-amber-900">تفاضل (A - B):</div>
                    <div dir="ltr" className="font-mono mt-1">
                      {setLabData.diffAB.length ? `{ ${setLabData.diffAB.join(', ')} }` : '∅'}
                    </div>
                  </div>
                  <div className="bg-purple-50 p-2.5 rounded-lg border border-purple-200">
                    <div className="font-bold text-purple-900">زیرمجموعه‌های A:</div>
                    <div className="mt-1 font-extrabold">
                      2^{setLabData.A.length} = {setLabData.subsetsA} زیرمجموعه
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeChapter === 5 && (
              <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-extrabold text-indigo-950">
                  🧪 آزمایشگاه زنده فصل ۵ (محاسبه‌گر اتحاد مربع دوجمله‌ای و مزدوج):
                </h4>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="text-xs font-bold">
                    مقدار جمله اول (a = {algA}):
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={algA}
                      onChange={(e) => setAlgA(Number(e.target.value))}
                      className="block w-40 mt-1"
                    />
                  </label>
                  <label className="text-xs font-bold">
                    مقدار جمله دوم (b = {algB}):
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={algB}
                      onChange={(e) => setAlgB(Number(e.target.value))}
                      className="block w-40 mt-1"
                    />
                  </label>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <Latex
                    math={`(${algA} + ${algB})^2 = ${algA}^2 + 2(${algA})(${algB}) + ${algB}^2 = ${
                      algA * algA
                    } + ${2 * algA * algB} + ${algB * algB} = ${(algA + algB) ** 2}`}
                    block
                  />
                  <Latex
                    math={`(${algA} - ${algB})(${algA} + ${algB}) = ${algA}^2 - ${algB}^2 = ${
                      algA * algA - algB * algB
                    }`}
                    block
                  />
                </div>
              </div>
            )}

            {activeChapter === 6 && (
              <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-extrabold text-indigo-950">
                  🧪 آزمایشگاه زنده فصل ۶ (رسم تعاملی معادله خط y = mx + b):
                </h4>
                <div className="flex flex-wrap items-center gap-6">
                  <label className="text-xs font-bold">
                    شیب خط (m = {slopeM}):
                    <input
                      type="range"
                      min={-4}
                      max={4}
                      step={0.5}
                      value={slopeM}
                      onChange={(e) => setSlopeM(Number(e.target.value))}
                      className="block w-44 mt-1"
                    />
                  </label>
                  <label className="text-xs font-bold">
                    عرض از مبدأ (b = {interceptB}):
                    <input
                      type="range"
                      min={-5}
                      max={5}
                      step={1}
                      value={interceptB}
                      onChange={(e) => setInterceptB(Number(e.target.value))}
                      className="block w-44 mt-1"
                    />
                  </label>
                  <div className="bg-indigo-50 px-3 py-2 rounded-lg border border-indigo-200 text-xs font-bold">
                    معادله فعلی:{' '}
                    <Latex
                      math={`y = ${slopeM}x ${
                        interceptB >= 0 ? `+ ${interceptB}` : `- ${Math.abs(interceptB)}`
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeChapter === 8 && (
              <div className="bg-white border-2 border-indigo-200 rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-extrabold text-indigo-950">
                  🧪 آزمایشگاه زنده فصل ۸ (محاسبه سه‌بعدی حجم کره و مخروط):
                </h4>
                <div className="flex flex-wrap items-center gap-6">
                  <label className="text-xs font-bold">
                    شعاع قاعده / کره (r = {radiusR}):
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={radiusR}
                      onChange={(e) => setRadiusR(Number(e.target.value))}
                      className="block w-44 mt-1"
                    />
                  </label>
                  <label className="text-xs font-bold">
                    ارتفاع مخروط (h = {heightH}):
                    <input
                      type="range"
                      min={1}
                      max={12}
                      value={heightH}
                      onChange={(e) => setHeightH(Number(e.target.value))}
                      className="block w-44 mt-1"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <div className="text-xs font-bold text-indigo-900">حجم کره به شعاع {radiusR}:</div>
                    <Latex
                      math={`V_{\\text{sphere}} = \\frac{4}{3}\\pi (${radiusR})^3 = \\frac{${
                        4 * radiusR ** 3
                      }}{3}\\pi \\approx ${(
                        (4 / 3) *
                        Math.PI *
                        Math.pow(radiusR, 3)
                      ).toFixed(1)}`}
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-teal-900">
                      حجم مخروط با شعاع {radiusR} و ارتفاع {heightH}:
                    </div>
                    <Latex
                      math={`V_{\\text{cone}} = \\frac{1}{3}\\pi (${radiusR})^2 (${heightH}) = \\frac{${
                        radiusR ** 2 * heightH
                      }}{3}\\pi \\approx ${(
                        (1 / 3) *
                        Math.PI *
                        radiusR ** 2 *
                        heightH
                      ).toFixed(1)}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
