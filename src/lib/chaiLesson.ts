import type { ConceptTopic, DiagramId, FormulaItem, LabExperiment, SolvedTSO, TableBlock } from '../data/types'
import { richTextToSpeech, texToSpoken } from './latexToSpeech'

export type ChaiMood = 'chill' | 'hyped' | 'panic' | 'smug' | 'thinking' | 'warning'

export type VisualSceneId =
  | 'eigen-stretch'
  | 'linear-system'
  | 'calculus-slope'
  | 'integral-slices'
  | 'diffraction-slit'
  | 'polarizer'
  | 'laser-levels'
  | 'maxwell-field'
  | 'quantum-wave'
  | 'hall-effect'
  | 'nano-scale'
  | 'circuit-loop'
  | 'ac-sine'
  | 'motor-coil'
  | 'bjt-switch'
  | 'logic-gates'
  | 'cpu-cycle'
  | 'network-packet'
  | 'uhv-harmony'
  | 'lab-bench'

export type LessonBeat =
  | {
      kind: 'intro'
      kicker: string
      title: string
      body: string
      extra?: string
      scene: VisualSceneId
      diagram?: DiagramId
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'diagram'
      kicker: string
      title: string
      diagram: DiagramId
      caption: string
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'points'
      kicker: string
      title: string
      allPoints: string[]
      activeIndex: number
      scene: VisualSceneId
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'formulas'
      kicker: string
      title: string
      formulas: FormulaItem[]
      activeIndex: number
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'table'
      kicker: string
      title: string
      table: TableBlock
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'analogy'
      kicker: string
      topicTitle: string
      analogy: string
      scene: VisualSceneId
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'trap'
      kicker: string
      title: string
      trap: string
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'step'
      kicker: string
      title: string
      stepIndex: number
      totalSteps: number
      stepLabel: string
      stepDetail: string
      stepLabels: string[]
      mood: ChaiMood
      speech: string
    }
  | {
      kind: 'recap'
      kicker: string
      title: string
      highlight: string
      tldr?: string
      tip?: string
      keyFormula?: FormulaItem
      mood: ChaiMood
      speech: string
    }

export interface ChaiLesson {
  id: string
  kind: 'concept' | 'tso' | 'lab'
  courseCode: string
  itemKey: string
  badge: string
  title: string
  accent: string
  beats: LessonBeat[]
}

export function matchVisualScene(courseCode: string, text: string): VisualSceneId {
  if (courseCode.endsWith('P')) return 'lab-bench'
  const t = text.toLowerCase()

  if (courseCode === '100102') {
    if (/eigen|cayley|diagonal|quadratic|canonical|similar/.test(t)) return 'eigen-stretch'
    if (/rank|echelon|linear eq|consistency|gauss|cramer|matrix|matrices/.test(t)) return 'linear-system'
    if (/integral|double|triple|polar|beta|gamma|elliptic|line|surface|volume|green|stokes/.test(t)) return 'integral-slices'
    return 'calculus-slope'
  }
  if (courseCode === '100104') {
    if (/nano|0d|1d|2d|quantum dot|graphene|bulk/.test(t)) return 'nano-scale'
    if (/hall|solar|photodiode|led|fermi|drift|diffusion|extrinsic|intrinsic|band/.test(t)) return 'hall-effect'
    if (/quantum|schr|de broglie|heisenberg|wave function|well|box|tunnel|barrier/.test(t)) return 'quantum-wave'
    if (/polariz|nicol|birefring|double-refract/.test(t)) return 'polarizer'
    if (/diffract|grating|rayleigh|resolving|interference|newton|michelson/.test(t)) return 'diffraction-slit'
    if (/laser|ruby|he–ne|he-ne|fiber|fibre|tir|pumping|attenuation/.test(t)) return 'laser-levels'
    return 'maxwell-field'
  }
  if (courseCode === '100111') {
    if (/binary|octal|hex|logic|gate|boolean|7805|7912|7-segment|ic\b|digital/.test(t)) return 'logic-gates'
    if (/bjt|transistor|npn|pnp|amplifier|rectifier|zener|diode|semiconductor|breakdown/.test(t)) return 'bjt-switch'
    if (/motor|dc machine|transformer|induction|electromagnetic|inductance/.test(t)) return 'motor-coil'
    if (/ac|sine|waveform|rms|peak|form factor|phase|phasor|impedance|power factor|three-phase/.test(t)) return 'ac-sine'
    return 'circuit-loop'
  }
  if (courseCode === '100108') {
    if (/binary|decimal|octal|hex|complement|ascii|unicode|arithmetic|number system/.test(t)) return 'logic-gates'
    if (/network|internet|ip|tcp|udp|http|dns|topolog|transmission|lan|wan|iot|cyber|blockchain|data science|wifi|wireless/.test(t)) return 'network-packet'
    return 'cpu-cycle'
  }
  if (courseCode === '100109') return 'uhv-harmony'
  return 'cpu-cycle'
}

