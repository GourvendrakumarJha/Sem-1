import { MATH1_COURSE } from './math1'
import { PHYSICS_COURSE } from './physics'
import { BEEE_COURSE } from './beee'
import { CFET_COURSE } from './cfet'
import { UHV_COURSE } from './uhv'
import { PHYSICS_LAB } from './labs/physicsLab'
import { BEEE_LAB } from './labs/beeeLab'
import { PPS_LAB } from './labs/ppsLab'
import type { LabCourse, SolvedTSO, TheoryCourse } from './types'

export * from './types'
export * from './meta'
export * from './cheatsheet'
export * from './rewards'

export const THEORY_COURSES: TheoryCourse[] = [
  MATH1_COURSE,
  PHYSICS_COURSE,
  BEEE_COURSE,
  CFET_COURSE,
  UHV_COURSE,
]

export const LAB_COURSES: LabCourse[] = [PHYSICS_LAB, BEEE_LAB, PPS_LAB]

export const THEORY_MAP: Record<string, TheoryCourse> = Object.fromEntries(
  THEORY_COURSES.map((c) => [c.code, c]),
)

export const LAB_MAP: Record<string, LabCourse> = Object.fromEntries(
  LAB_COURSES.map((c) => [c.code, c]),
)

export interface SearchEntry {
  id: string
  kind: 'tso' | 'topic' | 'lab' | 'course'
  courseCode: string
  courseName: string
  accent: string
  title: string
  subtitle: string
  unitNumber?: number
  targetHash: string
  haystack: string
}

let cachedIndex: SearchEntry[] | null = null

export function getSearchIndex(): SearchEntry[] {
  if (cachedIndex) return cachedIndex
  const out: SearchEntry[] = []

  for (const c of THEORY_COURSES) {
    out.push({
      id: `c-${c.code}`,
      kind: 'course',
      courseCode: c.code,
      courseName: c.shortName,
      accent: c.accent,
      title: `${c.code} · ${c.title}`,
      subtitle: `${c.units.length} units · ${c.credits} cr`,
      targetHash: `#/course/${c.code}`,
      haystack: `${c.code} ${c.shortName} ${c.title} ${c.tagline}`.toLowerCase(),
    })

    for (const u of c.units) {
      for (const t of u.concepts) {
        out.push({
          id: `top-${c.code}-${u.number}-${t.code}`,
          kind: 'topic',
          courseCode: c.code,
          courseName: c.shortName,
          accent: c.accent,
          title: `${t.code} ${t.title}`,
          subtitle: `Unit ${u.number}: ${u.title}`,
          unitNumber: u.number,
          targetHash: `#/course/${c.code}/u${u.number}`,
          haystack: `${c.code} ${c.shortName} unit ${u.number} ${u.title} ${t.code} ${t.title} ${t.summary} ${t.points.join(' ')}`.toLowerCase(),
        })
      }
      for (const tso of u.tsos) {
        out.push({
          id: `tso-${c.code}-${u.number}-${tso.id}`,
          kind: 'tso',
          courseCode: c.code,
          courseName: c.shortName,
          accent: c.accent,
          title: `${tso.id}: ${tso.statement}`,
          subtitle: `${c.shortName} · Unit ${u.number} · ${tso.kind}`,
          unitNumber: u.number,
          targetHash: `#/course/${c.code}/u${u.number}/tso/${encodeURIComponent(tso.id)}`,
          haystack: `${c.code} ${c.shortName} ${tso.id} ${tso.statement} ${tso.tldr} ${tso.finalAnswer} ${tso.examTip ?? ''}`.toLowerCase(),
        })
      }
    }
  }

  for (const l of LAB_COURSES) {
    out.push({
      id: `l-${l.code}`,
      kind: 'course',
      courseCode: l.code,
      courseName: l.shortName,
      accent: l.accent,
      title: `${l.code} · ${l.title}`,
      subtitle: `${l.experiments.length} experiments · ${l.credits} cr`,
      targetHash: `#/lab/${l.code}`,
      haystack: `${l.code} ${l.shortName} ${l.title} ${l.tagline}`.toLowerCase(),
    })

    for (const ex of l.experiments) {
      out.push({
        id: `exp-${l.code}-${ex.id}`,
        kind: 'lab',
        courseCode: l.code,
        courseName: l.shortName,
        accent: l.accent,
        title: `${ex.id}: ${ex.title}`,
        subtitle: `${l.shortName} · ${ex.mappedCO}`,
        targetHash: `#/lab/${l.code}/${ex.id}`,
        haystack: `${l.code} ${l.shortName} ${ex.id} ${ex.title} ${ex.aim} ${ex.lsos.join(' ')}`.toLowerCase(),
      })
    }
  }

  cachedIndex = out
  return out
}

export interface FlatTSOEntry {
  key: string
  courseCode: string
  courseName: string
  courseTitle: string
  accent: string
  unitNumber: number
  unitCode: string
  unitTitle: string
  unitTotalTSOs: number
  tso: SolvedTSO
  targetHash: string
  haystack: string
}

let cachedTSOs: FlatTSOEntry[] | null = null

export function getAllTSOEntries(): FlatTSOEntry[] {
  if (cachedTSOs) return cachedTSOs
  const out: FlatTSOEntry[] = []
  for (const c of THEORY_COURSES) {
    for (const u of c.units) {
      for (const tso of u.tsos) {
        out.push({
          key: `${c.code}:${tso.id}`,
          courseCode: c.code,
          courseName: c.shortName,
          courseTitle: c.title,
          accent: c.accent,
          unitNumber: u.number,
          unitCode: u.code,
          unitTitle: u.title,
          unitTotalTSOs: u.tsos.length,
          tso,
          targetHash: `#/course/${c.code}/u${u.number}/tso/${encodeURIComponent(tso.id)}`,
          haystack: `${c.code} ${c.shortName} ${u.title} ${tso.id} ${tso.statement} ${tso.tldr} ${tso.finalAnswer} ${tso.kind}`.toLowerCase(),
        })
      }
    }
  }
  cachedTSOs = out
  return out
}
