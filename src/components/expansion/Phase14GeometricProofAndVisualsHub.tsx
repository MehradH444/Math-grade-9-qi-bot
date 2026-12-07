import React, { useState, useMemo } from 'react';
import { Latex } from './Latex';

interface ProofStepCard {
  id: string;
  roleBadge: 'گام ۱: فرض اول' | 'گام ۲: فرض یا ضلع/زاویه مشترک' | 'گام ۳: شرط سوم' | 'گام ۴: قضیه هم‌نهشتی/تشابه' | 'گام ۵: نتیجه حکم';
  text: string;
  latex: string;
  correctOrder: number;
}

interface GeometricProofPuzzle {
  id: number;
  title: string;
  chapterRef: string;
  theoremBadge: string;
  problemStatement: string;
  givenLatex: string;
  targetLatex: string;
  svgType: 'isosceles' | 'parallelogram' | 'right-triangle' | 'thales';
  scrambledCards: ProofStepCard[];
  pedagogicalTakeaway: string;
}

const GEOMETRIC_PROOF_PUZZLES: GeometricProofPuzzle[] = [
  {
    id: 1,
    title: 'پازل اثبات ۱: قضیه نیمساز زاویه رأس در مثلث متساوی‌الساقین',
    chapterRef: 'فصل ۳: استدلال و اثبات در هندسه (صفحه ۴۲ تا ۴۷)',
    theoremBadge: 'هم‌نهشتی به حالت دو ضلع و زاویه بین (ض.ز.ض)',
    problemStatement: 'در مثلث متساوی‌الساقین ABC (AB = AC)، نیمساز زاویه رأس A ضلع BC را در نقطه M قطع کرده است. ثابت کنید M وسط BC است (BM = CM).',
    givenLatex: 'AB = AC \\quad , \\quad \\hat{A}_1 = \\hat{A}_2',
    targetLatex: '\\triangle ABM \\cong \\triangle ACM \\implies BM = CM',
    svgType: 'isosceles',
    scrambledCards: [
      {
        id: 'p1-c3',
        roleBadge: 'گام ۳: شرط سوم',
        text: 'پاره خط AM در هر دو مثلث ABM و ACM ضلع مشترک است:',
        latex: 'AM = AM \\quad (\\text{Common Side})',
        correctOrder: 3
      },
      {
        id: 'p1-c1',
        roleBadge: 'گام ۱: فرض اول',
        text: 'طبق فرض متساوی‌الساقین بودن مثلث، دو ساق با هم برابرند:',
        latex: 'AB = AC \\quad (\\text{Given})',
        correctOrder: 1
      },
      {
        id: 'p1-c5',
        roleBadge: 'گام ۵: نتیجه حکم',
        text: 'از برابری اجزای متناظر در دو مثلث هم‌نهشت، حکم ثابت می‌شود:',
        latex: 'BM = CM \\quad \\land \\quad AM \\perp BC',
        correctOrder: 5
      },
      {
        id: 'p1-c2',
        roleBadge: 'گام ۲: فرض یا ضلع/زاویه مشترک',
        text: 'چون AM نیمساز زاویه رأس A است، دو زاویه مجاور رأس برابرند:',
        latex: '\\hat{A}_1 = \\hat{A}_2 \\quad (\\text{Angle Bisector})',
        correctOrder: 2
      },
      {
        id: 'p1-c4',
        roleBadge: 'گام ۴: قضیه هم‌نهشتی/تشابه',
        text: 'بنابراین دو مثلث به حالت دو ضلع و زاویه بین هم‌نهشت هستند:',
        latex: '\\triangle ABM \\cong \\triangle ACM \\quad (\\text{SAS / ض.ز.ض})',
        correctOrder: 4
      }
    ],
    pedagogicalTakeaway: 'نکته کلیدی امتحان نهایی: در اثبات هم‌نهشتی، ابتدا باید دقیقاً ۳ برابری (ضلع یا زاویه) را زیر هم بنویسید، سپس حالت هم‌نهشتی را اعلام کنید و در خط آخر نتیجه حکم را بنویسید.'
  },
  {
    id: 2,
    title: 'پازل اثبات ۲: برابری اضلاع روبه‌رو در متوازی‌الاضلاع با رسم قطر',
    chapterRef: 'فصل ۳: استدلال و اثبات در هندسه (صفحه ۴۴ تا ۴۸)',
    theoremBadge: 'هم‌نهشتی به حالت دو زاویه و ضلع بین (ز.ض.ز)',
    problemStatement: 'در متوازی‌الاضلاع ABCD قطر AC را رسم کرده‌ایم. ثابت کنید اضلاع روبه‌رو با هم برابرند (AB = CD و AD = BC).',
    givenLatex: 'AB \\parallel CD \\quad , \\quad AD \\parallel BC',
    targetLatex: '\\triangle ABC \\cong \\triangle CDA \\implies AB = CD',
    svgType: 'parallelogram',
    scrambledCards: [
      {
        id: 'p2-c4',
        roleBadge: 'گام ۴: قضیه هم‌نهشتی/تشابه',
        text: 'دو مثلث به حالت دو زاویه و ضلع بین هم‌نهشت می‌شوند:',
        latex: '\\triangle ABC \\cong \\triangle CDA \\quad (\\text{ASA / ز.ض.ز})',
        correctOrder: 4
      },
      {
        id: 'p2-c1',
        roleBadge: 'گام ۱: فرض اول',
        text: 'چون AB موازی CD و AC مورب است، زاویه‌های متبادل داخلی برابرند:',
        latex: '\\hat{A}_1 = \\hat{C}_2 \\quad (\\text{Alternate Interior})',
        correctOrder: 1
      },
      {
        id: 'p2-c2',
        roleBadge: 'گام ۲: فرض یا ضلع/زاویه مشترک',
        text: 'قطر AC در هر دو مثلث ABC و CDA ضلع مشترک است:',
        latex: 'AC = AC \\quad (\\text{Common Diagonal})',
        correctOrder: 2
      },
      {
        id: 'p2-c5',
        roleBadge: 'گام ۵: نتیجه حکم',
        text: 'در نتیجه از برابری اجزای نظیر، اضلاع روبه‌رو با هم برابرند:',
        latex: 'AB = CD \\quad \\land \\quad AD = BC',
        correctOrder: 5
      },
      {
        id: 'p2-c3',
        roleBadge: 'گام ۳: شرط سوم',
        text: 'چون AD موازی BC و AC مورب است، جفت دوم زاویه‌های متبادل نیز برابرند:',
        latex: '\\hat{A}_2 = \\hat{C}_1 \\quad (\\text{Alternate Interior})',
        correctOrder: 3
      }
    ],
    pedagogicalTakeaway: 'نکته کلیدی: هرگاه در فرض مسئله دو خط موازی داده شد، بلافاصله به سراغ زاویه‌های متبادل (حرف Z) یا تند و متناظر (حرف F) بروید.'
  },
  {
    id: 3,
    title: 'پازل اثبات ۳: فاصله نقاط واقع بر نیمساز یک زاویه از دو ضلع آن',
    chapterRef: 'فصل ۳: هم‌نهشتی مثلث‌های قائم‌الزاویه (صفحه ۴۸ تا ۵۰)',
    theoremBadge: 'هم‌نهشتی قائم‌الزاویه به حالت وتر و یک زاویه تند (و.ز)',
    problemStatement: 'نقطه P روی نیمساز زاویه O قرار دارد و از P عمودهای PA و PB را بر دو ضلع زاویه رسم کرده‌ایم. ثابت کنید PA = PB.',
    givenLatex: '\\hat{O}_1 = \\hat{O}_2 \\quad , \\quad \\hat{A} = \\hat{B} = 90^\\circ',
    targetLatex: '\\triangle OAP \\cong \\triangle OBP \\implies PA = PB',
    svgType: 'right-triangle',
    scrambledCards: [
      {
        id: 'p3-c2',
        roleBadge: 'گام ۲: فرض یا ضلع/زاویه مشترک',
        text: 'پاره خط OP وتر مشترک در هر دو مثلث قائم‌الزاویه است:',
        latex: 'OP = OP \\quad (\\text{Common Hypotenuse})',
        correctOrder: 2
      },
      {
        id: 'p3-c5',
        roleBadge: 'گام ۵: نتیجه حکم',
        text: 'از برابری اجزای متناظر در دو مثلث هم‌نهشت، فاصله‌ها برابرند:',
        latex: 'PA = PB \\quad (\\text{Equal Distances})',
        correctOrder: 5
      },
      {
        id: 'p3-c1',
        roleBadge: 'گام ۱: فرض اول',
        text: 'دو مثلث OAP و OBP طبق فرضِ عمود بودن، قائم‌الزاویه هستند:',
        latex: '\\hat{A} = \\hat{B} = 90^\\circ',
        correctOrder: 1
      },
      {
        id: 'p3-c4',
        roleBadge: 'گام ۴: قضیه هم‌نهشتی/تشابه',
        text: 'دو مثلث قائم‌الزاویه به حالت وتر و یک زاویه تند هم‌نهشت هستند:',
        latex: '\\triangle OAP \\cong \\triangle OBP \\quad (\\text{و.ز})',
        correctOrder: 4
      },
      {
        id: 'p3-c3',
        roleBadge: 'گام ۳: شرط سوم',
        text: 'چون OP نیمساز زاویه O است، دو زاویه تند برابرند:',
        latex: '\\hat{O}_1 = \\hat{O}_2',
        correctOrder: 3
      }
    ],
    pedagogicalTakeaway: 'نکته کلیدی: برای استفاده از حالت‌های (و.ض) یا (و.ز)، ابتدا باید در گام اول قائم‌الزاویه بودن هر دو مثلث (زاویه ۹۰ درجه) را تصریح کنید.'
  },
  {
    id: 4,
    title: 'پازل اثبات ۴: تشابه مثلث‌ها با خط موازی ضلع (قضیه تالس و نسبت مساحت)',
    chapterRef: 'فصل ۳: تشابه مثلث‌ها (صفحه ۵۱ تا ۵۶)',
    theoremBadge: 'تشابه به حالت دو زاویه برابر (ز.ز)',
    problemStatement: 'در مثلث ABC پاره خط DE موازی ضلع BC رسم شده و AD / AB = 1/3 است. تشابه دو مثلث ADE و ABC و نسبت مساحت آن‌ها را ثابت کنید.',
    givenLatex: 'DE \\parallel BC \\quad , \\quad k = \\frac{AD}{AB} = \\frac{1}{3}',
    targetLatex: '\\triangle ADE \\sim \\triangle ABC \\implies \\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = \\frac{1}{9}',
    svgType: 'thales',
    scrambledCards: [
      {
        id: 'p4-c3',
        roleBadge: 'گام ۳: شرط سوم',
        text: 'از موازی بودن DE با BC، زاویه‌های متناظر (تند) با هم برابرند:',
        latex: '\\hat{D}_1 = \\hat{B} \\quad (\\text{Corresponding Angles})',
        correctOrder: 3
      },
      {
        id: 'p4-c1',
        roleBadge: 'گام ۱: فرض اول',
        text: 'زاویه رأس A در هر دو مثلث کوچک (ADE) و بزرگ (ABC) مشترک است:',
        latex: '\\hat{A} = \\hat{A} \\quad (\\text{Common Vertex Angle})',
        correctOrder: 1
      },
      {
        id: 'p4-c4',
        roleBadge: 'گام ۴: قضیه هم‌نهشتی/تشابه',
        text: 'با برابری دو زاویه، دو مثلث به حالت (ز.ز) متشابه هستند:',
        latex: '\\triangle ADE \\sim \\triangle ABC \\quad (\\text{AA Similarity})',
        correctOrder: 4
      },
      {
        id: 'p4-c2',
        roleBadge: 'گام ۲: فرض یا ضلع/زاویه مشترک',
        text: 'پاره خط DE طبق فرض با ضلع BC موازی است:',
        latex: 'DE \\parallel BC \\quad (\\text{Given})',
        correctOrder: 2
      },
      {
        id: 'p4-c5',
        roleBadge: 'گام ۵: نتیجه حکم',
        text: 'نسبت مساحت دو مثلث متشابه برابر مجذور نسبت تشابه (k²) است:',
        latex: '\\frac{S_{\\triangle ADE}}{S_{\\triangle ABC}} = k^2 = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}',
        correctOrder: 5
      }
    ],
    pedagogicalTakeaway: 'برای اثبات تشابه دو مثلث در امتحانات نهایی، کافی است برابری دو زاویه از یک مثلث با دو زاویه از مثلث دیگر (حالت ز.ز) را نشان دهید.'
  }
];