export function buildConceptLesson(
  courseCode: string,
  courseName: string,
  accent: string,
  c: ConceptTopic,
): ChaiLesson {
  const cleanTitle = richTextToSpeech(c.title)
  const scene = matchVisualScene(courseCode, `${c.code} ${c.title} ${c.summary}`)
  const beats: LessonBeat[] = []

  beats.push({
    kind: 'intro',
    kicker: `${courseName} · TOPIC ${c.code} · ${c.tag}`,
    title: c.title,
    body: c.summary,
    scene,
    mood: 'hyped',
    speech: `Hey! Grab a sip of chai. Let’s break down ${cleanTitle}. ${richTextToSpeech(c.summary)}`,
  })

  if (c.diagram) {
    beats.push({
      kind: 'diagram',
      kicker: `VISUAL DIAGRAM · ${c.code}`,
      title: `Look at how ${c.title.replace(/\$[^$]+\$/g, '').trim()} works`,
      diagram: c.diagram,
      caption: c.points[0] ?? c.summary,
      mood: 'thinking',
      speech: `Check out the diagram on the board! Follow the labels and arrows closely. ${richTextToSpeech(c.points[0] ?? '')}`,
    })
  }

  // Group into concise per-point spotlight beats (cap at 5 beats so pacing stays snappy)
  const startIdx = c.diagram && c.points.length > 1 ? 1 : 0
  const displayPoints = c.points.slice(startIdx, startIdx + 5)
  displayPoints.forEach((pt, i) => {
    beats.push({
      kind: 'points',
      kicker: `KEY IDEA ${i + 1} OF ${displayPoints.length}`,
      title: c.title,
      allPoints: displayPoints,
      activeIndex: i,
      scene,
      mood: i % 2 === 0 ? 'chill' : 'smug',
      speech: `${i === 0 ? 'First key idea:' : i === displayPoints.length - 1 ? 'And remember this:' : 'Next point:'} ${richTextToSpeech(pt)}`,
    })
  })

  if (c.formulas && c.formulas.length > 0) {
    c.formulas.slice(0, 3).forEach((f, i) => {
      beats.push({
        kind: 'formulas',
        kicker: `FORMULA SPOTLIGHT ${i + 1} OF ${Math.min(c.formulas!.length, 3)}`,
        title: f.label,
        formulas: c.formulas!.slice(0, 3),
        activeIndex: i,
        mood: 'thinking',
        speech: `Important formula! ${richTextToSpeech(f.label)}: ${texToSpoken(f.expr)}. ${f.note ? richTextToSpeech(f.note) : ''}`,
      })
    })
  }

  if (c.table) {
    beats.push({
      kind: 'table',
      kicker: 'SIDE-BY-SIDE COMPARISON',
      title: c.table.caption ?? `${c.code} Quick Table`,
      table: c.table,
      mood: 'chill',
      speech: `Here is the quick comparison table on the board, comparing ${c.table.headers.map(richTextToSpeech).join(', ')}. Pause here if you want to scan the rows!`,
    })
  }

  if (c.analogy) {
    beats.push({
      kind: 'analogy',
      kicker: 'CHAI-BREAK ANALOGY',
      topicTitle: c.title,
      analogy: c.analogy,
      scene,
      mood: 'smug',
      speech: `Now think of it the easy way! ${richTextToSpeech(c.analogy)}`,
    })
  }

  if (c.trap) {
    beats.push({
      kind: 'trap',
      kicker: 'EXAM TRAP ALERT!',
      title: 'Don’t lose easy marks here!',
      trap: c.trap,
      mood: 'warning',
      speech: `Whoa, watch out for this classic exam trap! ${richTextToSpeech(c.trap)}`,
    })
  }

  beats.push({
    kind: 'recap',
    kicker: `TOPIC ${c.code} COMPLETE!`,
    title: c.title,
    highlight: c.summary,
    keyFormula: c.formulas?.[0],
    tip: c.trap ? `Watch out: ${c.trap}` : 'Mark this topic read to earn +25 XP and keep moving!',
    mood: 'hyped',
    speech: `Boom! You’ve got the core picture of ${cleanTitle}. Hit Got It to save your plus 25 XP, or jump straight to the next topic!`,
  })

  return {
    id: `concept:${courseCode}:${c.code}`,
    kind: 'concept',
    courseCode,
    itemKey: c.code,
    badge: `${c.code} · ${c.tag}`,
    title: c.title,
    accent,
    beats,
  }
}

