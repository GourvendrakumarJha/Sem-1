export type PlaygroundId =
  | 'matrix'
  | 'curvature'
  | 'fiber-optics'
  | 'quantum-box'
  | 'ac-phasor'
  | 'digital-sandbox'

export type DiagramId =
  | 'matrix-echelon'
  | 'mvt-tangent'
  | 'coord-systems'
  | 'vector-ops'
  | 'newtons-rings'
  | 'laser-cavity'
  | 'optical-fiber'
  | 'em-wave'
  | 'tunneling'
  | 'energy-bands'
  | 'star-delta'
  | 'power-triangle'
  | 'transformer'
  | 'pn-diode-iv'
  | 'power-grid'
  | 'von-neumann'
  | 'memory-hierarchy'
  | 'network-topologies'
  | 'cia-triad'
  | 'blockchain-chain'
  | 'self-body'
  | 'four-orders'

export interface ReferenceBook {
  title: string
  authors: string
  publisher: string
}

export interface CourseOutcome {
  id: string
  statement: string
}

export interface TableBlock {
  caption?: string
  headers: string[]
  rows: string[][]
}

export interface FormulaItem {
  label: string
  expr: string // LaTeX without $$ delimiters
  note?: string
}

export interface ConceptTopic {
  code: string // e.g. "1.1"
  title: string
  tag: 'MUST KNOW' | 'EXAM FAV' | 'DERIVATION' | 'CONCEPT' | 'NUMERICAL'
  summary: string // supports $...$ inline LaTeX and **bold** and `code`
  points: string[] // rich bullet list (supports $...$, **bold**, `code`)
  formulas?: FormulaItem[]
  table?: TableBlock
  diagram?: DiagramId
  analogy: string // witty "Chai-Break Analogy"
  trap?: string // "Exam Trap Alert"
}

export interface TSOSolutionStep {
  label: string
  detail: string // supports inline $...$, block $$...$$, **bold**, `code`, newlines
}

export interface SolvedTSO {
  id: string // e.g. "TSO 1a"
  statement: string // exact from syllabus PDF
  kind: 'NUMERICAL' | 'DERIVATION' | 'THEORY' | 'COMPARISON' | 'APPLICATION'
  problemPrompt?: string // worked example prompt when TSO asks to find/apply/solve
  conceptHook: string // 1-2 line witty framing & approach
  steps: TSOSolutionStep[]
  table?: TableBlock
  finalAnswer: string // boxed takeaway / exact numeric result
  tldr: string // "2:59 AM TL;DR"
  examTip?: string // examiner marking tip
}

export interface Flashcard {
  front: string
  back: string
  hint?: string
}

export interface QuizQuestion {
  q: string
  options: [string, string, string, string]
  correct: 0 | 1 | 2 | 3
  explain: string
  roast: string // playful quip shown on wrong answer
}

export interface Unit {
  number: number // 1..5
  code: string // "Unit 1.0"
  title: string
  hours: number
  mappedCO: string
  vibe: string // humorous subtitle for the unit
  concepts: ConceptTopic[]
  tsos: SolvedTSO[]
  playground?: PlaygroundId
  flashcards: Flashcard[]
  quiz: QuizQuestion[]
}

export type SubjectDoodle =
  | 'math'
  | 'physics'
  | 'beee'
  | 'cfet'
  | 'uhv'
  | 'physics-lab'
  | 'beee-lab'
  | 'pps-lab'

export interface TheoryCourse {
  kind: 'theory'
  code: string
  shortName: string
  title: string
  ltpc: string // "3-0-0-3"
  credits: number
  totalHours: number
  accent: string // bright hex (used with dark ink)
  accentSoft: string // soft tint for daylight accents
  doodle: SubjectDoodle
  tagline: string
  intro: string
  syllabusQuirk?: string
  cos: CourseOutcome[]
  units: Unit[]
  references: ReferenceBook[]
}

export interface VivaQA {
  q: string
  a: string
}

export interface LabCodeSnippet {
  title: string
  language: 'c' | 'cpp'
  code: string
  output?: string
}

export interface LabExperiment {
  id: string // "LE-1"
  title: string
  mappedCO: string
  lsos: string[]
  aim: string
  isVirtual?: boolean
  quip: string // funny 1-liner about doing this lab
  // Theory/hardware labs (Physics & BEEE)
  apparatus?: string[]
  principle?: string
  formula?: FormulaItem[]
  procedure?: string[]
  sampleResult?: string
  precautions?: string[]
  // Coding labs (PPS)
  language?: 'C' | 'C++'
  algorithm?: string[]
  code?: string | LabCodeSnippet[]
  sampleIO?: string
  complexity?: string
  viva: VivaQA[]
}

export interface LabCourse {
  kind: 'lab'
  code: string
  shortName: string
  title: string
  ltpc: string
  credits: number
  accent: string
  accentSoft: string
  doodle: SubjectDoodle
  tagline: string
  intro: string
  syllabusQuirk?: string
  cos?: CourseOutcome[]
  experiments: LabExperiment[]
}

export interface CheatSheetItem {
  id: string
  subjectCode: string
  subjectShort: string
  accent: string
  unit: string
  title: string
  expr?: string // LaTeX block
  text?: string // inline-formatted concise note
  tip?: string
}

export interface CourseCatalogSummary {
  kind: 'theory' | 'lab'
  code: string
  shortName: string
  title: string
  ltpc: string
  credits: number
  accent: string
  accentSoft: string
  doodle: SubjectDoodle
  tagline: string
  countLabel: string
  tsoOrLabCount: number
  unitCount?: number
  totalHours?: number
}