export const Phase14GeometricProofAndVisualsHub: React.FC = () => {
  const [subTab, setSubTab] = useState<'proofs' | 'visuals'>('proofs');

  // Sub-tab 1: Geometric Proof Puzzle State
  const [activePuzzleIdx, setActivePuzzleIdx] = useState<number>(0);
  const [placedCardIds, setPlacedCardIds] = useState<string[]>([]);
  const [solvedPuzzleIds, setSolvedPuzzleIds] = useState<number[]>([]);

  // Sub-tab 2: Visual Proofs Without Words State
  const [activeVisualLab, setActiveVisualLab] = useState<'binomial' | 'conjugate' | 'theodorus'>('binomial');
  const [visA, setVisA] = useState<number>(6);
  const [visB, setVisB] = useState<number>(3);
  const [spiralMaxN, setSpiralMaxN] = useState<number>(7);

  const currentPuzzle = GEOMETRIC_PROOF_PUZZLES[activePuzzleIdx];

  const availableCards = useMemo(() => {
    return currentPuzzle.scrambledCards.filter((c) => !placedCardIds.includes(c.id));
  }, [currentPuzzle, placedCardIds]);

  const placedCards = useMemo(() => {
    return placedCardIds
      .map((id) => currentPuzzle.scrambledCards.find((c) => c.id === id))
      .filter((c): c is ProofStepCard => Boolean(c));
  }, [currentPuzzle, placedCardIds]);

  const proofVerification = useMemo(() => {
    if (placedCards.length === 0) {
      return { isComplete: false, isAllCorrect: false, firstErrorIndex: -1 };
    }
    let firstErrorIndex = -1;
    for (let i = 0; i < placedCards.length; i++) {
      if (placedCards[i].correctOrder !== i + 1) {
        firstErrorIndex = i;
        break;
      }
    }
    const isComplete = placedCards.length === currentPuzzle.scrambledCards.length;
    const isAllCorrect = isComplete && firstErrorIndex === -1;
    return { isComplete, isAllCorrect, firstErrorIndex };
  }, [placedCards, currentPuzzle]);

  const handleAddCardToProof = (cardId: string) => {
    if (placedCardIds.includes(cardId)) return;
    const next = [...placedCardIds, cardId];
    setPlacedCardIds(next);

    // Check if solved
    if (next.length === currentPuzzle.scrambledCards.length) {
      const allRight = next.every((id, idx) => {
        const card = currentPuzzle.scrambledCards.find((c) => c.id === id);
        return card && card.correctOrder === idx + 1;
      });
      if (allRight && !solvedPuzzleIds.includes(currentPuzzle.id)) {
        setSolvedPuzzleIds((prev) => [...prev, currentPuzzle.id]);
      }
    }
  };

  const handleRemoveCardFromProof = (cardId: string) => {
    setPlacedCardIds((prev) => prev.filter((id) => id !== cardId));
  };

  const handleAutoSolveCurrentProof = () => {
    const sortedIds = [...currentPuzzle.scrambledCards]
      .sort((a, b) => a.correctOrder - b.correctOrder)
      .map((c) => c.id);
    setPlacedCardIds(sortedIds);
    if (!solvedPuzzleIds.includes(currentPuzzle.id)) {
      setSolvedPuzzleIds((prev) => [...prev, currentPuzzle.id]);
    }
  };

  // Spiral of Theodorus SVG Coordinates Generator (Right triangles for sqrt(1)..sqrt(N))
  const theodorusTriangles = useMemo(() => {
    const centerX = 140;
    const centerY = 140;
    const scale = 28;
    const triangles: {
      n: number;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      angleEnd: number;
    }[] = [];

    let currentAngle = 0;
    let prevX = centerX + scale * 1;
    let prevY = centerY;

    for (let n = 1; n < spiralMaxN; n++) {
      const hypLen = Math.sqrt(n + 1);
      const deltaAngle = Math.atan(1 / Math.sqrt(n));
      const nextAngle = currentAngle + deltaAngle;
      const nextX = centerX + scale * hypLen * Math.cos(nextAngle);
      const nextY = centerY - scale * hypLen * Math.sin(nextAngle);

      triangles.push({
        n: n + 1,
        x1: prevX,
        y1: prevY,
        x2: nextX,
        y2: nextY,
        angleEnd: nextAngle
      });

      prevX = nextX;
      prevY = nextY;
      currentAngle = nextAngle;
    }
    return { centerX, centerY, scale, triangles };
  }, [spiralMaxN]);

  const totalSidePx = 220;
  const aRatio = visA / (visA + visB);
  const aPx = Math.round(totalSidePx * aRatio);
  const bPx = totalSidePx - aPx;

  return (
    <div dir="rtl" className="bg-white rounded-2xl shadow-lg border-2 border-lime-400 p-4 md:p-6 my-6">
      {/* Phase 14 Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-lime-100 pb-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lime-100 text-lime-950 mb-2">
            📐 فاز ۱۴ فعال شد: پازل تعاملی اثبات هندسی (فصل ۳) + اثبات‌های بصری بدون کلام (فصل ۴ و ۵)
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
            کارگاه ساختمان اثبات هندسی (فرض، قضیه و حکم) و آزمایشگاه مساحتی اتحادها و مارپیچ رادیکالی
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1">
            کارت‌های فرض، حالت هم‌نهشتی/تشابه و حکم را به ترتیب منطقی بچینید + اثبات چشمی اتحاد مربع دوجمله‌ای، مزدوج و مارپیچ تئودوروس
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('proofs')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'proofs'
                ? 'bg-lime-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🧩 ۱. پازل تعاملی اثبات هندسی (فصل ۳)
          </button>
          <button
            onClick={() => setSubTab('visuals')}
            className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all ${
              subTab === 'visuals'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            🎨 ۲. اثبات‌های بصری بدون کلام (اتحادها و رادیکال)
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: INTERACTIVE GEOMETRIC PROOF PUZZLE */}
      {subTab === 'proofs' && (
        <div className="space-y-5">
          {/* Puzzle Selector Bar */}
          <div className="bg-gradient-to-l from-lime-50 to-emerald-50 border border-lime-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold text-lime-950">قضیه‌های هندسی فصل ۳:</span>
              {GEOMETRIC_PROOF_PUZZLES.map((pz, idx) => {
                const isSolved = solvedPuzzleIds.includes(pz.id);
                return (
                  <button
                    key={pz.id}
                    onClick={() => {
                      setActivePuzzleIdx(idx);
                      setPlacedCardIds([]);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activePuzzleIdx === idx
                        ? 'bg-lime-700 text-white shadow'
                        : isSolved
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-white text-slate-700 border border-lime-200'
                    }`}
                  >
                    {isSolved ? '✅ ' : '📐 '}قضیه {idx + 1}: {pz.theoremBadge.slice(0, 22)}...
                  </button>
                );
              })}
            </div>

            <div className="bg-white px-3.5 py-1.5 rounded-xl border border-lime-300 text-xs font-extrabold text-lime-950">
              🏆 اثبات‌های تکمیل‌شده: {solvedPuzzleIds.length} از {GEOMETRIC_PROOF_PUZZLES.length}
            </div>
          </div>

          {/* Active Proof Workspace */}
          <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white shadow-sm space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center border-b border-slate-100 pb-4">
              <div className="lg:col-span-2 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-lime-100 text-lime-950 text-xs font-extrabold">
                    {currentPuzzle.theoremBadge}
                  </span>
                  <span className="text-xs text-slate-500">{currentPuzzle.chapterRef}</span>
                </div>
                <h3 className="text-base md:text-lg font-extrabold text-slate-900">
                  {currentPuzzle.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                  {currentPuzzle.problemStatement}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-2">
                    <div className="text-[11px] font-extrabold text-blue-900">فرض مسئله:</div>
                    <Latex math={currentPuzzle.givenLatex} block />
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2">
                    <div className="text-[11px] font-extrabold text-emerald-900">حکم (هدف اثبات):</div>
                    <Latex math={currentPuzzle.targetLatex} block />
                  </div>
                </div>
              </div>

              {/* Dynamic Geometric SVG Figure */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col items-center justify-center">
                <div className="text-[11px] font-bold text-slate-500 mb-1">
                  شکل هندسی قضیه {currentPuzzle.id}:
                </div>
                <svg width="210" height="145" viewBox="0 0 210 145" className="overflow-visible">
                  {currentPuzzle.svgType === 'isosceles' && (
                    <>
                      <polygon
                        points="105,15 35,125 175,125"
                        fill="#ecfccb"
                        stroke="#3f6212"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="105"
                        y1="15"
                        x2="105"
                        y2="125"
                        stroke="#dc2626"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      <text x="100" y="11" fontSize="12" fontWeight="bold" fill="#0f172a">
                        A
                      </text>
                      <text x="20" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        B
                      </text>
                      <text x="180" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        C
                      </text>
                      <text x="100" y="140" fontSize="12" fontWeight="bold" fill="#dc2626">
                        M
                      </text>
                    </>
                  )}
                  {currentPuzzle.svgType === 'parallelogram' && (
                    <>
                      <polygon
                        points="55,25 185,25 155,120 25,120"
                        fill="#e0e7ff"
                        stroke="#3730a3"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="55"
                        y1="25"
                        x2="155"
                        y2="120"
                        stroke="#dc2626"
                        strokeWidth="2"
                      />
                      <text x="42" y="22" fontSize="12" fontWeight="bold" fill="#0f172a">
                        A
                      </text>
                      <text x="190" y="22" fontSize="12" fontWeight="bold" fill="#0f172a">
                        B
                      </text>
                      <text x="162" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        C
                      </text>
                      <text x="12" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        D
                      </text>
                    </>
                  )}
                  {currentPuzzle.svgType === 'right-triangle' && (
                    <>
                      <line x1="20" y1="75" x2="175" y2="20" stroke="#0f172a" strokeWidth="2.5" />
                      <line x1="20" y1="75" x2="175" y2="130" stroke="#0f172a" strokeWidth="2.5" />
                      <line x1="20" y1="75" x2="165" y2="75" stroke="#dc2626" strokeWidth="2.5" />
                      <line
                        x1="165"
                        y1="75"
                        x2="147"
                        y2="30"
                        stroke="#0284c7"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                      <line
                        x1="165"
                        y1="75"
                        x2="147"
                        y2="120"
                        stroke="#0284c7"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                      <text x="8" y="80" fontSize="12" fontWeight="bold" fill="#0f172a">
                        O
                      </text>
                      <text x="172" y="79" fontSize="12" fontWeight="bold" fill="#dc2626">
                        P
                      </text>
                      <text x="140" y="22" fontSize="12" fontWeight="bold" fill="#0284c7">
                        A
                      </text>
                      <text x="140" y="138" fontSize="12" fontWeight="bold" fill="#0284c7">
                        B
                      </text>
                    </>
                  )}
                  {currentPuzzle.svgType === 'thales' && (
                    <>
                      <polygon
                        points="105,15 35,125 175,125"
                        fill="#fef3c7"
                        stroke="#b45309"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="77"
                        y1="60"
                        x2="133"
                        y2="60"
                        stroke="#dc2626"
                        strokeWidth="2.5"
                      />
                      <text x="100" y="12" fontSize="12" fontWeight="bold" fill="#0f172a">
                        A
                      </text>
                      <text x="62" y="62" fontSize="12" fontWeight="bold" fill="#dc2626">
                        D
                      </text>
                      <text x="139" y="62" fontSize="12" fontWeight="bold" fill="#dc2626">
                        E
                      </text>
                      <text x="20" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        B
                      </text>
                      <text x="180" y="130" fontSize="12" fontWeight="bold" fill="#0f172a">
                        C
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Two-Column Interactive Proof Builder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Column 1: Available Scrambled Cards */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-800">
                    🃏 کارت‌های استدلال به‌هم‌ریخته (به ترتیب منطقی روی کارت‌ها بزنید):
                  </span>
                  <button
                    onClick={handleAutoSolveCurrentProof}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900 hover:bg-indigo-200"
                  >
                    ✨ چیدمان خودکار کلید اثبات
                  </button>
                </div>

                {availableCards.length === 0 ? (
                  <div className="p-6 text-center text-xs font-bold text-emerald-800 bg-emerald-50 rounded-xl border border-emerald-200">
                    تمام ۵ کارت در ستون اثبات قرار گرفتند! نتیجه بررسی منطقی را در ستون مقابل ببینید.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {availableCards.map((card) => (
                      <div
                        key={card.id}
                        onClick={() => handleAddCardToProof(card.id)}
                        className="cursor-pointer p-3 rounded-xl border-2 border-slate-200 bg-white hover:border-lime-500 hover:bg-lime-50/40 transition-all space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                          <span>➕ افزودن به گام {placedCards.length + 1} اثبات</span>
                          <span className="text-[11px] text-indigo-700">لمس کنید</span>
                        </div>
                        <p className="text-xs font-bold text-slate-900">{card.text}</p>
                        <div className="bg-slate-50 rounded-lg p-1.5 border border-slate-100">
                          <Latex math={card.latex} block />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Column 2: Student's Constructed Proof Tower */}
              <div className="bg-lime-50/40 border-2 border-lime-300 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-lime-950">
                    🏛️ ساختمان اثبات مرحله‌ای شما ({placedCards.length} از ۵ گام):
                  </span>
                  {placedCards.length > 0 && (
                    <button
                      onClick={() => setPlacedCardIds([])}
                      className="text-xs font-bold text-rose-700 hover:underline"
                    >
                      🔄 پاک کردن و چیدمان مجدد
                    </button>
                  )}
                </div>

                {placedCards.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 border-2 border-dashed border-lime-300 rounded-xl">
                    هنوز کارتی انتخاب نکرده‌اید. از ستون کارت‌های به‌هم‌ریخته، ابتدا کارت‌های «فرض»، سپس «قضیه هم‌نهشتی/تشابه» و در پایان «نتیجه حکم» را انتخاب کنید.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {placedCards.map((card, idx) => {
                      const isCorrectPosition = card.correctOrder === idx + 1;
                      return (
                        <div
                          key={card.id}
                          onClick={() => handleRemoveCardFromProof(card.id)}
                          className={`cursor-pointer p-3 rounded-xl border-2 transition-all space-y-1 ${
                            isCorrectPosition
                              ? 'bg-emerald-50 border-emerald-400'
                              : 'bg-rose-50 border-rose-400'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-extrabold">
                            <span
                              className={
                                isCorrectPosition ? 'text-emerald-900' : 'text-rose-900'
                              }
                            >
                              {isCorrectPosition
                                ? `✅ گام ${idx + 1} صحیح (${card.roleBadge})`
                                : `⚠️ گام ${idx + 1} نیاز به جابه‌جایی دارد (جای اصلی: گام ${card.correctOrder})`}
                            </span>
                            <span className="text-[11px] text-slate-500">✖ حذف</span>
                          </div>
                          <p className="text-xs text-slate-800">{card.text}</p>
                          <div className="bg-white rounded-lg p-1.5 border border-slate-200">
                            <Latex math={card.latex} block />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {proofVerification.isAllCorrect && (
                  <div className="bg-emerald-600 text-white rounded-xl p-3.5 text-xs font-bold space-y-1 shadow">
                    <div className="text-sm font-extrabold">
                      🎉 آفرین! ساختمان اثبات هندسی شما ۱۰۰٪ منطبق بر کلید امتحان نهایی است!
                    </div>
                    <div>💡 {currentPuzzle.pedagogicalTakeaway}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: VISUAL PROOFS WITHOUT WORDS (ALGEBRAIC IDENTITIES & RADICAL SPIRAL) */}
      {subTab === 'visuals' && (
        <div className="space-y-5">
          {/* 3 Visual Proof Labs Selector */}
          <div className="bg-gradient-to-l from-indigo-50 to-violet-50 border border-indigo-200 rounded-xl p-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-indigo-950 ml-2">
              اثبات بصری بدون کلام را انتخاب کنید:
            </span>
            {[
              { id: 'binomial', label: '🟦 ۱. اثبات مساحتی اتحاد مربع دوجمله‌ای (a+b)²' },
              { id: 'conjugate', label: '🟧 ۲. اثبات مساحتی اتحاد مزدوج a² - b² = (a-b)(a+b)' },
              { id: 'theodorus', label: '🐚 ۳. مارپیچ رادیکالی تئودوروس (ساخت هندسی √2 تا √12)' }
            ].map((lab) => (
              <button
                key={lab.id}
                onClick={() => setActiveVisualLab(lab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeVisualLab === lab.id
                    ? 'bg-indigo-700 text-white shadow'
                    : 'bg-white text-slate-700 border border-indigo-200 hover:bg-indigo-100/50'
                }`}
              >
                {lab.label}
              </button>
            ))}
          </div>

          {/* VISUAL LAB 1: BINOMIAL SQUARE (a+b)^2 AREA DISSECTION */}
          {activeVisualLab === 'binomial' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                چرا <Latex math="(a+b)^2" /> برابر با <Latex math="a^2 + 2ab + b^2" /> است و هرگز برابر با <Latex math="a^2 + b^2" /> نیست؟
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                    <label className="block text-xs font-bold text-slate-700">
                      طول پاره خط اول (a = {visA} واحد):
                      <input
                        type="range"
                        min={2}
                        max={10}
                        value={visA}
                        onChange={(e) => setVisA(Number(e.target.value))}
                        className="w-full mt-1"
                      />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">
                      طول پاره خط دوم (b = {visB} واحد):
                      <input
                        type="range"
                        min={1}
                        max={8}
                        value={visB}
                        onChange={(e) => setVisB(Number(e.target.value))}
                        className="w-full mt-1"
                      />
                    </label>
                  </div>

                  <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-indigo-950">
                      جمع مساحت ۴ قطعه تشکیل‌دهنده مربع بزرگ به ضلع ({visA} + {visB} = {visA + visB}):
                    </div>
                    <Latex
                      math={`(${visA} + ${visB})^2 = \\underbrace{${visA}^2}_{\\text{Blue } (${
                        visA * visA
                      })} + \\underbrace{2(${visA} \\times ${visB})}_{\\text{2 Green } (${
                        2 * visA * visB
                      })} + \\underbrace{${visB}^2}_{\\text{Amber } (${visB * visB})} = ${
                        (visA + visB) ** 2
                      }`}
                      block
                    />
                    <p className="text-xs font-bold text-rose-800 bg-rose-50 p-2 rounded-lg border border-rose-200">
                      👁️ مشاهده چشمی تله امتحانی: اگر دانش‌آموزی فقط a² + b² ({visA * visA + visB * visB}) را بنویسد، در واقع مساحت دو مستطیل سبز رنگ (2ab = {2 * visA * visB}) را از مربع حذف کرده است!
                    </p>
                  </div>
                </div>

                {/* Dynamic Area Square SVG */}
                <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <svg width="260" height="260" viewBox="0 0 260 260">
                    {/* Top-left a^2 square */}
                    <rect
                      x="20"
                      y="20"
                      width={aPx}
                      height={aPx}
                      fill="#93c5fd"
                      stroke="#1d4ed8"
                      strokeWidth="2"
                    />
                    <text
                      x={20 + aPx / 2}
                      y={20 + aPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="bold"
                      fill="#1e3a8a"
                    >
                      a² = {visA * visA}
                    </text>

                    {/* Top-right a*b rectangle */}
                    <rect
                      x={20 + aPx}
                      y="20"
                      width={bPx}
                      height={aPx}
                      fill="#6ee7b7"
                      stroke="#047857"
                      strokeWidth="2"
                    />
                    <text
                      x={20 + aPx + bPx / 2}
                      y={20 + aPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="bold"
                      fill="#064e3b"
                    >
                      ab={visA * visB}
                    </text>

                    {/* Bottom-left a*b rectangle */}
                    <rect
                      x="20"
                      y={20 + aPx}
                      width={aPx}
                      height={bPx}
                      fill="#6ee7b7"
                      stroke="#047857"
                      strokeWidth="2"
                    />
                    <text
                      x={20 + aPx / 2}
                      y={20 + aPx + bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="bold"
                      fill="#064e3b"
                    >
                      ab = {visA * visB}
                    </text>

                    {/* Bottom-right b^2 square */}
                    <rect
                      x={20 + aPx}
                      y={20 + aPx}
                      width={bPx}
                      height={bPx}
                      fill="#fde047"
                      stroke="#b45309"
                      strokeWidth="2"
                    />
                    <text
                      x={20 + aPx + bPx / 2}
                      y={20 + aPx + bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="bold"
                      fill="#78350f"
                    >
                      b²={visB * visB}
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          )}

          {/* VISUAL LAB 2: DIFFERENCE OF SQUARES a^2 - b^2 = (a-b)(a+b) */}
          {activeVisualLab === 'conjugate' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                اثبات هندسی اتحاد مزدوج: برش مربع کوچک <Latex math="b^2" /> از گوشه مربع بزرگ <Latex math="a^2" />
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="text-xs font-bold text-slate-700">
                  ضلع مربع بزرگ‌تر (a = {Math.max(visA, visB + 1)}):
                  <input
                    type="range"
                    min={5}
                    max={12}
                    value={Math.max(visA, visB + 1)}
                    onChange={(e) => setVisA(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </label>
                <label className="text-xs font-bold text-slate-700">
                  ضلع مربع بریده‌شده (b = {Math.min(visB, visA - 1)}):
                  <input
                    type="range"
                    min={1}
                    max={Math.max(1, visA - 1)}
                    value={Math.min(visB, visA - 1)}
                    onChange={(e) => setVisB(Number(e.target.value))}
                    className="w-full mt-1"
                  />
                </label>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
                <Latex
                  math={`a^2 - b^2 = ${visA}^2 - ${Math.min(visB, visA - 1)}^2 = (${visA} - ${Math.min(
                    visB,
                    visA - 1
                  )})(${visA} + ${Math.min(visB, visA - 1)}) = ${
                    visA - Math.min(visB, visA - 1)
                  } \\times ${visA + Math.min(visB, visA - 1)} = ${
                    visA * visA - Math.min(visB, visA - 1) ** 2
                  }`}
                  block
                />
                <p className="text-xs font-bold text-amber-950">
                  📐 وقتی از مربع بزرگ به مساحت a²، مربع کوچک گوشه (b²) را قیچی کنیم، ناحیه L شکل باقی‌مانده دقیقاً یک مستطیل به عرض (a - b) و طول (a + b) می‌سازد!
                </p>
              </div>
            </div>
          )}

          {/* VISUAL LAB 3: SPIRAL OF THEODORUS (RADICALS CONSTRUCTED BY PYTHAGORAS) */}
          {activeVisualLab === 'theodorus' && (
            <div className="border-2 border-slate-200 rounded-2xl p-5 bg-white space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm md:text-base font-extrabold text-slate-900">
                  🐚 مارپیچ فیثاغورسی تئودوروس (فصل ۲ و ۴): ساخت هندسی رادیکال‌های متوالی با مثلث‌های قائم‌الزاویه
                </h3>
                <label className="flex items-center gap-2 text-xs font-extrabold text-indigo-900 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                  <span>تعداد مراحل رادیکال (تا √{spiralMaxN}):</span>
                  <input
                    type="range"
                    min={2}
                    max={11}
                    value={spiralMaxN}
                    onChange={(e) => setSpiralMaxN(Number(e.target.value))}
                    className="w-32"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
                <div className="space-y-3">
                  <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-indigo-950">
                      فرمول بازگشتی وتر مثلث قائم‌الزاویه در مرحله آخر (√{spiralMaxN}):
                    </div>
                    <Latex
                      math={`c_{${spiralMaxN}} = \\sqrt{(\\sqrt{${spiralMaxN - 1}})^2 + 1^2} = \\sqrt{${
                        spiralMaxN - 1
                      } + 1} = \\sqrt{${spiralMaxN}} \\approx ${Math.sqrt(spiralMaxN).toFixed(3)}`}
                      block
                    />
                    <p className="text-xs text-slate-700 leading-relaxed">
                      در کتاب ریاضی نهم برای نمایش اعداد گنگ روی محور از وتر مثلث قائم‌الزاویه استفاده می‌کنیم. اگر روی وتر هر مثلث (<Latex math="\sqrt{n}" />)، یک ضلع عمود به طول ۱ واحد بسازیم، وتر مثلث بعدی دقیقاً برابر با <Latex math="\sqrt{n+1}" /> خواهد شد!
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-2xl p-4 flex flex-col items-center justify-center">
                  <svg width="280" height="280" viewBox="0 0 280 280">
                    {theodorusTriangles.triangles.map((t, idx) => (
                      <g key={t.n}>
                        <polygon
                          points={`${theodorusTriangles.centerX},${theodorusTriangles.centerY} ${t.x1},${t.y1} ${t.x2},${t.y2}`}
                          fill={`hsla(${(idx * 38) % 360}, 85%, 60%, 0.35)`}
                          stroke={`hsl(${(idx * 38) % 360}, 90%, 65%)`}
                          strokeWidth="2"
                        />
                        <text
                          x={t.x2}
                          y={t.y2}
                          fontSize="11"
                          fontWeight="bold"
                          fill="#f8fafc"
                          dx="4"
                          dy="-4"
                        >
                          √{t.n}
                        </text>
                      </g>
                    ))}
                    <circle
                      cx={theodorusTriangles.centerX}
                      cy={theodorusTriangles.centerY}
                      r="3.5"
                      fill="#facc15"
                    />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