export function buildTsoLesson(
  courseCode: string,
  courseName: string,
  accent: string,
  tso: SolvedTSO,
): ChaiLesson {
  const scene = matchVisualScene(courseCode, `${tso.statement} ${tso.conceptHook}`)
  const beats: LessonBeat[] = []

  beats.push({
    kind: 'intro',
    kicker: `${courseName} · ${tso.id} · ${tso.kind}`,
    title: tso.statement,
    body: tso.conceptHook,
    extra: tso.problemPrompt,
    scene,
    mood: 'hyped',
    speech: `Let’s solve ${tso.id}! ${richTextToSpeech(tso.statement)}. Here is the game plan: ${richTextToSpeech(tso.conceptHook)}`,
  })

  const labels = tso.steps.map((s) => s.label)
  tso.steps.forEach((st, i) => {
    beats.push({
      kind: 'step',
      kicker: `SOLUTION STEP ${i + 1} OF ${tso.steps.length}`,
      title: st.label,
      stepIndex: i,
      totalSteps: tso.steps.length,
      stepLabel: st.label,
      stepDetail: st.detail,
      stepLabels: labels,
      mood: i === tso.steps.length - 1 ? 'smug' : 'thinking',
      speech: `Step ${i + 1}: ${richTextToSpeech(st.label)}. ${richTextToSpeech(st.detail)}`,
    })
  })

  if (tso.table) {
    beats.push({
      kind: 'table',
      kicker: 'SOLUTION TABLE',
      title: tso.table.caption ?? `${tso.id} Summary`,
      table: tso.table,
      mood: 'chill',
      speech: `Check the summary table for ${tso.id}, showing ${tso.table.headers.map(richTextToSpeech).join(', ')}.`,
    })
  }

  beats.push({
    kind: 'recap',
    kicker: `${tso.id} SOLVED!`,
    title: 'Final Answer & 2:59 AM TL;DR',
    highlight: tso.finalAnswer,
    tldr: tso.tldr,
    tip: tso.examTip,
    mood: 'hyped',
    speech: `Final answer! ${richTextToSpeech(tso.finalAnswer)}. In short: ${richTextToSpeech(tso.tldr)}. ${tso.examTip ? `Examiner tip: ${richTextToSpeech(tso.examTip)}` : ''}`,
  })

  return {
    id: `tso:${courseCode}:${tso.id}`,
    kind: 'tso',
    courseCode,
    itemKey: tso.id,
    badge: `${tso.id} · ${tso.kind}`,
    title: tso.statement,
    accent,
    beats,
  }
}

