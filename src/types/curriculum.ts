export type SchoolLevel = 'normal' | 'nemooneh' | 'sampad';

export type ExplanationTone = 'simple' | 'standard' | 'advanced';

export type ThemeMode = 'light' | 'dark' | 'neon';

export type AmbientSoundType = 'none' | 'rain' | 'alpha';

export type AppRoute =
  | 'dashboard'
  | 'skill-tree'
  | 'lessons'
  | 'exercises'
  | 'whiteboard'
  | 'simulator'
  | 'leitner'
  | 'mindmap'
  | 'ai-tutor'
  | 'photo-inspector'
  | 'podcast'
  | 'exam'
  | 'mistakes'
  | 'report-card'
  | 'math-battle';

export type StepHighlightColor = 'emerald' | 'amber' | 'sky' | 'rose' | 'purple';

export interface MathStep {
  id: string;
  stepNumber: number;
  title: string;
  /** فرمول کامل این مرحله به فرمت LaTeX */
  latex: string;
  /** بخش تغییریافته یا ساده‌شده در این خط نسبت به خط قبلی برای رنگ‌بندی بصری */
  changedFragmentLatex?: string;
  /** فرمول با رنگ‌بندی داخلی KaTeX (\textcolor) برای نمایش مستقیم تغییرات */
  coloredLatex: string;
  explanation: string;
  highlightColor: StepHighlightColor;
}

export interface ToneExplanation {
  title: string;
  narrative: string;
  analogy: string;
  keyPoints: string[];
}

export type ToneContentMap = Record<ExplanationTone, ToneExplanation>;

export interface LevelFormulaNote {
  title: string;
  latex: string;
  note: string;
}

export interface LevelSpecificContent {
  badgeText: string;
  summary: string;
  extraFormulas: LevelFormulaNote[];
  examTip: string;
}

export type LevelContentMap = Record<SchoolLevel, LevelSpecificContent>;

export interface PrerequisiteLesson {
  id: string;
  grade: 7 | 8;
  title: string;
  durationMinutes: number;
  description: string;
  coreFormulaLatex: string;
  quickExamples: {
    questionLatex: string;
    answerLatex: string;
    explanation: string;
  }[];
  diagnosticQuestion: {
    questionText: string;
    questionLatex: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface MathExercise {
  id: string;
  source: 'activity' | 'classwork' | 'exercise' | 'supplementary';
  sourceLabel: string;
  pageNumber: number;
  questionNumber: string;
  level: SchoolLevel;
  subtopicId: string;
  questionText: string;
  questionLatex: string;
  hint: string;
  steps: MathStep[];
  finalAnswerLatex: string;
  relatedPrerequisiteId?: string;
}

export interface LeitnerCard {
  id: string;
  chapterId: string;
  subtopicId: string;
  frontTitle: string;
  frontLatex: string;
  backExplanation: string;
  backFormulaLatex: string;
  trapWarning?: string;
  level: SchoolLevel;
}

export interface LeitnerCardProgress {
  cardId: string;
  box: 1 | 2 | 3 | 4 | 5;
  lastReviewedIso: string;
  nextReviewIso: string;
  correctStreak: number;
}

export interface MindMapNode {
  id: string;
  title: string;
  formulaLatex?: string;
  description: string;
  examTrap?: string;
  colorClass: string;
  children?: MindMapNode[];
}

export interface ExamQuestion {
  id: string;
  chapterId: string;
  subtopicId: string;
  level: SchoolLevel;
  type: 'multiple-choice' | 'descriptive';
  questionText: string;
  questionLatex: string;
  options?: string[];
  correctOptionIndex?: number;
  expectedKeywords?: string[];
  finalAnswerLatex: string;
  steps: MathStep[];
  difficultyScore: 1 | 2 | 3;
  relatedPrerequisiteId?: string;
  commonMistakeWarning: string;
}

export interface MistakeRecord {
  id: string;
  questionId: string;
  subtopicId: string;
  questionText: string;
  questionLatex: string;
  userAnswer: string;
  correctAnswerLatex: string;
  commonMistakeWarning: string;
  steps: MathStep[];
  createdAtIso: string;
  resolved: boolean;
  reviewCount: number;
}

export interface SkillNode {
  id: string;
  subtopicId: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  requiredXp: number;
  prerequisiteSkillIds: string[];
  order: number;
  sampleFormulaLatex: string;
}

export interface SubtopicMeta {
  id: string;
  title: string;
  shortTitle: string;
  order: number;
  description: string;
  defaultMastery: number;
}

export interface CoreFormulaItem {
  id: string;
  name: string;
  latex: string;
  coloredBreakdownLatex: string;
  description: string;
}

export interface InteractiveWorkedExample {
  id: string;
  title: string;
  level: SchoolLevel;
  problemText: string;
  problemLatex: string;
  steps: MathStep[];
}

export interface LessonSection {
  id: string;
  subtopicId: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  coreFormulas: CoreFormulaItem[];
  tones: ToneContentMap;
  levels: LevelContentMap;
  interactiveExamples: InteractiveWorkedExample[];
  relatedPrerequisiteIds: string[];
}

export interface PodcastSegment {
  id: string;
  speaker: 'استاد خردمند' | 'آرش (دانش‌آموز)';
  text: string;
  formulaLatex?: string;
  takeawayTip?: string;
}

export interface PodcastEpisode {
  id: string;
  chapterId: string;
  title: string;
  subtitle: string;
  durationEstimate: string;
  segments: PodcastSegment[];
}

export interface ChapterModule {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  isAvailable: boolean;
  subtopics: SubtopicMeta[];
  prerequisites: PrerequisiteLesson[];
  lessons: LessonSection[];
  textbookExercises: MathExercise[];
  flashcards: LeitnerCard[];
  mindMap: MindMapNode;
  examBank: ExamQuestion[];
  skillTree: SkillNode[];
  podcast: PodcastEpisode;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAtIso?: string;
}

export interface PhotoInspectionLineResult {
  lineNumber: number;
  recognizedLatex: string;
  isCorrect: boolean;
  errorType?: 'sign_error' | 'exponent_rule_error' | 'radical_simplification_error' | 'calculation_error';
  feedback: string;
  correctedLatex?: string;
}
