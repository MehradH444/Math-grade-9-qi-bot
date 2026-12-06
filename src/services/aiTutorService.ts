import { ExplanationTone, SchoolLevel } from '@/types/curriculum';

export type TutorMode = 'socratic' | 'direct';

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  formulaLatex?: string;
  socraticQuestion?: string;
  examTrapWarning?: string;
  timestamp: string;
}

export interfaceRagKnowledgeNode {
  id: string;
  keywords: string[];
  topicTitle: string;
  formulaLatex: string;
  socraticPrompts: Record<ExplanationTone, string>;
  directAnswers: Record<ExplanationTone, string>;
  levelDeepDive: Record<SchoolLevel, string>;
  examTrap: string;
}

export interface HandwritingInspectionSample {
  id: string;
  title: string;
  studentTopic: string;
  studentWrittenLatex: string;
  errorLineIndex: number;
  stepsAnalysis: {
    lineNumber: number;
    latex: string;
    isCorrect: boolean;
    comment: string;
  }[];
  correctedLatex: string;
  diagnosisSummary: string;
  prerequisiteFix: string;
}

const CHAPTER4_RAG_NODES: interfaceRagKnowledgeNode[] = [
  {
    id: 'rag-negative-power',
    keywords: ['توان منفی', 'منفی', 'معکوس', 'وارون', 'کسر', '^-', 'a^-n'],
    topicTitle: 'قانون توان منفی و معکوس کردن پایه',
    formulaLatex: 'a^{-n} = \\frac{1}{a^n} \\quad , \\quad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^{+n}',
    socraticPrompts: {
      simple:
        'فکر کن توان منفی مثل یک بلیت آسانسور است! وقتی عددی در صورت کسر توان منفی دارد و از آسانسور استفاده می‌کند تا به مخرج برود، چه اتفاقی برای علامتِ توانش می‌افتد؟',
      standard:
        'طبق تعریف کتاب درسی صفحه ۵۹، برای تبدیل توان منفی به توان مثبت، باید چه تغییری در جای صورت و مخرج پایه ایجاد کنیم؟',
      advanced:
        'با توجه به اینکه $a^{-n}$ وارون ضربی $a^n$ در گروه ضربی اعداد حقیقی ناصفر است، چرا حاصل ضرب $a^n \\times a^{-n}$ برابر با $a^0 = 1$ می‌شود؟',
    },
    directAnswers: {
      simple:
        'توان منفی اصلاً عدد را منفی نمی‌کند! فقط می‌گوید جای صورت و مخرج را برعکس کن تا توان مثبت شود. مثلاً ۲ به توان منفی ۳ می‌شود ۱ تقسیم بر ۲ به توان مثبت ۳ یعنی ۱/۸.',
      standard:
        'هر عدد غیرصفر به توان منفی $n$ برابر است با معکوس آن عدد به توان مثبت $n$. در کسرها کافی است جای صورت و مخرج را عوض کرده و علامت توان را مثبت کنیم.',
      advanced:
        'در ساختار جبری توان‌های صحیح، $a^{-n} = (a^{-1})^n = (\\frac{1}{a})^n$ است. اگر در عبارت کسری جمع و تفریق وجود داشت (مثل $a^{-1} + b^{-1}$)، ابتدا هر کدام را جداگانه به $\\frac{1}{a} + \\frac{1}{b}$ تبدیل کرده و مخرج مشترک $\\frac{a+b}{ab}$ می‌گیریم.',
    },
    levelDeepDive: {
      normal: 'در امتحان مدرسه حتماً سوالی مثل $(\\frac{2}{3})^{-2}$ می‌آید که با معکوس کردن کسر برابر $(\\frac{3}{2})^2 = \\frac{9}{4}$ می‌شود.',
      nemooneh: 'در آزمون نمونه دولتی عبارت‌هایی مثل $(2^{-1} + 3^{-1})^{-1}$ مطرح می‌شود؛ ابتدا داخل پرانتز را جمع بزنید ($\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}$) و بعد معکوس کنید ($\\frac{6}{5}$).',
      sampad: 'در سوالات تیزهوشان، معادلات توانی با توان منفی مانند $4^{-x} = \\frac{1}{64}$ را با تبدیل به پایه مشترک $2^{-2x} = 2^{-6} \\Rightarrow x=3$ حل کنید.',
    },
    examTrap: 'تله خطرناک: توان منفی هیچ‌وقت علامت پایه را تغییر نمی‌دهد! مثلاً $3^{-2} = +\\frac{1}{9}$ است، نه $-9$ و نه $-\\frac{1}{9}$.',
  },
  {
    id: 'rag-zero-power-parentheses',
    keywords: ['توان صفر', 'پرانتز', 'منفی به توان', 'زوج', '(-3)^2', '-3^2', '^0'],
    topicTitle: 'توان صفر و نقش حیاتی پرانتز در اعداد منفی',
    formulaLatex: '(-a)^{2k} = +a^{2k} \\quad \\neq \\quad -a^{2k} = -(a^{2k}) \\quad , \\quad (a)^0 = 1 \\;(a \\neq 0)',
    socraticPrompts: {
      simple:
        'به این دو عبارت دقت کن: در $(-3)^2$ پرانتز مثل یک کمربند ایمنی منفی را به ۳ بسته است، اما در $-3^2$ کمربندی وجود ندارد. به نظرت در کدام‌یک علامت منفی هم دو بار در خودش ضرب می‌شود؟',
      standard:
        'تفاوت پایه توان در دو عبارت $(-5)^0$ و $-5^0$ چیست؟ در کدام حالت علامت منفی زیر نفوذ توان صفر قرار ندارد؟',
      advanced:
        'در عبارت $(x-3)^0 = 1$، چرا باید حتماً شرط دامنه $x \\neq 3$ را بررسی کنیم؟ اگر پایه صفر شود چه ابهامی رخ می‌دهد؟',
    },
    directAnswers: {
      simple:
        'وقتی منفی داخل پرانتز باشد و توان زوج یا صفر روی پرانتز بنشیند، منفی را هم مثبت می‌کند؛ مثلاً $(-4)^2 = +16$ و $(-7)^0 = +1$. اما اگر پرانتز نباشد، منفی بیرون منتظر می‌ماند و جواب منفی می‌ماند: $-4^2 = -16$ و $-7^0 = -1$.',
      standard:
        'هر عدد حقیقی غیرصفر به توان صفر برابر ۱ است. اما اگر علامت منفی بیرون پرانتز باشد (مانند $-a^0$)، ابتدا $a^0 = 1$ محاسبه شده و سپس منفی اعمال می‌شود که حاصل را برابر $-1$ می‌کند.',
      advanced:
        'طبق اولویت عملگرهای جبری، عملگر توان (Exponentiation) مقدم بر قرینه‌سازی (Unary Negation) است؛ بنابراین $-x^n \\equiv -(x^n)$. همچنین عبارت $0^0$ در ریاضیات پایه تعریف‌نشده است.',
    },
    levelDeepDive: {
      normal: 'سوال قطعی امتحان نوبت اول: حاصل $(-2)^4 - 2^4$ چقدر است؟ چون اولی $+16$ و دومی $-16$ است، حاصل صفر می‌شود!',
      nemooneh: 'ترکیب توان صفر و رادیکال‌ها: حاصل $(\\sqrt{5} - \\pi)^0 - (\\sqrt{2})^0$ برابر است با $1 - 1 = 0$.',
      sampad: 'در معادله $(x^2 - 4)^{x-2} = 1$ سه حالت را بررسی کنید: ۱) توان صفر و پایه ناصفر ($x=2$ که پایه را صفر می‌کند پس غیرقابل قبول است!)، ۲) پایه برابر ۱، ۳) پایه برابر $-1$ و توان زوج.',
    },
    examTrap: 'تله امتحانی: عبارت $-5^0$ برابر با $-1$ است، نه $+1$! چون توان صفر فقط روی عدد ۵ قرار دارد.',
  },
  {
    id: 'rag-scientific-notation',
    keywords: ['نماد علمی', 'علمی', '10^', 'ممیز', 'اعشار', 'بزرگ', 'کوچک'],
    topicTitle: 'نمایش اعداد با نماد علمی (Scientific Notation)',
    formulaLatex: 'N = a \\times 10^{n} \\quad , \\quad 1 \\le |a| < 10 \\; , \\; n \\in \\mathbb{Z}',
    socraticPrompts: {
      simple:
        'در قانون نماد علمی، عددِ قبل از ضربدر ده ($a$) فقط اجازه دارد یک رقم غیرصفر قبل از ممیز داشته باشد (بین ۱ تا ۹.۹۹). اگر عدد ما $0.00045$ باشد، ممیز باید چند خانه به راست بپرد تا بین ۴ و ۵ قرار بگیرد؟',
      standard:
        'وقتی ممیز یک عدد بسیار کوچک (بین ۰ و ۱) را به سمت راست حرکت می‌دهیم تا به فرم $a \\times 10^n$ برسیم، توان $n$ مثبت می‌شود یا منفی؟',
      advanced:
        'چگونه می‌توانیم تعداد ارقام عدد $N = 2^{12} \\times 5^9$ را با تبدیل به فرم نماد علمی استاندارد بدون ضرب مستقیم محاسبه کنیم؟',
    },
    directAnswers: {
      simple:
        'برای نوشتن نماد علمی، ممیز را طوری جابه‌جا کن که فقط یک رقم (از ۱ تا ۹) سمت چپ ممیز بماند. اگر عدد اولیه بزرگ بود توانِ ۱۰ مثبت می‌شود و اگر عدد اولیه کوچک و اعشاری (صفر ممیز...) بود توانِ ۱۰ منفی می‌شود.',
      standard:
        'هر عدد را به صورت $a \\times 10^n$ می‌نویسیم که در آن $1 \\le |a| < 10$ و $n$ عددی صحیح است. جابه‌جایی ممیز به چپ به توان ۱۰ اضافه می‌کند و جابه‌جایی به راست از توان ۱۰ کم می‌کند.',
      advanced:
        'برای یافتن نماد علمی حاصل‌ضرب‌های بزرگ مانند $2^{12} \\times 5^9$، آن را به صورت $2^3 \\times (2 \\times 5)^9 = 8 \\times 10^9$ تجزیه می‌کنیم که مستقیماً در فرم استاندارد نماد علمی قرار دارد.',
    },
    levelDeepDive: {
      normal: 'تبدیل مستقیم اعداد کتاب درسی مثل فاصله زمین تا خورشید ($1.496 \\times 10^8$) یا قطر سلول ($3.5 \\times 10^{-6}$).',
      nemooneh: 'وقتی عدد از قبل توان ۱۰ دارد، مثل $450 \\times 10^{-5}$، ابتدا ۴۵۰ را به $4.5 \\times 10^2$ تبدیل کنید و سپس توان‌ها را جمع بزنید: $4.5 \\times 10^{-3}$.',
      sampad: 'مقایسه و جمع اعداد با نماد علمی: برای جمع $3 \\times 10^8 + 5 \\times 10^7$، ابتدا توان‌ها را یکسان کنید: $30 \\times 10^7 + 5 \\times 10^7 = 35 \\times 10^7 = 3.5 \\times 10^8$.',
    },
    examTrap: 'تله امتحانی: نوشتن $25 \\times 10^4$ یا $0.4 \\times 10^{-3}$ به عنوان نماد علمی غلط است! عدد پایه حتماً باید بین ۱ و ۱۰ باشد ($2.5 \\times 10^5$ و $4 \\times 10^{-4}$).',
  },
  {
    id: 'rag-radicals-abs',
    keywords: ['رادیکال', 'ریشه', 'فرجه', 'قدرمطلق', 'سوم', 'زوج', 'فرد', 'sqrt'],
    topicTitle: 'ریشه‌گیری، توان کسری و خاصیت قدرمطلق در فرجه‌های زوج',
    formulaLatex: '\\sqrt[2k]{a^{2k}} = |a| \\quad , \\quad \\sqrt[2k+1]{a^{2k+1}} = a \\quad , \\quad a^{\\frac{m}{n}} = \\sqrt[n]{a^m}',
    socraticPrompts: {
      simple:
        'فرجه زوج (مثل رادیکال معمولی) مثل یک ماشین لباسشویی است که هر عدد منفی به توان ۲ برود را تمیز و مثبت تحویل می‌دهد! پس اگر زیر رادیکال $(-6)^2$ باشد، خروجی مثبت ۶ است یا منفی ۶؟',
      standard:
        'چرا طبق قضیه کتاب درسی، حاصل $\\sqrt{x^2}$ برابر با $|x|$ است، اما حاصل $\\sqrt[3]{x^3}$ بدون قدرمطلق برابر با خودِ $x$ می‌شود؟',
      advanced:
        'اگر بدانیم $a < b < 0$ است، علامت عبارت داخل قدرمطلق در $\\sqrt{(a-b)^2} + \\sqrt[3]{(a+b)^3}$ چگونه تعیین می‌شود و خروجی نهایی بدون قدرمطلق چیست؟',
    },
    directAnswers: {
      simple:
        'هر وقت توان و فرجه رادیکال با هم برابر بودند و خط خوردند، یک قانون ساده داریم: اگر فرجه زوج بود (۲، ۴، ...) جواب حتماً داخل قدرمطلق $|a|$ می‌رود تا مثبت شود؛ اما اگر فرجه فرد بود (۳، ۵، ...) همان عدد با علامت خودش بیرون می‌آید.',
      standard:
        'در ریشه‌های با فرجه زوج، زیر رادیکال و خروجی رادیکال هر دو نامنفی هستند؛ بنابراین $\\sqrt{a^2} = |a|$ است. همچنین برای تبدیل توان کسری $a^{\\frac{m}{n}}$، صورت $m$ توان و مخرج $n$ فرجه رادیکال است.',
      advanced:
        'برای ساده‌سازی $\\sqrt{(x-y)^2} = |x-y|$، ابتدا علامت $x-y$ را تعیین می‌کنیم: اگر $x < y$ باشد، عبارت منفی است و برای خروج از قدرمطلق باید در یک منفی ضرب شود تا مثبت گردد: $|x-y| = y-x$.',
    },
    levelDeepDive: {
      normal: 'محاسبه مستقیم: $\\sqrt{(-7)^2} + \\sqrt[3]{(-2)^3} = |-7| + (-2) = 7 - 2 = 5$.',
      nemooneh: 'ساده‌سازی رادیکال‌های عددی بدون ماشین‌حساب: $\\sqrt{1 - \\sqrt{2}}^2 = |1 - \\sqrt{2}| = \\sqrt{2} - 1$ (چون $\\sqrt{2} \\approx 1.41 > 1$).',
      sampad: 'ساده‌سازی رادیکال‌های مرکب با اتحاد مربع کامل: $\\sqrt{7 - 2\\sqrt{10}} = \\sqrt{(\\sqrt{5} - \\sqrt{2})^2} = |\\sqrt{5} - \\sqrt{2}| = \\sqrt{5} - \\sqrt{2}$.',
    },
    examTrap: 'تله پرتکرار سمپاد و نمونه: نوشتن $\\sqrt{(1-\\sqrt{3})^2} = 1-\\sqrt{3}$ غلط است! چون $1-\\sqrt{3}$ منفی است، قرینه آن یعنی $\\sqrt{3}-1$ از قدرمطلق بیرون می‌آید.',
  },
  {
    id: 'rag-rationalize-operations',
    keywords: ['گویا', 'مخرج', 'مزدوج', 'جمع رادیکال', 'ضرب رادیکال', 'گویا کردن'],
    topicTitle: 'اعمال روی رادیکال‌ها و گویا کردن مخرج کسرها',
    formulaLatex: '\\frac{c}{\\sqrt{a}} \\times \\frac{\\sqrt{a}}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a} \\quad , \\quad \\frac{c}{\\sqrt{a}-\\sqrt{b}} \\times \\frac{\\sqrt{a}+\\sqrt{b}}{\\sqrt{a}+\\sqrt{b}} = \\frac{c(\\sqrt{a}+\\sqrt{b})}{a-b}',
    socraticPrompts: {
      simple:
        'وقتی در مخرج کسر $\\sqrt{3}$ داریم، باید صورت و مخرج را در چه رادیکالی ضرب کنیم تا رادیکالِ مخرج به توان ۲ برسد و رادیکالش از بین برود؟',
      standard:
        'برای جمع کردن دو رادیکال مثل $\\sqrt{12} + \\sqrt{27}$، چرا نمی‌توانیم ۱۲ و ۲۷ را زیر یک رادیکال جمع بزنیم؟ اول باید چه کاری روی ۱۲ و ۲۷ انجام دهیم؟',
      advanced:
        'اگر در مخرج کسر عبارت $\\sqrt[3]{4}$ (با فرجه ۳) داشته باشیم، چرا ضرب کردن در خودِ $\\sqrt[3]{4}$ مخرج را گویا نمی‌کند و عامل گویاکننده صحیح چیست؟',
    },
    directAnswers: {
      simple:
        'برای گویا کردن مخرج، اگر فقط یک رادیکال مثل $\\sqrt{5}$ در مخرج بود، صورت و مخرج را در همان $\\sqrt{5}$ ضرب کن. و برای جمع رادیکال‌ها، اول اعداد را تجزیه کن تا رادیکال‌های هم‌خانواده بسازی (مثلاً $\\sqrt{12} = 2\\sqrt{3}$).',
      standard:
        'جمع و تفریق رادیکال‌ها فقط زمانی ممکن است که فرجه‌ها و اعداد زیر رادیکال کاملاً یکسان باشند ($a\\sqrt{c} + b\\sqrt{c} = (a+b)\\sqrt{c}$). برای گویا کردن مخرج $\\sqrt[n]{a^m}$ نیز صورت و مخرج را در $\\sqrt[n]{a^{n-m}}$ ضرب می‌کنیم.',
      advanced:
        'در مخرج‌های دوجمله‌ای رادیکالی از اتحاد مزدوج $(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b}) = a-b$ استفاده می‌کنیم. این تکنیک پایه حل مجموع‌های تلسکوپی مانند $\\sum_{k=1}^{99} \\frac{1}{\\sqrt{k+1}+\\sqrt{k}} = \\sqrt{100}-\\sqrt{1} = 9$ است.',
    },
    levelDeepDive: {
      normal: 'گویا کردن کسرهای تک‌جمله‌ای مانند $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$ و جمع $\\sqrt{8} + \\sqrt{18} = 2\\sqrt{2} + 3\\sqrt{2} = 5\\sqrt{2}$.',
      nemooneh: 'گویا کردن با فرجه ۳: در $\\frac{2}{\\sqrt[3]{2}}$ چون پایه توان ۱ دارد و فرجه ۳ است، صورت و مخرج را در $\\sqrt[3]{2^2} = \\sqrt[3]{4}$ ضرب می‌کنیم تا مخرج برابر ۲ شود.',
      sampad: 'گویا کردن مخرج‌های دو جمله‌ای و مجموع‌های تلسکوپی رادیکالی با ضرب در عامل مزدوج.',
    },
    examTrap: 'تله امتحانی: هرگز در جمع رادیکال‌ها اعداد زیر رادیکال را با هم جمع نکنید! $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$ است، نه $\\sqrt{25} = 5$.',
  },
];

