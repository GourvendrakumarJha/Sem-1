import { Suspense, lazy, useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Sparkles,
  Terminal,
  Volume2,
  Wrench,
} from 'lucide-react'
import type { LabCourse } from '../data/types'
import { SubjectEmblem } from '../components/Doodles'
import { FormulaCard, RichText } from '../components/RichText'
import { CodeBlock } from '../components/CodeBlock'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'
import { spawnComicPop } from '../lib/fun'
import { buildLabLesson, type ChaiLesson } from '../lib/chaiLesson'

const ChaiTutorModal = lazy(() => import('../components/ChaiTutorModal'))

export function LabView({
  lab,
  initialExpId,
  onNavigate,
}: {
  lab: LabCourse
  initialExpId?: string
  onNavigate: (hash: string) => void
}) {
  const { isLabSigned, toggleLab, signedLabs } = useStore()
  const [activeId, setActiveId] = useState(
    initialExpId && lab.experiments.some((e) => e.id === initialExpId)
      ? initialExpId
      : lab.experiments[0].id,
  )
  const [revealedViva, setRevealedViva] = useState<Record<string, boolean>>({})
  const [tutorState, setTutorState] = useState<{ lessons: ChaiLesson[]; index: number } | null>(null)

  useEffect(() => {
    if (initialExpId && lab.experiments.some((e) => e.id === initialExpId)) {
      setActiveId(initialExpId)
    } else if (!lab.experiments.some((e) => e.id === activeId)) {
      setActiveId(lab.experiments[0].id)
    }
  }, [initialExpId, lab.code, lab.experiments, activeId])

  const expIdx = Math.max(0, lab.experiments.findIndex((e) => e.id === activeId))
  const exp = lab.experiments[expIdx]
  const signed = isLabSigned(lab.code, exp.id)
  const doneCount = signedLabs.filter((k) => k.startsWith(`${lab.code}:`)).length
  const pct = Math.round((doneCount / lab.experiments.length) * 100)

  const selectExp = (id: string) => {
    sfx.pop()
    setActiveId(id)
    onNavigate(`#/lab/${lab.code}/${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSign = (e: React.MouseEvent<HTMLButtonElement>) => {
    const on = toggleLab(lab.code, exp.id)
    if (on) {
      sfx.stamp()
      const rect = e.currentTarget.getBoundingClientRect()
      spawnComicPop(rect.left + rect.width / 2, rect.top, { word: 'SIGNED!', bg: lab.accent })
      confetti({
        particleCount: 16,
        spread: 48,
        startVelocity: 20,
        scalar: 0.75,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: [lab.accent, '#FFD426', '#B8F229'],
      })
    } else {
      sfx.click()
    }
  }

  return (
    <div className="space-y-6 pb-16">
      {/* LAB HEADER */}
      <section className="zine-card overflow-hidden">
        <div
          className="ink-on-bright halftone-dark border-b-[2.5px] border-[var(--border-ink)] p-6 sm:p-8"
          style={{ backgroundColor: lab.accent }}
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
                <span className="zine-pill bg-[#fffdf7] text-[#141414] px-2.5 py-0.5 text-xs">{lab.code}</span>
                <span className="zine-pill bg-[#141414] text-[#FAF3E0] px-2.5 py-0.5 text-xs">{lab.ltpc}</span>
                <span className="zine-pill bg-[#fffdf7] text-[#141414] px-2.5 py-0.5 text-xs">
                  {lab.experiments.length} Experiments
                </span>
              </div>
              <h1 className="font-poster text-xl sm:text-3xl leading-snug">{lab.title}</h1>
              <p className="text-sm sm:text-base font-medium">{lab.intro}</p>
            </div>
            <SubjectEmblem doodle={lab.doodle} className="h-16 w-16 sm:h-20 sm:w-20 shrink-0" />
          </div>
        </div>
        <div className="flex items-center gap-3 bg-[var(--bg-subtle)] px-6 py-3">
          <span className="font-mono-zine text-xs font-bold whitespace-nowrap">
            {doneCount}/{lab.experiments.length} Signed ({pct}%)
          </span>
          <div className="h-3.5 flex-1 overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
            <div className="pixel-xp h-full transition-all" style={{ width: `${pct}%`, backgroundColor: lab.accent }} />
          </div>
        </div>
      </section>

      {lab.syllabusQuirk && (
        <div className="tape-strip zine-card-sm bg-[var(--sticky-bg)] text-[var(--sticky-ink)] px-5 py-3.5 text-sm">
          <strong className="font-mono-zine text-xs uppercase">PDF Quirk Note: </strong>
          <RichText text={lab.syllabusQuirk} />
        </div>
      )}

      {lab.cos && lab.cos.length > 0 && (
        <div className="zine-card-sm bg-[var(--bg-paper)] p-4">
          <div className="font-mono-zine text-[11px] font-bold uppercase text-[var(--ink-soft)] mb-2">
            Lab Course Outcomes
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {lab.cos.map((co) => (
              <div key={co.id} className="flex gap-1.5">
                <strong className="font-mono-zine">{co.id}:</strong>
                <span className="text-[var(--ink-muted)]">{co.statement}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* EXPERIMENT LIST SIDEBAR */}
        <aside className="lg:col-span-4 space-y-2">
          <div className="font-mono-zine text-xs font-bold uppercase text-[var(--ink-soft)] px-1">
            Practical Index
          </div>
          <div className="flex flex-col gap-1.5 max-h-[70vh] overflow-y-auto pr-1">
            {lab.experiments.map((item) => {
              const active = item.id === exp.id
              const done = isLabSigned(lab.code, item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectExp(item.id)}
                  className={`flex items-start justify-between gap-2 border-2 border-[var(--border-ink)] px-3 py-2 text-left text-xs transition-colors ${
                    active ? 'ink-on-bright font-bold shadow-[3px_3px_0_var(--shadow-ink)]' : 'bg-[var(--bg-paper)] hover:bg-[var(--bg-subtle)]'
                  }`}
                  style={active ? { backgroundColor: lab.accent } : undefined}
                >
                  <div>
                    <span className="font-mono-zine font-bold">{item.id}</span>
                    {item.isVirtual && <span className="ml-1.5 rounded bg-black/15 px-1 text-[9px]">VIRTUAL</span>}
                    <div className="mt-0.5 leading-snug">{item.title}</div>
                  </div>
                  {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--stamp-green)] mt-0.5" />}
                </button>
              )
            })}
          </div>
        </aside>

        {/* ACTIVE EXPERIMENT SHEET */}
        <article className="zine-card relative p-5 sm:p-7 space-y-5 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[var(--border-ink)]/20 pb-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="zine-pill ink-on-bright px-2.5 py-0.5 text-xs" style={{ backgroundColor: lab.accent }}>
                  {exp.id}
                </span>
                <span className="zine-pill bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px]">
                  {exp.mappedCO}
                </span>
                {exp.isVirtual && (
                  <span className="zine-pill bg-[#38BDF8] ink-on-bright px-2 py-0.5 text-[10px]">
                    VIRTUAL LAB
                  </span>
                )}
              </div>
              <h2 className="font-poster text-base sm:text-xl leading-snug">{exp.title}</h2>
              <p className="font-scribble text-xl text-[var(--ink-muted)]">{exp.quip}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sfx.pop()
                  const lessons = lab.experiments.map((item) =>
                    buildLabLesson(lab.code, lab.shortName, lab.accent, item),
                  )
                  setTutorState({ lessons, index: Math.max(0, expIdx) })
                }}
                className="zine-btn bg-[#FFE14D] ink-on-bright inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                title="Let Chai-mon read aloud & explain this experiment"
              >
                <Volume2 className="h-3.5 w-3.5" /> Chai Explain Lab
              </button>
              {signed && (
                <span className="rubber-stamp text-sm text-[var(--stamp-green)]">SIGNED!</span>
              )}
            </div>
          </div>

          <div className="border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 text-sm">
            <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-1">Aim</div>
            <RichText text={exp.aim} />
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <FlaskConical className="h-4 w-4" /> Lab Session Outcomes (LSOs)
            </h3>
            <ul className="space-y-1 text-sm text-[var(--ink-muted)]">
              {exp.lsos.map((lso, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-mono-zine font-bold text-[var(--ink)]">•</span>
                  <RichText text={lso} />
                </li>
              ))}
            </ul>
          </div>

          {exp.apparatus && (
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5 mb-2">
                <Wrench className="h-4 w-4" /> Apparatus Required
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {exp.apparatus.map((a, i) => (
                  <span key={i} className="zine-pill bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-sans font-medium">
                    <RichText text={a} />
                  </span>
                ))}
              </div>
            </div>
          )}

          {exp.principle && (
            <div className="text-sm leading-relaxed text-[var(--ink-muted)]">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[var(--ink)] mb-1">
                Principle / Notes
              </h3>
              <RichText text={exp.principle} />
            </div>
          )}

          {exp.formula && exp.formula.length > 0 && (
            <div className="grid gap-3">
              {exp.formula.map((f, i) => (
                <FormulaCard key={i} item={f} accent={lab.accent} />
              ))}
            </div>
          )}

          {exp.procedure && (
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wide mb-2">
                Step-by-Step Procedure
              </h3>
              <ol className="space-y-2 text-sm leading-relaxed">
                {exp.procedure.map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="zine-pill ink-on-bright flex h-5 w-5 shrink-0 items-center justify-center text-[10px] mt-0.5" style={{ backgroundColor: lab.accent }}>
                      {i + 1}
                    </span>
                    <span className="text-[var(--ink-muted)]"><RichText text={step} /></span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* PPS C/C++ CODE SNIPPETS */}
          {typeof exp.code === 'string' && (
            <CodeBlock code={exp.code} language={exp.language ?? 'C'} title={exp.id} />
          )}
          {Array.isArray(exp.code) && (
            <div className="space-y-4">
              {exp.code.map((snip, i) => (
                <div key={i} className="space-y-2">
                  <CodeBlock
                    code={snip.code}
                    language={snip.language === 'cpp' ? 'C++' : 'C'}
                    title={snip.title}
                  />
                  {snip.output && (
                    <div className="border-2 border-[var(--border-ink)] bg-[#110d21] text-[#4DFF88] p-3.5 font-code text-xs overflow-x-auto">
                      <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase text-[#FAF3E0]/70">
                        <Terminal className="h-3.5 w-3.5" /> Sample Output
                      </div>
                      <pre className="m-0 whitespace-pre">{snip.output}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {exp.sampleResult && (
            <div className="border-2 border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] p-3.5 text-sm">
              <strong className="font-mono-zine text-xs uppercase">Expected Result: </strong>
              <RichText text={exp.sampleResult} />
            </div>
          )}

          {exp.precautions && (
            <div className="border-2 border-[var(--trap-border)] bg-[var(--trap-bg)] text-[var(--trap-ink)] p-3.5 text-xs sm:text-sm">
              <div className="font-mono-zine text-[10px] font-bold uppercase flex items-center gap-1 mb-1.5">
                <AlertTriangle className="h-3.5 w-3.5" /> Precautions
              </div>
              <ul className="space-y-1">
                {exp.precautions.map((p, i) => (
                  <li key={i}>• <RichText text={p} /></li>
                ))}
              </ul>
            </div>
          )}

          {/* VIVA SHIELD */}
          <div className="space-y-2">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-[#FF4D9D]" /> Viva Shield (Click to Reveal)
            </h3>
            {exp.viva.map((v, i) => {
              const key = `${exp.id}-${i}`
              const shown = !!revealedViva[key]
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    sfx.flip()
                    setRevealedViva((r) => ({ ...r, [key]: !shown }))
                  }}
                  className="block w-full border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3 text-left text-sm hover:brightness-95"
                >
                  <div className="font-display font-bold">
                    Q: <RichText text={v.q} />
                  </div>
                  {shown ? (
                    <div className="mt-1.5 border-t border-dashed border-[var(--border-ink)]/30 pt-1.5 text-[var(--ink-muted)]">
                      <strong className="text-[var(--stamp-green)]">A: </strong>
                      <RichText text={v.a} />
                    </div>
                  ) : (
                    <div className="mt-1 font-mono-zine text-[10px] text-[var(--ink-soft)]">
                      Tap to peek at the answer →
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border-ink)]/20 pt-4">
            <div className="flex gap-2">
              <button
                type="button"
                disabled={expIdx <= 0}
                onClick={() => selectExp(lab.experiments[expIdx - 1].id)}
                className="zine-btn bg-[var(--bg-paper)] px-3 py-1.5 text-xs"
              >
                ← Prev
              </button>
              <button
                type="button"
                disabled={expIdx >= lab.experiments.length - 1}
                onClick={() => selectExp(lab.experiments[expIdx + 1].id)}
                className="zine-btn bg-[var(--bg-paper)] px-3 py-1.5 text-xs"
              >
                Next →
              </button>
            </div>
            <button
              type="button"
              onClick={handleSign}
              className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
                signed ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {signed ? 'LAB FILE SIGNED!' : 'Stamp Lab Signed'}
            </button>
          </div>
        </article>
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
