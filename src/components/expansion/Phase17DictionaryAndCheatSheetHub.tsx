import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface MathSymbolItem {
  id: string;
  symbolLatex: string;
  persianName: string;
  chapter: string;
  meaning: string;
  threeSecondExampleLatex: string;
  examWarning: string;
}

interface CheatSheetFormula {
  id: string;
  chapterNum: number;
  chapterTitle: string;
  formulaTitle: string;
  formulaLatex: string;
  instantExampleLatex: string;
  examNightTip: string;
}

interface TwinComparisonCard {
  id: string;
  category: string;
  title: string;
  conceptATitle: string;
  conceptALatex: string;
  conceptARule: string;
  conceptBTitle: string;
  conceptBLatex: string;
  conceptBRule: string;
  keyDifferenceSummary: string;
}

const MATH_SYMBOLS_DICTIONARY: MathSymbolItem[] = [
  {
    id: 'sym-in',
    symbolLatex: '\\in \\quad / \\quad \\notin',
    persianName: 'عضو است / عضو نیست',
    chapter: 'فصل ۱: مجموعه‌ها',
    meaning: 'نشان‌دهنده تعلق یک «عضو» به یک «مجموعه» است.',
    threeSecondExampleLatex: '3 \\in \\{1, 3, 5\\} \\quad , \\quad \\{3\\} \\notin \\{1, 3, 5\\}',
    examWarning: 'سمت چپ نماد ∈ باید دقیقاً به همان شکلی باشد که داخل آکولاد مجموعه دیده می‌شود.'
  },
  {
    id: 'sym-subset',
    symbolLatex: '\\subset \\quad / \\quad \\not\\subset',
    persianName: 'زیرمجموعه است / زیرمجموعه نیست',
    chapter: 'فصل ۱: مجموعه‌ها',
    meaning: 'نشان می‌دهد تمام اعضای مجموعه اول داخل مجموعه دوم نیز حضور دارند.',
    threeSecondExampleLatex: '\\{1, 3\\} \\subset \\{1, 3, 5\\} \\quad , \\quad \\varnothing \\subset A',
    examWarning: 'مجموعه تهی (∅) و خود مجموعه (A) زیرمجموعه هر مجموعه دلخواه A هستند.'
  },
  {
    id: 'sym-empty',
    symbolLatex: '\\varnothing \\quad / \\quad \\{\\:\\}',
    persianName: 'مجموعه تهی',
    chapter: 'فصل ۱: مجموعه‌ها',
    meaning: 'مجموعه‌ای که هیچ عضوی ندارد (تعداد اعضای آن صفر است).',
    threeSecondExampleLatex: 'n(\\varnothing) = 0 \\quad , \\quad n(\\{\\varnothing\\}) = 1',
    examWarning: 'هرگز نماد ∅ را داخل آکولاد نگذارید مگر اینکه بخواهید یک مجموعه ۱ عضوی بسازید!'
  },
  {
    id: 'sym-union-inter',
    symbolLatex: 'A \\cup B \\quad / \\quad A \\cap B',
    persianName: 'اجتماع (∪) و اشتراک (∩)',
    chapter: 'فصل ۱: مجموعه‌ها',
    meaning: 'اجتماع یعنی همه اعضای A یا B (بدون تکرار)؛ اشتراک یعنی فقط اعضای مشترک هر دو.',
    threeSecondExampleLatex: '\\{1,2\\} \\cup \\{2,3\\} = \\{1,2,3\\} \\quad , \\quad \\{1,2\\} \\cap \\{2,3\\} = \\{2\\}',
    examWarning: 'دهانه نماد اجتماع (∪) رو به بالاست (مانند کاسه‌ای که همه اعضا را جمع می‌کند).'
  },
  {
    id: 'sym-num-sets',
    symbolLatex: '\\mathbb{N}, \\mathbb{W}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{Q}\', \\mathbb{R}',
    persianName: 'مجموعه‌های اعداد (طبیعی، حسابی، صحیح، گویا، گنگ و حقیقی)',
    chapter: 'فصل ۲: عددهای حقیقی',
    meaning: 'سلسله‌مراتب اعداد از شمارشی (N) تا کل محور اعداد حقیقی (R = Q ∪ Q\').',
    threeSecondExampleLatex: '\\sqrt{5}, \\pi \\in \\mathbb{Q}\' \\quad , \\quad -\\frac{3}{4} \\in \\mathbb{Q} \\quad , \\quad \\mathbb{Q} \\cap \\mathbb{Q}\' = \\varnothing',
    examWarning: 'هیچ عددی نمی‌تواند هم گویا (Q) و هم گنگ (Q\') باشد؛ اشتراک این دو تهی است.'
  },
  {
    id: 'sym-abs',
    symbolLatex: '|x|',
    persianName: 'قدر مطلق (فاصله تا مبدأ)',
    chapter: 'فصل ۲ و ۴: عددهای حقیقی و ریشه‌گیری',
    meaning: 'فاصله عدد x تا صفر روی محور که همواره نامنفی (مثبت یا صفر) است.',
    threeSecondExampleLatex: '|-7| = +7 \\quad , \\quad |\\sqrt{2} - 2| = 2 - \\sqrt{2}',
    examWarning: 'اگر داخل قدرمطلق منفی باشد، برای خروج از قدرمطلق باید کل عبارت داخل آن را قرینه کنید.'
  },
  {
    id: 'sym-cong-sim',
    symbolLatex: '\\cong \\quad / \\quad \\sim',
    persianName: 'هم‌نهشتی (≅) و تشابه (~)',
    chapter: 'فصل ۳: استدلال و اثبات در هندسه',
    meaning: 'هم‌نهشتی یعنی برابری کامل زاویه‌ها و ضلع‌ها؛ تشابه یعنی برابری زاویه‌ها و متناسب بودن ضلع‌ها.',
    threeSecondExampleLatex: '\\triangle ABC \\cong \\triangle DEF \\implies k = 1 \\quad , \\quad \\triangle_1 \\sim \\triangle_2 \\implies \\frac{S_1}{S_2} = k^2',
    examWarning: 'هر دو شکل هم‌نهشت، متشابه نیز هستند (با نسبت تشابه ۱)، اما هر دو شکل متشابه لزوماً هم‌نهشت نیستند.'
  },
  {
    id: 'sym-radical',
    symbolLatex: '\\sqrt[n]{a}',
    persianName: 'رادیکال با فرجه n (ریشه nام)',
    chapter: 'فصل ۴: توان و ریشه',
    meaning: 'عددی که اگر به توان n برسد، حاصل آن برابر با a شود.',
    threeSecondExampleLatex: '\\sqrt[3]{-27} = -3 \\quad , \\quad \\sqrt[2]{(-5)^2} = |-5| = 5',
    examWarning: 'وقتی فرجه نوشته نمی‌شود، فرجه برابر با ۲ (زوج) است و عدد زیر آن در R نمی‌تواند منفی باشد.'
  },
  {
    id: 'sym-neg-exp',
    symbolLatex: 'a^{-n} \\quad , \\quad a^0',
    persianName: 'توان منفی و توان صفر',
    chapter: 'فصل ۴: توان و ریشه',
    meaning: 'توان منفی پایه را معکوس می‌کند و توان صفر هر عدد غیرصفر را به ۱ تبدیل می‌کند.',
    threeSecondExampleLatex: '\\left(\\frac{3}{4}\\right)^{-2} = \\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9} \\quad , \\quad (-12)^0 = 1',
    examWarning: 'عدد صفر به توان صفر (0^0) و صفر به توان منفی در ریاضی تعریف نشده‌اند!'
  },
  {
    id: 'sym-sci',
    symbolLatex: 'a \\times 10^n',
    persianName: 'نماد علمی استاندارد',
    chapter: 'فصل ۴: توان و ریشه',
    meaning: 'نمایش فشرده اعداد بسیار بزرگ یا بسیار کوچک با شرط 1 ≤ |a| < 10 و n صحیح.',
    threeSecondExampleLatex: '0.00072 = 7.2 \\times 10^{-4} \\quad , \\quad 450000 = 4.5 \\times 10^{5}',
    examWarning: 'اگر بخش عددی برابر ۱۰ یا ۰.۵ باشد، عبارت هنوز نماد علمی استاندارد نیست!'
  }
];