export const HANDWRITING_INSPECTION_SAMPLES: HandwritingInspectionSample[] = [
  {
    id: 'hw-sample-1',
    title: 'نمونه ۱: اشتباه در جمع رادیکال‌ها (مدارس عادی)',
    studentTopic: 'محاسبه عبارت رادیکالی صفحه ۶۸ کتاب درسی',
    studentWrittenLatex: '\\sqrt{18} + \\sqrt{8} = \\sqrt{18 + 8} = \\sqrt{26}',
    errorLineIndex: 2,
    stepsAnalysis: [
      {
        lineNumber: 1,
        latex: '\\text{صورت سوال: } \\sqrt{18} + \\sqrt{8}',
        isCorrect: true,
        comment: 'صورت سوال به درستی نوشته شده است.',
      },
      {
        lineNumber: 2,
        latex: '= \\sqrt{18 + 8} = \\sqrt{26}',
        isCorrect: false,
        comment: '❌ خطای مفهومی: رادیکال روی عمل جمع پخش نمی‌شود! هرگز نباید اعداد زیر دو رادیکال را در جمع با هم جمع کنید.',
      },
    ],
    correctedLatex: '\\sqrt{18} + \\sqrt{8} = \\sqrt{9 \\times 2} + \\sqrt{4 \\times 2} = 3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2}',
    diagnosisSummary: 'دانش‌آموز قانون ضرب رادیکال‌ها را به اشتباه برای جمع رادیکال‌ها به کار برده است.',
    prerequisiteFix: 'مرور درس ۴ فصل ۴ (ساده‌سازی رادیکال‌ها با تجزیه به مربع کامل و جمع رادیکال‌های متشابه).',
  },
  {
    id: 'hw-sample-2',
    title: 'نمونه ۲: فراموش کردن قدرمطلق در فرجه زوج (نمونه دولتی)',
    studentTopic: 'ساده‌سازی رادیکال با عبارت منفی زیر توان ۲',
    studentWrittenLatex: '\\sqrt{(1 - \\sqrt{5})^2} = 1 - \\sqrt{5}',
    errorLineIndex: 2,
    stepsAnalysis: [
      {
        lineNumber: 1,
        latex: '\\text{صورت سوال: } \\sqrt{(1 - \\sqrt{5})^2}',
        isCorrect: true,
        comment: 'فرجه رادیکال (۲) و توان (۲) هر دو زوج هستند.',
      },
      {
        lineNumber: 2,
        latex: '= 1 - \\sqrt{5}',
        isCorrect: false,
        comment: '❌ خطای تله امتحانی: چون $\\sqrt{5} \\approx 2.23$ بزرگ‌تر از ۱ است، عبارت $1 - \\sqrt{5}$ منفی است، در حالی که خروجی رادیکال با فرجه زوج نمی‌تواند منفی باشد!',
      },
    ],
    correctedLatex: '\\sqrt{(1 - \\sqrt{5})^2} = |1 - \\sqrt{5}| = -(1 - \\sqrt{5}) = \\sqrt{5} - 1',
    diagnosisSummary: 'عدم استفاده از قدرمطلق $|a|$ هنگام ساده کردن توان ۲ با رادیکال فرجه ۲.',
    prerequisiteFix: 'مرور درس ۳ فصل ۴ (خاصیت $\\sqrt{a^2} = |a|$) و پیش‌نیاز قدرمطلق پایه هشتم.',
  },
  {
    id: 'hw-sample-3',
    title: 'نمونه ۳: اشتباه در پرانتز توان منفی و صفر (عادی و نمونه)',
    studentTopic: 'محاسبه عبارت توانی صفحه ۶۰',
    studentWrittenLatex: '-3^2 + (-4)^{-1} = +9 - 4 = 5',
    errorLineIndex: 2,
    stepsAnalysis: [
      {
        lineNumber: 1,
        latex: '\\text{صورت سوال: } -3^2 + (-4)^{-1}',
        isCorrect: true,
        comment: 'نوشتار اولیه سوال صحیح است.',
      },
      {
        lineNumber: 2,
        latex: '= +9 - 4 = 5',
        isCorrect: false,
        comment: '❌ دو خطای همزمان: اولاً در $-3^2$ پرانتز نداریم پس حاصل $-9$ است نه $+9$. ثانیاً توان منفی عدد را معکوس می‌کند ($-\\frac{1}{4}$)، نه اینکه در منفی ضرب کند!',
      },
    ],
    correctedLatex: '-3^2 + (-4)^{-1} = -9 + \\left(-\\frac{1}{4}\\right) = -9 - \\frac{1}{4} = -\\frac{37}{4}',
    diagnosisSummary: 'اشتباه در اولویت پرانتز در توان زوج و مفهوم معکوس در توان منفی.',
    prerequisiteFix: 'مرور کامل درس ۱ فصل ۴ (توان صحیح و تفاوت $(-a)^n$ با $-a^n$).',
  },
];

