import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  AlertTriangle,
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  GraduationCap,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Trophy,
  Volume2,
  Wrench,
} from 'lucide-react'
import type { SolvedTSO, TheoryCourse } from '../data/types'
import { TOTAL_UNITS, UNIT_CLEAR_XP, getNextReward } from '../data/rewards'
import { SubjectEmblem } from '../components/Doodles'
import { DataTable, FormulaCard, RichText } from '../components/RichText'
import { ConceptDiagram } from '../components/ConceptDiagram'
import { PlaygroundEmbed } from '../components/Playgrounds'
import { DrillDeck } from '../components/DrillDeck'
import { ChaiMonSvg } from '../components/FunWidgets'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'
import { spawnComicPop } from '../lib/fun'
import { buildConceptLesson, buildTsoLesson, type ChaiLesson } from '../lib/chaiLesson'

const ChaiTutorModal = lazy(() => import('../components/ChaiTutorModal'))

type UnitTab = 'concepts' | 'tsos' | 'playground' | 'drill'

export function TheoryView({
  course,
  initialUnit = 1,
  initialTsoId,
  onNavigate,
}: {
  course: TheoryCourse
  initialUnit?: number
  initialTsoId?: string
  onNavigate: (hash: string) => void
}) {
  const {
    isTSOSolved,
    toggleTSO,
    isConceptMastered,
    toggleConcept,
    solvedTSOs,
    clearedUnits,
    isUnitEverCleared,
  } = useStore()

  const safeUnit = Math.min(Math.max(1, initialUnit), course.units.length)
  const [unitNum, setUnitNum] = useState(safeUnit)
  const [tab, setTab] = useState<UnitTab>(initialTsoId ? 'tsos' : 'concepts')
  const [showMeta, setShowMeta] = useState(false)
  const [tsoFilter, setTsoFilter] = useState<'ALL' | 'UNSOLVED' | 'SOLVED' | SolvedTSO['kind']>('ALL')
  const [openTSOs, setOpenTSOs] = useState<Record<string, boolean>>(() =>
    initialTsoId ? { [initialTsoId]: true } : {},
  )
  const [tutorState, setTutorState] = useState<{ lessons: ChaiLesson[]; index: number } | null>(null)

  useEffect(() => {
    setUnitNum(Math.min(Math.max(1, initialUnit), course.units.length))
  }, [initialUnit, course.code, course.units.length])

  useEffect(() => {
    if (initialTsoId) {
      setTab('tsos')
      setOpenTSOs((p) => ({ ...p, [initialTsoId]: true }))
      window.setTimeout(() => {
        const el = document.getElementById(`tso-${initialTsoId.replace(/\s+/g, '-')}`)
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 120)
    }
  }, [initialTsoId])

  const unit = course.units.find((u) => u.number === unitNum) ?? course.units[0]

  useEffect(() => {
    if (tab === 'playground' && !unit.playground) setTab('concepts')
  }, [tab, unit.playground])

  const totalCourseTSOs = useMemo(
    () => course.units.reduce((s, u) => s + u.tsos.length, 0),
    [course.units],
  )
  const solvedCourseTSOs = solvedTSOs.filter((k) => k.startsWith(`${course.code}:`)).length
  const coursePct = totalCourseTSOs > 0 ? Math.round((solvedCourseTSOs / totalCourseTSOs) * 100) : 0

  const unitSolvedCount = useMemo(
    () => unit.tsos.filter((t) => isTSOSolved(course.code, t.id)).length,
    [unit.tsos, isTSOSolved, course.code],
  )
  const openConceptTutor = (startIndex: number) => {
    sfx.pop()
    const lessons = unit.concepts.map((c) => buildConceptLesson(course.code, course.shortName, course.accent, c))
    setTutorState({ lessons, index: startIndex })
  }
  const openTsoTutor = (tsoId: string) => {
    sfx.pop()
    const lessons = unit.tsos.map((t) => buildTsoLesson(course.code, course.shortName, course.accent, t))
    const idx = Math.max(0, unit.tsos.findIndex((t) => t.id === tsoId))
    setTutorState({ lessons, index: idx })
  }
  const unitRemaining = Math.max(0, unit.tsos.length - unitSolvedCount)
  const unitEverCleared = isUnitEverCleared(course.code, unit.number)
  const nextReward = getNextReward(clearedUnits.length)

  const filteredTSOs = useMemo(() => {
    if (tsoFilter === 'ALL') return unit.tsos
    if (tsoFilter === 'UNSOLVED') return unit.tsos.filter((t) => !isTSOSolved(course.code, t.id))
    if (tsoFilter === 'SOLVED') return unit.tsos.filter((t) => isTSOSolved(course.code, t.id))
    return unit.tsos.filter((t) => t.kind === tsoFilter)
  }, [unit.tsos, tsoFilter, isTSOSolved, course.code])

  const switchUnit = (n: number) => {
    sfx.pop()
    setUnitNum(n)
    setTsoFilter('ALL')
    onNavigate(`#/course/${course.code}/u${n}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleToggleTSO = (tsoId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const nowSolved = toggleTSO(course.code, tsoId)
    if (nowSolved) {
      sfx.stamp()
      const rect = e.currentTarget.getBoundingClientRect()
      spawnComicPop(rect.left + rect.width / 2, rect.top, { stamp: true, bg: course.accent })
      confetti({
        particleCount: 18,
        spread: 50,
        startVelocity: 22,
        scalar: 0.75,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: [course.accent, '#FFD426', '#B8F229', '#FF4D9D'],
      })
    } else {
      sfx.click()
    }
  }

  const expandAllTSOs = (open: boolean) => {
    sfx.click()
    const next: Record<string, boolean> = { ...openTSOs }
    for (const t of unit.tsos) next[t.id] = open
    setOpenTSOs(next)
  }

  return (
    <div className="space-y-6 pb-16">
      {/* COURSE POSTER HEADER */}
      <section className="zine-card overflow-hidden">
        <div
          className="ink-on-bright halftone-dark relative border-b-[2.5px] border-[var(--border-ink)] p-6 sm:p-8"
          style={{ backgroundColor: course.accent }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <button
                type="button"
                onClick={() => { sfx.click(); onNavigate('#/') }}
                className="inline-flex items-center gap-1 font-mono-zine text-xs font-bold underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All Subjects
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <span className="zine-pill bg-[#fffdf7] text-[#141414] px-2.5 py-0.5 text-xs">
                  {course.code}
                </span>
                <span className="zine-pill bg-[#141414] text-[#FAF3E0] px-2.5 py-0.5 text-xs">
                  L-T-P-C: {course.ltpc}
                </span>
                <span className="zine-pill bg-[#fffdf7] text-[#141414] px-2.5 py-0.5 text-xs">
                  {course.totalHours} Hours · {course.units.length} Units · {totalCourseTSOs} TSOs
                </span>
              </div>
              <h1 className="font-poster text-xl leading-snug sm:text-3xl">{course.title}</h1>
              <p className="text-sm font-medium sm:text-base">{course.intro}</p>
            </div>
            <SubjectEmblem doodle={course.doodle} className="h-16 w-16 sm:h-20 sm:w-20 shrink-0" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--bg-subtle)] px-6 py-3.5">
          <div className="flex flex-1 min-w-[220px] items-center gap-3">
            <span className="font-mono-zine text-xs font-bold whitespace-nowrap">
              {solvedCourseTSOs}/{totalCourseTSOs} TSOs ({coursePct}%)
            </span>
            <div className="h-3.5 flex-1 overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
              <div className="pixel-xp h-full transition-all duration-300" style={{ width: `${coursePct}%`, backgroundColor: course.accent }} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => { sfx.click(); setShowMeta((m) => !m) }}
            className="zine-btn bg-[var(--bg-paper)] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
          >
            <GraduationCap className="h-4 w-4" />
            Course Outcomes ({course.cos.length}) &amp; Books ({course.references.length})
            {showMeta ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        <AnimatePresence>
          {showMeta && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t-2 border-[var(--border-ink)] bg-[var(--bg-paper)]"
            >
              <div className="grid gap-6 p-6 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4" /> Course Outcomes (COs)
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {course.cos.map((co) => (
                      <li key={co.id} className="flex gap-2">
                        <span className="zine-pill shrink-0 bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] h-fit">
                          {co.id}
                        </span>
                        <span className="text-[var(--ink-muted)]">{co.statement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                    <BookMarked className="h-4 w-4" /> Reference Books
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {course.references.map((r, i) => (
                      <li key={i} className="text-[var(--ink-muted)]">
                        <strong className="text-[var(--ink)]">{r.title}</strong> — {r.authors}
                        {r.publisher ? ` (${r.publisher})` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {course.syllabusQuirk && (
        <div className="tape-strip zine-card-sm bg-[var(--sticky-bg)] text-[var(--sticky-ink)] px-5 py-3.5 text-sm">
          <strong className="font-mono-zine text-xs uppercase">PDF Quirk Note: </strong>
          <RichText text={course.syllabusQuirk} />
        </div>
      )}

      {/* UNIT SELECTOR RAIL */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {course.units.map((u) => {
          const active = u.number === unit.number
          const done = u.tsos.filter((t) => isTSOSolved(course.code, t.id)).length
          return (
            <button
              key={u.number}
              type="button"
              onClick={() => switchUnit(u.number)}
              className={`zine-card-sm p-3 text-left transition-all ${
                active
                  ? 'ink-on-bright -translate-y-0.5 shadow-[5px_5px_0_var(--shadow-ink)]'
                  : 'bg-[var(--bg-paper)] hover:bg-[var(--bg-subtle)]'
              }`}
              style={active ? { backgroundColor: course.accent } : undefined}
            >
              <div className="flex items-center justify-between font-mono-zine text-[10px] font-bold">
                <span>UNIT {u.number} · {u.hours}h</span>
                <span className={done === u.tsos.length && u.tsos.length > 0 && !active ? 'text-[var(--stamp-green)]' : ''}>
                  {done === u.tsos.length && u.tsos.length > 0 ? '★ CLEAR' : `${done}/${u.tsos.length}`}
                </span>
              </div>
              <div className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug">
                {u.title}
              </div>
            </button>
          )
        })}
      </div>

      {/* ACTIVE UNIT BANNER & TABS */}
      <div className="zine-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[var(--border-ink)]/20 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-zine text-xs font-bold text-[var(--ink-soft)]">
              <span>{unit.code}</span>
              <span>·</span>
              <span>{unit.mappedCO}</span>
              <span>·</span>
              <span>{unit.hours} Lecture Hours</span>
            </div>
            <h2 className="mt-1 font-poster text-lg sm:text-xl leading-snug">{unit.title}</h2>
            <p className="font-scribble text-xl text-[var(--ink-muted)] mt-0.5">{unit.vibe}</p>
          </div>
          <button
            type="button"
            onClick={() => { sfx.pop(); onNavigate('#/rewards') }}
            className={`zine-card-sm px-3.5 py-2 text-left text-xs max-w-xs shrink-0 transition-transform hover:-translate-y-0.5 ${
              unitRemaining === 0 ? 'ink-on-bright bg-[#4DFF88]' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <div className="font-mono-zine text-[10px] font-bold flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5 shrink-0" />
              {unitRemaining === 0
                ? `★ UNIT ${unit.number} CLEARED! (+${UNIT_CLEAR_XP} XP)`
                : unitEverCleared
                  ? `REVISING · ${unitSolvedCount}/${unit.tsos.length} TSOs`
                  : `${unitSolvedCount}/${unit.tsos.length} TSOs · ${unitRemaining} TO CLEAR`}
            </div>
            <div className="mt-0.5 text-[11px] opacity-90">
              {unitRemaining === 0
                ? `${clearedUnits.length}/${TOTAL_UNITS} units done — View loot →`
                : nextReward
                  ? `Reward: +${UNIT_CLEAR_XP} XP · ${nextReward.unitsRequired - clearedUnits.length}u → ${nextReward.shortTitle}`
                  : `Reward: +${UNIT_CLEAR_XP} XP · ${clearedUnits.length}/${TOTAL_UNITS} cleared`}
            </div>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { sfx.click(); setTab('concepts') }}
            className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
              tab === 'concepts' ? 'bg-[#141414] text-[#FAF3E0]' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <BookOpen className="h-4 w-4" /> Concepts ({unit.concepts.length})
          </button>
          <button
            type="button"
            onClick={() => { sfx.click(); setTab('tsos') }}
            className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
              tab === 'tsos' ? 'bg-[#141414] text-[#FAF3E0]' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" /> Solved TSOs ({unit.tsos.length})
          </button>
          {unit.playground && (
            <button
              type="button"
              onClick={() => { sfx.pop(); setTab('playground') }}
              className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
                tab === 'playground' ? 'bg-[#38BDF8] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <Wrench className="h-4 w-4" /> Interactive Lab
            </button>
          )}
          <button
            type="button"
            onClick={() => { sfx.click(); setTab('drill') }}
            className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
              tab === 'drill' ? 'bg-[#FF4D9D] ink-on-bright' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <Layers className="h-4 w-4" /> Flashcards &amp; Quiz ({unit.flashcards.length}/{unit.quiz.length})
          </button>
        </div>

        {/* TAB 1: CONCEPTS */}
        {tab === 'concepts' && (
          <div className="space-y-6">
            {unit.concepts.length > 0 && (
              <div className="zine-card-sm flex flex-wrap items-center justify-between gap-3 bg-[#15372c] text-[#f8f5e6] px-4 py-3 border-[#18122b]">
                <div className="flex items-center gap-3 min-w-0">
                  <ChaiMonSvg mood="hyped" shades={false} hat="none" pointing className="h-12 w-14 shrink-0 text-[#ffe14d]" />
                  <div className="min-w-0">
                    <div className="font-poster text-[10px] sm:text-xs text-[#ffe14d]">
                      CHAI-MON VISUAL CLASSROOM
                    </div>
                    <p className="text-xs sm:text-sm text-[#f8f5e6]/90">
                      Let Chai-mon read aloud &amp; visually explain all {unit.concepts.length} topics in Unit {unit.number} on the chalkboard!
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openConceptTutor(0)}
                  className="zine-btn bg-[#FFE14D] ink-on-bright inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-zine font-bold shrink-0"
                >
                  <Play className="h-3.5 w-3.5" /> Start Unit Lesson
                </button>
              </div>
            )}
            {unit.concepts.map((c, cIdx) => {
              const mastered = isConceptMastered(course.code, c.code)
              return (
                <article
                  key={c.code}
                  className="zine-card-sm relative overflow-hidden bg-[var(--bg-paper)] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="zine-pill ink-on-bright px-2 py-0.5 text-[11px]" style={{ backgroundColor: course.accent }}>
                          {c.code}
                        </span>
                        <span className="zine-pill bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px]">
                          {c.tag}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-extrabold">
                        <RichText text={c.title} />
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openConceptTutor(cIdx)}
                        className="zine-btn bg-[#FFE14D] ink-on-bright inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                        title="Let Chai-mon read aloud & visually explain this topic"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Chai Explain
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const on = toggleConcept(course.code, c.code)
                          if (on) sfx.stamp()
                          else sfx.click()
                        }}
                        className={`zine-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
                          mastered ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" /> {mastered ? 'Got It!' : 'Mark Read'}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                    <RichText text={c.summary} />
                  </p>

                  <ul className="space-y-2 text-sm leading-relaxed">
                    {c.points.map((pt, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 border border-[var(--border-ink)]"
                          style={{ backgroundColor: course.accent }}
                        />
                        <span><RichText text={pt} /></span>
                      </li>
                    ))}
                  </ul>

                  {c.formulas && c.formulas.length > 0 && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {c.formulas.map((f, i) => (
                        <FormulaCard key={i} item={f} accent={course.accent} />
                      ))}
                    </div>
                  )}

                  {c.table && <DataTable table={c.table} accent={course.accent} />}
                  {c.diagram && <ConceptDiagram id={c.diagram} accent={course.accent} />}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="border-2 border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] p-3.5 text-xs sm:text-sm">
                      <div className="font-mono-zine text-[10px] font-bold uppercase flex items-center gap-1 mb-1">
                        <Coffee className="h-3.5 w-3.5" /> Chai-Break Analogy
                      </div>
                      <RichText text={c.analogy} />
                    </div>
                    {c.trap && (
                      <div className="border-2 border-[var(--trap-border)] bg-[var(--trap-bg)] text-[var(--trap-ink)] p-3.5 text-xs sm:text-sm">
                        <div className="font-mono-zine text-[10px] font-bold uppercase flex items-center gap-1 mb-1">
                          <AlertTriangle className="h-3.5 w-3.5" /> Exam Trap Alert
                        </div>
                        <RichText text={c.trap} />
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* TAB 2: SOLVED TSOs */}
        {tab === 'tsos' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'UNSOLVED', 'SOLVED', 'NUMERICAL', 'DERIVATION', 'THEORY', 'COMPARISON', 'APPLICATION'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => { sfx.tick(); setTsoFilter(k) }}
                    className={`zine-pill px-2.5 py-1 text-[10px] ${
                      tsoFilter === k ? 'bg-[#141414] text-[#FAF3E0]' : 'bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {k === 'SOLVED'
                      ? `SOLVED (${unitSolvedCount})`
                      : k === 'UNSOLVED'
                        ? `UNSOLVED (${unitRemaining})`
                        : k}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => expandAllTSOs(true)} className="zine-pill bg-[var(--bg-paper)] px-2.5 py-1 text-[10px]">
                  Expand All
                </button>
                <button type="button" onClick={() => expandAllTSOs(false)} className="zine-pill bg-[var(--bg-paper)] px-2.5 py-1 text-[10px]">
                  Collapse All
                </button>
              </div>
            </div>

            {filteredTSOs.length === 0 ? (
              <div className="zine-card-sm bg-[var(--bg-subtle)] p-8 text-center text-sm">
                No TSOs match this filter! (Either you crushed every single one or this unit has none of that kind.)
              </div>
            ) : (
              filteredTSOs.map((tso, idx) => {
                const isOpen = openTSOs[tso.id] ?? idx === 0
                const solved = isTSOSolved(course.code, tso.id)
                return (
                  <article
                    key={tso.id}
                    id={`tso-${tso.id.replace(/\s+/g, '-')}`}
                    className={`zine-card-sm overflow-hidden transition-colors ${
                      solved ? 'border-[var(--stamp-green)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        sfx.flip()
                        setOpenTSOs((p) => ({ ...p, [tso.id]: !isOpen }))
                      }}
                      className="flex w-full items-start justify-between gap-3 bg-[var(--bg-subtle)] p-4 text-left hover:brightness-95"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="zine-pill ink-on-bright px-2 py-0.5 text-[11px]" style={{ backgroundColor: course.accent }}>
                            {tso.id}
                          </span>
                          <span className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-[10px]">
                            {tso.kind}
                          </span>
                          {solved && (
                            <span className="font-mono-zine text-[10px] font-bold text-[var(--stamp-green)]">
                              ✓ STAMPED SOLVED
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-base font-extrabold leading-snug">
                          <RichText text={tso.statement} />
                        </h3>
                      </div>
                      {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 mt-1" /> : <ChevronDown className="h-5 w-5 shrink-0 mt-1" />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-t-2 border-[var(--border-ink)]/20 bg-[var(--bg-paper)]"
                        >
                          <div className="space-y-4 p-4 sm:p-5">
                            {tso.problemPrompt && (
                              <div className="border-2 border-dashed border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3.5 text-sm">
                                <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-1">
                                  Worked Exam Problem
                                </div>
                                <RichText text={tso.problemPrompt} />
                              </div>
                            )}

                            <p className="text-sm italic text-[var(--ink-muted)] flex items-start gap-2">
                              <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-[#FF6B2B]" />
                              <span><RichText text={tso.conceptHook} /></span>
                            </p>

                            <ol className="space-y-3">
                              {tso.steps.map((st, sIdx) => (
                                <li key={sIdx} className="flex gap-3 text-sm leading-relaxed">
                                  <span className="zine-pill ink-on-bright flex h-6 w-6 shrink-0 items-center justify-center text-xs" style={{ backgroundColor: course.accent }}>
                                    {sIdx + 1}
                                  </span>
                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="font-display font-extrabold">{st.label}</div>
                                    <div className="text-[var(--ink-muted)] whitespace-pre-line">
                                      <RichText text={st.detail} />
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ol>

                            {tso.table && <DataTable table={tso.table} accent={course.accent} />}

                            <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] p-4">
                              <div className="font-mono-zine text-[10px] font-bold uppercase tracking-wider">
                                Final Answer / Exam Takeaway
                              </div>
                              <div className="mt-1 font-display text-sm sm:text-base font-bold">
                                <RichText text={tso.finalAnswer} />
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2 text-xs">
                              <div className="border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3">
                                <span className="font-mono-zine font-bold uppercase">2:59 AM TL;DR: </span>
                                <RichText text={tso.tldr} />
                              </div>
                              {tso.examTip && (
                                <div className="border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3">
                                  <span className="font-mono-zine font-bold uppercase">Examiner Tip: </span>
                                  <RichText text={tso.examTip} />
                                </div>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => openTsoTutor(tso.id)}
                                className="zine-btn bg-[#FFE14D] ink-on-bright inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold"
                                title="Let Chai-mon read & walk through this solution step-by-step"
                              >
                                <Volume2 className="h-4 w-4" /> Chai Walk Through
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleToggleTSO(tso.id, e)}
                                className={`zine-btn inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm ${
                                  solved ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                                }`}
                              >
                                <Sparkles className="h-4 w-4" />
                                {solved ? 'SOLVED! (Click to Unstamp)' : 'Stamp TSO as Solved'}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                )
              })
            )}
          </div>
        )}

        {/* TAB 3: PLAYGROUND */}
        {tab === 'playground' && unit.playground && (
          <PlaygroundEmbed id={unit.playground} />
        )}

        {/* TAB 4: DRILL */}
        {tab === 'drill' && (
          <DrillDeck
            courseCode={course.code}
            unitNumber={unit.number}
            accent={course.accent}
            flashcards={unit.flashcards}
            quiz={unit.quiz}
          />
        )}
      </div>

      {/* PREV / NEXT UNIT NAV */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={unit.number <= 1}
          onClick={() => switchUnit(unit.number - 1)}
          className="zine-btn bg-[var(--bg-paper)] px-4 py-2 text-xs sm:text-sm"
        >
          ← Previous Unit
        </button>
        <button
          type="button"
          disabled={unit.number >= course.units.length}
          onClick={() => switchUnit(unit.number + 1)}
          className="zine-btn bg-[var(--bg-paper)] px-4 py-2 text-xs sm:text-sm"
        >
          Next Unit →
        </button>
      </div>

      {tutorState && (
        <Suspense fallback={null}>
          <ChaiTutorModal
            lessons={tutorState.lessons}
            initialLessonIndex={tutorState.index}
            onClose={() => setTutorState(null)}
          />
        </Suspense>
      )}
    </div>
  )
}