const CHEAT_SHEET_FORMULAS: CheatSheetFormula[] = [
  {
    id: 'cs-1',
    chapterNum: 1,
    chapterTitle: 'فصل ۱: مجموعه‌ها',
    formulaTitle: 'تعداد زیرمجموعه‌ها و فرمول شمارش اجتماع',
    formulaLatex: 'N_{\\text{subsets}} = 2^n \\quad , \\quad n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
    instantExampleLatex: 'n(A) = 4 \\implies 2^4 = 16 \\text{ subsets (15 proper)}',
    examNightTip: 'تعداد زیرمجموعه‌های محض (به‌جز خود مجموعه) برابر با 2^n - 1 است.'
  },
  {
    id: 'cs-2',
    chapterNum: 2,
    chapterTitle: 'فصل ۲: عددهای حقیقی',
    formulaTitle: 'ساده‌سازی قدرمطلق اعداد گنگ و نمایش روی محور',
    formulaLatex: '|a - b| = \\begin{cases} a - b & a \\ge b \\\\ b - a & a < b \\end{cases} \\quad , \\quad c = \\sqrt{a^2 + b^2}',
    instantExampleLatex: '|\\sqrt{5} - 3| = 3 - \\sqrt{5} \\quad (\\text{since } \\sqrt{5} < \\sqrt{9})',
    examNightTip: 'برای ساختن √n روی محور، مثلث قائم‌الزاویه‌ای با وتر √n بسازید و کمان پرگار را از مبدأ بزنید.'
  },
  {
    id: 'cs-3',
    chapterNum: 3,
    chapterTitle: 'فصل ۳: استدلال هندسی',
    formulaTitle: 'حالت‌های هم‌نهشتی، نسبت تشابه و نسبت مساحت‌ها',
    formulaLatex: '\\frac{a_1}{a_2} = \\frac{P_1}{P_2} = k \\quad \\implies \\quad \\frac{S_1}{S_2} = k^2',
    instantExampleLatex: 'k = \\frac{3}{4} \\implies \\frac{P_1}{P_2} = \\frac{3}{4} \\; , \\; \\frac{S_1}{S_2} = \\frac{9}{16}',
    examNightTip: '۵ حالت هم‌نهشتی: (ض.ض.ض)، (ض.ز.ض)، (ز.ض.ز) و در قائم‌الزاویه: (و.ض) و (و.ز).'
  },
  {
    id: 'cs-4a',
    chapterNum: 4,
    chapterTitle: 'فصل ۴: توان و ریشه',
    formulaTitle: 'قوانین ضرب، تقسیم و معکوس در توان‌های صحیح',
    formulaLatex: 'a^m \\times a^n = a^{m+n} \\; , \\; \\frac{a^m}{a^n} = a^{m-n} \\; , \\; \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n',
    instantExampleLatex: '\\frac{10^4}{10^{-3}} = 10^{4 - (-3)} = 10^7',
    examNightTip: 'در جمع و تفریق توان‌های هم‌پایه (مثل 2^5 + 2^6)، فرمول ضرب را به کار نبرید؛ از کوچک‌ترین توان فاکتور بگیرید!'
  },
  {
    id: 'cs-4b',
    chapterNum: 4,
    chapterTitle: 'فصل ۴: توان و ریشه',
    formulaTitle: 'قانون قدرمطلق در فرجه زوج و گویا کردن مخرج',
    formulaLatex: '\\sqrt[2k]{x^{2k}} = |x| \\quad , \\quad \\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a} \\quad , \\quad \\sqrt{a^2 b} = |a|\\sqrt{b}',
    instantExampleLatex: 'x < 0 \\implies \\sqrt{9x^2} = 3|x| = -3x',
    examNightTip: 'در امتحان نهایی خرداد، نوشتن مرحله میانی |x| قبل از برداشتن قدرمطلق ۰.۲۵ نمره مستقل دارد.'
  },
  {
    id: 'cs-5',
    chapterNum: 5,
    chapterTitle: 'فصل ۵: عبارت‌های جبری',
    formulaTitle: 'سه اتحاد اصلی کتاب نهم (مربع، مزدوج و جمله مشترک)',
    formulaLatex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\; , \\; (a-b)(a+b) = a^2 - b^2 \\; , \\; (x+a)(x+b) = x^2 + (a+b)x + ab',
    instantExampleLatex: 'x^2 - 9 = (x-3)(x+3) \\quad , \\quad x^2 + 5x + 6 = (x+2)(x+3)',
    examNightTip: 'در تجزیه، همیشه گام اول «فاکتورگیری»، گام دوم «شمارش تعداد جملات برای انتخاب اتحاد» است.'
  },
  {
    id: 'cs-6',
    chapterNum: 6,
    chapterTitle: 'فصل ۶: خط و معادلات خطی',
    formulaTitle: 'معادله خط، فرمول شیب از دو نقطه و شرط موازی بودن',
    formulaLatex: 'y = mx + b \\quad , \\quad m = \\frac{y_2 - y_1}{x_2 - x_1} \\quad , \\quad L_1 \\parallel L_2 \\iff m_1 = m_2',
    instantExampleLatex: 'A(1,2), B(3,8) \\implies m = \\frac{8-2}{3-1} = 3 \\implies y = 3x - 1',
    examNightTip: 'خط افقی (y = c) شیب صفر دارد و خط عمودی (x = c) شیب تعریف‌نشده دارد.'
  },
  {
    id: 'cs-7',
    chapterNum: 7,
    chapterTitle: 'فصل ۷: عبارت‌های گویا',
    formulaTitle: 'مقادیر غیرمجاز، ضرب، تقسیم و مخرج مشترک کسرهای جبری',
    formulaLatex: '\\frac{P(x)}{Q(x)} \\implies Q(x) \\neq 0 \\quad , \\quad \\frac{A}{B} \\div \\frac{C}{D} = \\frac{A}{B} \\times \\frac{D}{C}',
    instantExampleLatex: '\\frac{x^2 - 4}{x - 2} \\implies \\text{Forbidden: } x = 2 \\; , \\; \\text{Simplified: } x + 2',
    examNightTip: 'در تقسیم دو عبارت گویا، علاوه بر مخرجِ کسر اول، هم صورت و هم مخرج کسر دوم نیز نباید صفر شوند!'
  },
  {
    id: 'cs-8',
    chapterNum: 8,
    chapterTitle: 'فصل ۸: حجم و مساحت',
    formulaTitle: 'فرمول‌های حجم و مساحت کره، نیم‌کره، هرم و مخروط',
    formulaLatex: 'V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3 \\; , \\; S_{\\text{sphere}} = 4\\pi r^2 \\; , \\; V_{\\text{cone/pyramid}} = \\frac{1}{3} S_{\\text{base}} h',
    instantExampleLatex: 'r = 3 \\implies V_{\\text{sphere}} = \\frac{4}{3}\\pi (27) = 36\\pi',
    examNightTip: 'مساحت کل نیم‌کره توپر برابر 3πr² و حجم نیم‌کره برابر (2/3)πr³ است.'
  }
];