export function generateOfflineRagResponse(
  query: string,
  mode: TutorMode,
  tone: ExplanationTone,
  schoolLevel: SchoolLevel
): {
  text: string;
  formulaLatex: string;
  socraticQuestion?: string;
  examTrapWarning: string;
} {
  const normalized = query.trim().toLowerCase();

  // Find best matching knowledge node
  let matchedNode = CHAPTER4_RAG_NODES[0];
  let bestScore = -1;

  for (const node of CHAPTER4_RAG_NODES) {
    let score = 0;
    for (const kw of node.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 3;
      }
    }
    if (normalized.includes(node.topicTitle.toLowerCase())) {
      score += 4;
    }
    if (score > bestScore) {
      bestScore = score;
      matchedNode = node;
    }
  }

  const levelNote = matchedNode.levelDeepDive[schoolLevel];

  if (mode === 'socratic') {
    return {
      text: `🎯 **مبحث شناسایی‌شده: ${matchedNode.topicTitle}**\n\nبه‌جای اینکه جواب نهایی را مستقیم بگویم، بیا با روش سقراطی خودت کشفش کنی!\n\n📌 **نکته سطح انتخابی شما:** ${levelNote}`,
      formulaLatex: matchedNode.formulaLatex,
      socraticQuestion: matchedNode.socraticPrompts[tone],
      examTrapWarning: matchedNode.examTrap,
    };
  }

  return {
    text: `✅ **پاسخ گام‌به‌گام (${matchedNode.topicTitle}):**\n\n${matchedNode.directAnswers[tone]}\n\n🎯 **نکته ویژه سطح شما:** ${levelNote}`,
    formulaLatex: matchedNode.formulaLatex,
    examTrapWarning: matchedNode.examTrap,
  };
}