export function buildLabLesson(
  labCode: string,
  labName: string,
  accent: string,
  exp: LabExperiment,
): ChaiLesson {
  const beats: LessonBeat[] = []

  beats.push({
    kind: 'intro',
    kicker: `${labName} · ${exp.id} · ${exp.mappedCO}`,
    title: exp.title,
    body: exp.aim,
    extra: exp.apparatus?.length ? `Apparatus: ${exp.apparatus.slice(0, 6).join(' · ')}` : undefined,
    scene: 'lab-bench',
    mood: 'hyped',
    speech: `Lab coat on! Today’s experiment is ${exp.id}: ${richTextToSpeech(exp.title)}. The aim is: ${richTextToSpeech(exp.aim)}`,
  })

  if (exp.principle) {
    beats.push({
      kind: 'analogy',
      kicker: 'THEORY & PRINCIPLE',
      topicTitle: exp.title,
      analogy: exp.principle,
      scene: 'lab-bench',
      mood: 'thinking',
      speech: `Here is the principle behind it. ${richTextToSpeech(exp.principle)}`,
    })
  }

  if (exp.formula && exp.formula.length > 0) {
    exp.formula.slice(0, 2).forEach((f, i) => {
      beats.push({
        kind: 'formulas',
        kicker: `LAB FORMULA ${i + 1}`,
        title: f.label,
        formulas: exp.formula!.slice(0, 2),
        activeIndex: i,
        mood: 'thinking',
        speech: `Working formula: ${richTextToSpeech(f.label)}: ${texToSpoken(f.expr)}. ${f.note ? richTextToSpeech(f.note) : ''}`,
      })
    })
  }

  const flow = (exp.procedure ?? exp.algorithm ?? []).slice(0, 6)
  flow.forEach((step, i) => {
    beats.push({
      kind: 'points',
      kicker: `${exp.algorithm ? 'ALGORITHM' : 'PROCEDURE'} STEP ${i + 1} OF ${flow.length}`,
      title: exp.title,
      allPoints: flow,
      activeIndex: i,
      scene: 'lab-bench',
      mood: 'chill',
      speech: `Step ${i + 1}: ${richTextToSpeech(step)}`,
    })
  })

  if (exp.precautions && exp.precautions.length > 0) {
    beats.push({
      kind: 'trap',
      kicker: 'SAFETY & PRECAUTIONS',
      title: 'Before the lab assistant yells!',
      trap: exp.precautions.slice(0, 3).join(' • '),
      mood: 'warning',
      speech: `Quick precautions! ${exp.precautions.slice(0, 3).map(richTextToSpeech).join('. ')}`,
    })
  }

  const topViva = exp.viva[0]
  beats.push({
    kind: 'recap',
    kicker: `${exp.id} READY FOR VIVA!`,
    title: exp.title,
    highlight: exp.sampleResult ?? exp.complexity ?? exp.aim,
    tldr: topViva ? `Viva Q: ${topViva.q} — ${topViva.a}` : undefined,
    tip: 'Hit Sign Lab below once you finish recording observations (+75 XP)!',
    mood: 'hyped',
    speech: `All set for ${exp.id}! ${topViva ? `Quick viva question: ${richTextToSpeech(topViva.q)} Answer: ${richTextToSpeech(topViva.a)}` : 'You’re ready to get your lab record signed!'}`,
  })

  return {
    id: `lab:${labCode}:${exp.id}`,
    kind: 'lab',
    courseCode: labCode,
    itemKey: exp.id,
    badge: `${exp.id} · ${exp.mappedCO}`,
    title: exp.title,
    accent,
    beats,
  }
}