const TWIN_COMPARISON_CARDS: TwinComparisonCard[] = [
  {
    id: 'twin-1',
    category: 'فصل ۴: توان صحیح و صفر',
    title: '۱. اشتباه نگیرید: توان روی پرانتز منفی در برابر توان بدون پرانتز',
    conceptATitle: 'منفی داخل پرانتز (توان زوج/صفر)',
    conceptALatex: '(-5)^0 = +1 \\quad , \\quad (-3)^2 = +9',
    conceptARule: 'چون پرانتز وجود دارد، علامت منفی هم به توان زوج می‌رسد و مثبت می‌شود.',
    conceptBTitle: 'منفی بیرون (بدون پرانتز)',
    conceptBLatex: '-5^0 = -1 \\quad , \\quad -3^2 = -9',
    conceptBRule: 'توان فقط روی عدد اثر می‌کند و علامت منفی مثل یک ناظر بیرون می‌ماند.',
    keyDifferenceSummary: 'تفاوت در یک جمله: «پرانتز دارد = منفی در توان شرکت می‌کند | پرانتز ندارد = منفی بیرون می‌ماند.»'
  },
  {
    id: 'twin-2',
    category: 'فصل ۴: گویا کردن مخرج کسر',
    title: '۲. اشتباه نگیرید: مخرج تک‌جمله‌ای رادیکالی در برابر مخرج دوجمله‌ای رادیکالی',
    conceptATitle: 'مخرج تک‌جمله‌ای (ضرب در خود رادیکال)',
    conceptALatex: '\\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}',
    conceptARule: 'صورت و مخرج را در همان رادیکالِ فرجه ۲ ضرب می‌کنیم.',
    conceptBTitle: 'مخرج دوجمله‌ای (ضرب در مزدوج مخرج)',
    conceptBLatex: '\\frac{4}{\\sqrt{5} - \\sqrt{3}} \\times \\frac{\\sqrt{5} + \\sqrt{3}}{\\sqrt{5} + \\sqrt{3}} = 2(\\sqrt{5} + \\sqrt{3})',
    conceptBRule: 'صورت و مخرج را در مزدوج مخرج (با تغییر علامت وسط) ضرب می‌کنیم تا اتحاد مزدوج ساخته شود.',
    keyDifferenceSummary: 'تفاوت در یک جمله: «تک‌جمله‌ای = ضرب در خودش | دوجمله‌ای با جمع/تفریق = ضرب در مزدوجش.»'
  },
  {
    id: 'twin-3',
    category: 'فصل ۵: اتحادهای جبری',
    title: '۳. اشتباه نگیرید: اتحاد مربع دوجمله‌ای در برابر اتحاد مزدوج',
    conceptATitle: 'اتحاد مربع دوجمله‌ای (خروجی ۳ جمله‌ای)',
    conceptALatex: '(a - b)^2 = a^2 - 2ab + b^2',
    conceptARule: 'یک پرانتز به توان ۲ می‌رسد؛ همیشه جمله وسط (±2ab) دارد و جمله آخر (+b²) همیشه مثبت است.',
    conceptBTitle: 'اتحاد مزدوج (خروجی ۲ جمله‌ای)',
    conceptBLatex: '(a - b)(a + b) = a^2 - b^2',
    conceptBRule: 'دو پرانتز قرینه در هم ضرب می‌شوند؛ جمله وسط حذف می‌شود و بین دو مربع علامت منها قرار می‌گیرد.',
    keyDifferenceSummary: 'تفاوت در یک جمله: «مربع دوجمله‌ای ۳ جمله دارد (با 2ab) | مزدوج فقط ۲ جمله دارد (تفاضل دو مربع).»'
  },
  {
    id: 'twin-4',
    category: 'فصل ۴: ریشه‌گیری',
    title: '۴. اشتباه نگیرید: ساده‌سازی فرجه زوج در برابر فرجه فرد',
    conceptATitle: 'فرجه زوج (۲، ۴ و ...) — با قدرمطلق',
    conceptALatex: '\\sqrt{x^2} = |x| \\quad , \\quad \\sqrt{(-7)^2} = |-7| = +7',
    conceptARule: 'خروجی رادیکال فرجه زوج هرگز منفی نمی‌شود؛ گذاشتن قدرمطلق اجباری است.',
    conceptBTitle: 'فرجه فرد (۳، ۵ و ...) — بدون قدرمطلق',
    conceptBLatex: '\\sqrt[3]{x^3} = x \\quad , \\quad \\sqrt[3]{(-7)^3} = -7',
    conceptBRule: 'در فرجه فرد علامت عدد حفظ می‌شود و نیازی به قدرمطلق نیست.',
    keyDifferenceSummary: 'تفاوت در یک جمله: «فرجه زوج = محافظ قدرمطلق |x| دارد | فرجه فرد = خود x بدون تغییر بیرون می‌آید.»'
  }
];

export const Phase17DictionaryAndCheatSheetHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'cheatsheet' | 'dictionary' | 'twins'>('cheatsheet');

  // Sub-tab 1: Smart Exam-Night Cheat-Sheet State
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<number>(0); // 0 = All, 1..8 specific, 99 = Bookmarked
  const [starredFormulaIds, setStarredFormulaIds] = useState<string[]>([
    'cs-4a',
    'cs-4b',
    'cs-5'
  ]);

  // Sub-tab 2: Interactive Math Symbols Dictionary State
  const [symbolSearchQuery, setSymbolSearchQuery] = useState<string>('');
  const [activeSymbolId, setActiveSymbolId] = useState<string>('sym-radical');

  const toggleStarFormula = (id: string) => {
    setStarredFormulaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCheatSheet = useMemo(() => {
    if (selectedChapterFilter === 0) return CHEAT_SHEET_FORMULAS;
    if (selectedChapterFilter === 99) {
      return CHEAT_SHEET_FORMULAS.filter((f) => starredFormulaIds.includes(f.id));
    }
    return CHEAT_SHEET_FORMULAS.filter((f) => f.chapterNum === selectedChapterFilter);
  }, [selectedChapterFilter, starredFormulaIds]);

  const filteredSymbols = useMemo(() => {
    const q = symbolSearchQuery.trim();
    if (!q) return MATH_SYMBOLS_DICTIONARY;
    return MATH_SYMBOLS_DICTIONARY.filter(
      (s) =>
        s.persianName.includes(q) ||
        s.meaning.includes(q) ||
        s.chapter.includes(q) ||
        s.symbolLatex.toLowerCase().includes(q.toLowerCase())
    );
  }, [symbolSearchQuery]);

  const selectedSymbolObj =
    MATH_SYMBOLS_DICTIONARY.find((s) => s.id === activeSymbolId) ||
    MATH_SYMBOLS_DICTIONARY[0];

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-amber-400 p-4 md:p-6 my-6">
      {/* Phase 17 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-950 mb-2">
            🏆 فاز ۱۷ (تکمیل نهایی کل ۱۷ فاز!): تقلب‌نامه هوشمند شب امتحان + دیکشنری نمادها + کارت‌های «اشتباه نگیرید!»
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            مرجع طلایی فرمول‌های شب امتحان (۸ فصل)، فرهنگ‌نامه تعاملی نمادها و مقایسه مفاهیم دوقلو
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            مرور ۳ ثانیه‌ای تمام فرمول‌های کتاب با امکان نشان‌گذاری برای صبح امتحان + دیکشنری نمادهای ریاضی + جدول‌های بصری «اشتباه نگیرید!»
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('cheatsheet')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'cheatsheet'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ⚡ ۱. تقلب‌نامه هوشمند شب امتحان (۸ فصل)
          </button>
          <button
            onClick={() => setSubTab('dictionary')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'dictionary'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            📖 ۲. دیکشنری تعاملی نمادهای ریاضی
          </button>
          <button
            onClick={() => setSubTab('twins')}
            className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'twins'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            ⚖️ ۳. کارت‌های دوقلوی «اشتباه نگیرید!»
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: SMART EXAM-NIGHT CHEAT-SHEET */}
      {subTab === 'cheatsheet' && (
        <div className="space-y-5">
          {/* Chapter Filter & Bookmark Bar */}
          <div className="bg-gradient-to-l from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setSelectedChapterFilter(0)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedChapterFilter === 0
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'bg-white text-slate-700 border border-amber-200'
                }`}
              >
                همه ۸ فصل کتاب
              </button>
              <button
                onClick={() => setSelectedChapterFilter(99)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedChapterFilter === 99
                    ? 'bg-rose-600 text-white shadow'
                    : 'bg-white text-rose-700 border border-rose-200'
                }`}
              >
                ⭐ فرمول‌های نشان‌شده من ({starredFormulaIds.length})
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((ch) => (
                <button
                  key={ch}
                  onClick={() => setSelectedChapterFilter(ch)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedChapterFilter === ch
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-100/50'
                  }`}
                >
                  فصل {ch}
                </button>
              ))}
            </div>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow"
            >
              🖨️ چاپ یک‌صفحه‌ای فرمول‌نامه
            </button>
          </div>

          {/* Cheat-Sheet Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCheatSheet.map((item) => {
              const isStarred = starredFormulaIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`border-2 rounded-2xl p-4 bg-white shadow-sm flex flex-col justify-between space-y-3 transition-all ${
                    isStarred ? 'border-amber-400 bg-amber-50/20' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-950">
                        {item.chapterTitle}
                      </span>
                      <button
                        onClick={() => toggleStarFormula(item.id)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-all ${
                          isStarred
                            ? 'bg-amber-400 text-slate-950 border-amber-500'
                            : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {isStarred ? '⭐ نشان‌شده برای صبح امتحان' : '☆ افزودن به مرور صبح امتحان'}
                      </button>
                    </div>

                    <h4 className="text-sm md:text-base font-extrabold text-slate-900">
                      {item.formulaTitle}
                    </h4>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                      <div className="text-[11px] font-bold text-slate-500 mb-1">فرمول استاندارد:</div>
                      <Latex math={item.formulaLatex} block />
                    </div>

                    <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-2.5">
                      <div className="text-[11px] font-extrabold text-emerald-900 mb-1">
                        ⚡ مثال حل‌شده ۳ ثانیه‌ای:
                      </div>
                      <Latex math={item.instantExampleLatex} block />
                    </div>
                  </div>

                  <div className="bg-amber-100/70 border border-amber-300 rounded-xl p-2.5 text-xs font-bold text-amber-950">
                    💡 نکته شب امتحان: {item.examNightTip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: INTERACTIVE MATH SYMBOLS DICTIONARY */}
      {subTab === 'dictionary' && (
        <div className="space-y-5">
          {/* Search Input */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[240px]">
              <label className="block text-xs font-extrabold text-indigo-950 mb-1">
                🔍 جستجوی فوری نام نماد، فصل یا مفهوم (مثلاً: زیرمجموعه، رادیکال، گنگ، هم‌نهشتی):
              </label>
              <input
                type="text"
                value={symbolSearchQuery}
                onChange={(e) => setSymbolSearchQuery(e.target.value)}
                placeholder="نام نماد یا کلمه کلیدی را تایپ کنید..."
                className="w-full px-3.5 py-2 rounded-xl border border-indigo-300 bg-white text-xs font-bold focus:outline-none focus:border-indigo-600"
              />
            </div>
            <div className="text-xs font-extrabold text-indigo-900 bg-white px-3.5 py-2 rounded-xl border border-indigo-200">
              روی هر نماد ضربه بزنید تا کالبدشکافی و مثال ۳ ثانیه‌ای آن باز شود
            </div>
          </div>

          {/* Interactive Symbol Pills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {filteredSymbols.map((sym) => {
              const isSelected = selectedSymbolObj.id === sym.id;
              return (
                <button
                  key={sym.id}
                  onClick={() => setActiveSymbolId(sym.id)}
                  className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-between gap-1.5 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50 shadow-md scale-105'
                      : 'border-slate-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="bg-slate-50 px-2 py-1 rounded-lg border border-slate-200 w-full">
                    <Latex math={sym.symbolLatex} />
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{sym.persianName}</div>
                  <div className="text-[10px] text-slate-500">{sym.chapter}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Symbol Deep-Dive Spotlight */}
          <div className="border-2 border-indigo-300 rounded-2xl p-5 bg-gradient-to-l from-indigo-50/50 to-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-900 text-xs font-bold">
                  {selectedSymbolObj.chapter}
                </span>
                <h3 className="text-base md:text-lg font-extrabold text-slate-900 mt-1">
                  خوانش فارسی: «{selectedSymbolObj.persianName}»
                </h3>
              </div>
              <div className="bg-white border-2 border-indigo-200 px-5 py-2 rounded-xl">
                <Latex math={selectedSymbolObj.symbolLatex} />
              </div>
            </div>

            <p className="text-xs md:text-sm font-bold text-slate-700">
              📖 <strong>معنی و تعریف دقیق در کتاب نهم:</strong> {selectedSymbolObj.meaning}
            </p>

            <div className="bg-white border border-indigo-200 rounded-xl p-3">
              <div className="text-xs font-extrabold text-indigo-900 mb-1">
                ⚡ مثال کاربردی ۳ ثانیه‌ای در امتحان:
              </div>
              <Latex math={selectedSymbolObj.threeSecondExampleLatex} block />
            </div>

            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs font-bold text-rose-900">
              ⚠️ <strong>هشدار مصحح امتحان نهایی:</strong> {selectedSymbolObj.examWarning}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: "DON'T CONFUSE!" TWIN-CONCEPT COMPARISON CARDS */}
      {subTab === 'twins' && (
        <div className="space-y-5">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs font-bold text-emerald-950">
            ⚖️ در این بخش، مفاهیم دوقلویی که شبیه به هم هستند اما قانون کاملاً متفاوتی دارند، شانه‌به‌شانه مقایسه شده‌اند تا در جلسه امتحان هرگز آن‌ها را با هم اشتباه نگیرید:
          </div>

          <div className="space-y-4">
            {TWIN_COMPARISON_CARDS.map((card) => (
              <div
                key={card.id}
                className="border-2 border-slate-200 rounded-2xl p-4 md:p-5 bg-white shadow-sm space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm md:text-base font-extrabold text-slate-900">
                    {card.title}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold">
                    {card.category}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="bg-sky-50/70 border-2 border-sky-200 rounded-xl p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-sky-950">
                      🔹 حالت الف: {card.conceptATitle}
                    </div>
                    <div className="bg-white border border-sky-100 rounded-lg p-2">
                      <Latex math={card.conceptALatex} block />
                    </div>
                    <p className="text-xs text-slate-700">{card.conceptARule}</p>
                  </div>

                  <div className="bg-purple-50/70 border-2 border-purple-200 rounded-xl p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-purple-950">
                      🔸 حالت ب: {card.conceptBTitle}
                    </div>
                    <div className="bg-white border border-purple-100 rounded-lg p-2">
                      <Latex math={card.conceptBLatex} block />
                    </div>
                    <p className="text-xs text-slate-700">{card.conceptBRule}</p>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-300 rounded-xl p-2.5 text-xs font-extrabold text-amber-950">
                  🔑 {card.keyDifferenceSummary}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
