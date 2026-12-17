import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Ban,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  Dice5,
  FileSpreadsheet,
  FlaskConical,
  Gamepad2,
  Lock,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react'
import {
  CHAI_FORTUNES,
  COURSE_SUMMARIES,
  EXCLUDED_COURSES,
  GROUP_A_BRANCHES,
  STICKER_CATALOG,
  THEORY_COURSES,
  TICKER_ITEMS,
  TOTAL_LABS,
  TOTAL_TSOS,
  TOTAL_UNITS,
  UNIT_REWARDS,
  getAllTSOEntries,
  getNextReward,
} from '../data'
import { HeroDeskScene, SubjectEmblem } from '../components/Doodles'
import { RichText } from '../components/RichText'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'
import { spawnComicPop } from '../lib/fun'

export function HomeView({ onNavigate }: { onNavigate: (hash: string) => void }) {
  const {
    solvedTSOs,
    signedLabs,
    clearedUnits,
    isUnitCompleted,
    isUnitEverCleared,
    rank,
    nextRank,
    bumpChai,
    chaiClicks,
    pushToast,
    stickers,
    vivaBest,
    binaryBest,
  } = useStore()
  const [showBranches, setShowBranches] = useState(false)
  const [spinning, setSpinning] = useState(false)
  const [roulettePreview, setRoulettePreview] = useState<string | null>(null)

  const theoryCards = COURSE_SUMMARIES.filter((c) => c.kind === 'theory')
  const labCards = COURSE_SUMMARIES.filter((c) => c.kind === 'lab')
  const solvedCount = solvedTSOs.length
  const signedCount = signedLabs.length
  const clearedCount = clearedUnits.length
  const nextReward = getNextReward(clearedCount)
  const overallPct = Math.round(((solvedCount + signedCount) / (TOTAL_TSOS + TOTAL_LABS)) * 100)

  const recentSolved = useMemo(() => {
    if (solvedTSOs.length === 0) return []
    const byKey = new Map(getAllTSOEntries().map((e) => [e.key, e]))
    return [...solvedTSOs]
      .reverse()
      .slice(0, 5)
      .map((k) => byKey.get(k))
      .filter((e): e is NonNullable<typeof e> => Boolean(e))
  }, [solvedTSOs])

  const countForCourse = (code: string, kind: 'theory' | 'lab') => {
    const prefix = `${code}:`
    return (kind === 'theory' ? solvedTSOs : signedLabs).filter((k) => k.startsWith(prefix)).length
  }

  const handleChaiFortune = (e: React.MouseEvent<HTMLButtonElement>) => {
    const n = bumpChai()
    sfx.chai()
    const rect = e.currentTarget.getBoundingClientRect()
    spawnComicPop(rect.left + rect.width / 2, rect.top, { word: 'CHAI +1!', bg: '#FFD426' })
    const line = CHAI_FORTUNES[(n - 1) % CHAI_FORTUNES.length]
    pushToast(`CHAI CUP #${n}`, line, '#FFD426')
  }

  const handlePanicRoulette = () => {
    if (spinning) return
    const all: { label: string; hash: string }[] = []
    for (const c of THEORY_COURSES) {
      for (const u of c.units) {
        for (const t of u.tsos) {
          all.push({
            label: `${c.shortName} · ${t.id}`,
            hash: `#/course/${c.code}/u${u.number}/tso/${encodeURIComponent(t.id)}`,
          })
        }
      }
    }
    setSpinning(true)
    let step = 0
    const totalSteps = 14
    const pickFinal = all[Math.floor(Math.random() * all.length)]
    const tick = () => {
      if (step < totalSteps) {
        const sample = all[Math.floor(Math.random() * all.length)]
        setRoulettePreview(sample.label)
        sfx.rouletteTick(step)
        step++
        window.setTimeout(tick, 45 + step * 11)
      } else {
        setRoulettePreview(pickFinal.label)
        sfx.fanfare()
        window.setTimeout(() => {
          setSpinning(false)
          onNavigate(pickFinal.hash)
        }, 420)
      }
    }
    tick()
  }

  return (
    <div className="space-y-12 pb-16">
      {/* HERO POSTER */}
      <section className="relative overflow-x-clip zine-card p-6 sm:p-10">
        <div className="halftone-overlay pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-50" />
        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="zine-pill ink-on-bright bg-[#FFD426] px-3 py-1 text-xs">
                ISSUE #01 · GROUP-A (2026–2030)
              </span>
              <span className="zine-pill ink-on-bright bg-[#B8F229] px-3 py-1 text-xs">
                17 ACTIVE CREDITS
              </span>
              <span className="zine-pill bg-[var(--bg-subtle)] px-3 py-1 text-xs">
                NO 100105 / 100110
              </span>
            </div>

            <h1 className="font-poster text-2xl sm:text-4xl leading-[1.38] tracking-tight title-3d">
              SEM-1{' '}
              <span
                className="inline-block bg-[#FF4D9D] px-3 py-1 text-[#18122b] border-[3px] border-[var(--border-ink)]"
                style={{
                  textShadow: 'none',
                  boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.5), 3px 3px 0 #9e1b57, 6px 6px 0 var(--shadow-ink)',
                }}
              >
                8-BIT
              </span>
              <br />
              <span className="inline-block mt-2">
                SURVIVAL <span className="wavy-underline">QUEST</span>
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              Every single concept, all <strong className="text-[var(--ink)]">{TOTAL_TSOS} solved TSOs</strong>, all{' '}
              <strong className="text-[var(--ink)]">{TOTAL_LABS} lab experiments</strong> (including 17 compiler-checked
              C/C++ programs), interactive playgrounds, flashcards &amp; zero-mercy viva shields — packed into one 3D 8-bit
              retro study quest.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePanicRoulette}
                disabled={spinning}
                className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#FFD426] px-5 py-3 text-sm sm:text-base"
              >
                <Dice5 className={`h-5 w-5 ${spinning ? 'animate-spin' : ''}`} />
                {spinning && roulettePreview ? `Rolling… ${roulettePreview}` : 'Panic Roulette (Random TSO)'}
              </button>
              <button
                type="button"
                onClick={() => { sfx.pop(); onNavigate('#/arcade') }}
                className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#FF4D9D] px-4 py-3 text-sm sm:text-base"
              >
                <Gamepad2 className="h-4 w-4" /> Backbench Arcade
              </button>
              <button
                type="button"
                onClick={() => { sfx.pop(); onNavigate('#/playgrounds') }}
                className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#38BDF8] px-4 py-3 text-sm sm:text-base"
              >
                <Wrench className="h-4 w-4" /> 6 Labs
              </button>
              <button
                type="button"
                onClick={() => { sfx.pop(); onNavigate('#/cheatsheet') }}
                className="zine-btn bg-[var(--bg-subtle)] inline-flex items-center gap-2 px-4 py-3 text-sm sm:text-base"
              >
                <FileSpreadsheet className="h-4 w-4" /> Cheat Sheet
              </button>
            </div>

            {/* Live Rank & Survival Meter */}
            <div className="zine-card-sm bg-[var(--bg-subtle)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="zine-pill ink-on-bright bg-[#FF6B2B] px-2 py-0.5 text-[11px]">
                    {rank.badge}
                  </span>
                  <span className="font-display text-base font-extrabold">{rank.title}</span>
                  <span className="font-scribble text-lg text-[var(--ink-soft)] hidden sm:inline">
                    — {rank.quip}
                  </span>
                </div>
                <span className="font-mono-zine text-xs font-bold">
                  {solvedCount}/{TOTAL_TSOS} TSOs · {signedCount}/{TOTAL_LABS} Labs ({overallPct}%)
                </span>
              </div>
              <div className="mt-2.5 h-4 w-full overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)] shadow-[inset_2px_2px_0_rgba(0,0,0,0.2)]">
                <motion.div
                  className="pixel-xp h-full bg-[#4DFF88]"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(overallPct, solvedCount + signedCount > 0 ? 3 : 0)}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                {nextRank ? (
                  <p className="text-xs font-mono-zine text-[var(--ink-soft)]">
                    Next rank: <strong className="text-[var(--ink)]">{nextRank.title}</strong> ({nextRank.min - solvedCount} more TSOs)
                  </p>
                ) : (
                  <p className="text-xs font-mono-zine text-[var(--stamp-green)] font-bold">MAX RANK ACHIEVED!</p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => { sfx.pop(); onNavigate('#/solved') }}
                    className="zine-pill bg-[var(--bg-paper)] inline-flex items-center gap-1 px-2.5 py-1 text-[10px] hover:bg-[#4DFF88] hover:text-[#18122b]"
                  >
                    <CheckCircle2 className="h-3 w-3" /> Solved ({solvedCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => { sfx.pop(); onNavigate('#/rewards') }}
                    className="zine-pill ink-on-bright bg-[#FFE14D] inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
                  >
                    <Trophy className="h-3 w-3" />
                    {clearedCount}/{TOTAL_UNITS} Units
                    {nextReward ? ` · Next: ${nextReward.shortTitle}` : ' ★'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-5 flex flex-col items-center gap-3">
            <HeroDeskScene />
            <button
              type="button"
              onClick={handleChaiFortune}
              className="zine-btn bg-[var(--sticky-bg)] text-[var(--sticky-ink)] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm"
            >
              <Coffee className="h-4 w-4" />
              Pour a Cutting Chai Fortune {chaiClicks > 0 ? `(${chaiClicks})` : ''}
            </button>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="overflow-hidden border-y-[2.5px] border-[var(--border-ink)] bg-[#141414] py-2.5 text-[#FAF3E0] -mx-4 sm:mx-0 sm:border-x-[2.5px] sm:shadow-[4px_4px_0_var(--shadow-ink)]">
        <div className="marquee-track gap-8 pr-8 font-mono-zine text-xs font-bold uppercase tracking-wider">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#FFD426]" />
            </span>
          ))}
        </div>
      </div>

      {/* 5 THEORY COURSES + ARCADE BONUS CARD */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-zine text-xs font-bold uppercase tracking-widest text-[var(--ink-soft)]">
              SECTION A · 5 COURSES · 25 UNITS · {TOTAL_TSOS} SOLVED TSOs
            </span>
            <h2 className="font-poster text-lg sm:text-2xl flex items-center gap-2.5 mt-1 title-3d">
              <BookOpen className="h-6 w-6 text-[#FF4D9D] shrink-0" /> SELECT STAGE
            </h2>
          </div>
          <span className="font-scribble text-xl text-[var(--ink-muted)] -rotate-1">
            Tap any cover to crack it open ↘
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {theoryCards.map((c, idx) => {
            const done = countForCourse(c.code, 'theory')
            const pct = Math.round((done / c.tsoOrLabCount) * 100)
            return (
              <motion.button
                key={c.code}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.28 }}
                onMouseEnter={() => sfx.tick()}
                onClick={() => { sfx.pop(); onNavigate(`#/course/${c.code}`) }}
                className="zine-card zine-card-hover group flex flex-col overflow-hidden text-left"
              >
                <div
                  className="ink-on-bright relative flex items-center justify-between border-b-[3px] border-[var(--border-ink)] px-4 py-4 halftone-dark"
                  style={{ backgroundColor: c.accent }}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="cart-grip inline-block h-3 w-8 shrink-0" aria-hidden="true" />
                      <span className="font-mono-zine text-[10px] font-bold">{c.code} · {c.ltpc}</span>
                    </div>
                    <div className="font-poster text-sm sm:text-base leading-snug">{c.shortName}</div>
                  </div>
                  <SubjectEmblem
                    doodle={c.doodle}
                    className="h-12 w-12 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6"
                  />
                  {pct === 100 && (
                    <span className="rubber-stamp absolute -right-2 -top-2 bg-[#fffdf7] text-[10px] text-[#0a7a4b]">
                      ACED!
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                  <div>
                    <h3 className="font-display text-base font-extrabold leading-snug">{c.title}</h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-snug">{c.tagline}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono-zine text-[11px] font-bold">
                      <span>{c.countLabel}</span>
                      <span>{done}/{c.tsoOrLabCount}</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
                      <div className="pixel-xp h-full transition-all" style={{ width: `${pct}%`, backgroundColor: c.accent }} />
                    </div>
                    <div className="flex items-center gap-1" title="5 Units — green/gold pips are cleared">
                      {[1, 2, 3, 4, 5].map((uNum) => {
                        const cleared = isUnitCompleted(c.code, uNum)
                        const ever = isUnitEverCleared(c.code, uNum)
                        return (
                          <span
                            key={uNum}
                            className="h-2 flex-1 border border-[var(--border-ink)]"
                            style={{ backgroundColor: cleared ? '#4DFF88' : ever ? '#FFE14D' : 'var(--bg-inset)' }}
                          />
                        )
                      })}
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs font-display font-bold">
                      <span>{c.credits} CR · {c.totalHours}H</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        ▶ PLAY
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}

          {/* 6th slot: Backbench Arcade bonus card for balanced 3x2 grid */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.28 }}
            onMouseEnter={() => sfx.tick()}
            onClick={() => { sfx.boing(); onNavigate('#/arcade') }}
            className="zine-card zine-card-hover group flex flex-col overflow-hidden text-left"
          >
            <div className="ink-on-bright relative flex items-center justify-between border-b-[3px] border-[var(--border-ink)] bg-[#47D1FF] px-4 py-4 halftone-dark">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="cart-grip inline-block h-3 w-8 shrink-0" aria-hidden="true" />
                  <span className="font-mono-zine text-[10px] font-bold">BONUS STAGE</span>
                </div>
                <div className="font-poster text-sm sm:text-base leading-snug">Arcade</div>
              </div>
              <svg viewBox="0 0 16 16" className="pixel-art h-12 w-12 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true">
                <rect x="1" y="5" width="14" height="7" fill="#18122b" />
                <rect x="2" y="6" width="12" height="5" fill="#fffdf7" />
                <rect x="4" y="7" width="1" height="3" fill="#18122b" />
                <rect x="3" y="8" width="3" height="1" fill="#18122b" />
                <rect x="10" y="9" width="2" height="1" fill="#ff4d6d" />
                <rect x="12" y="7" width="2" height="1" fill="#ff4d6d" />
                <rect x="7" y="9" width="2" height="1" fill="#5c537a" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col justify-between p-5 gap-4">
              <div>
                <h3 className="font-display text-base font-extrabold leading-snug">
                  Viva Boss, Binary Blitz &amp; Sticker Lid
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-snug">
                  Battle Dr. Verma, flip 8-bit switches, spin lab excuses, test your SGPA delusion &amp; collect {STICKER_CATALOG.length} stickers.
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5 font-mono-zine text-[10px] font-bold">
                  <span className="zine-pill bg-[var(--bg-subtle)] px-2 py-0.5">
                    {stickers.length}/{STICKER_CATALOG.length} Stickers
                  </span>
                  <span className="zine-pill bg-[var(--bg-subtle)] px-2 py-0.5">Viva: {vivaBest}</span>
                  <span className="zine-pill bg-[var(--bg-subtle)] px-2 py-0.5">Bits: {binaryBest}</span>
                </div>
                <div className="flex items-center justify-between pt-1 text-xs font-display font-bold">
                  <span>Study Break Mode</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Play <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.button>
        </div>
      </section>

      {/* 3 LAB COURSES */}
      <section className="space-y-5">
        <div>
          <span className="font-mono-zine text-xs font-bold uppercase tracking-widest text-[var(--ink-soft)]">
            SECTION B · 45 PRACTICALS · 84 LSOs
          </span>
            <h2 className="font-poster text-lg sm:text-2xl flex items-center gap-2.5 mt-1 title-3d">
              <FlaskConical className="h-6 w-6 text-[#2CE6B8] shrink-0" /> LAB DUNGEONS
            </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {labCards.map((c, idx) => {
            const done = countForCourse(c.code, 'lab')
            const pct = Math.round((done / c.tsoOrLabCount) * 100)
            return (
              <motion.button
                key={c.code}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.28 }}
                onMouseEnter={() => sfx.tick()}
                onClick={() => { sfx.pop(); onNavigate(`#/lab/${c.code}`) }}
                className="zine-card zine-card-hover group flex flex-col overflow-hidden text-left"
              >
                <div
                  className="ink-on-bright flex items-center justify-between border-b-[2.5px] border-[var(--border-ink)] px-5 py-4"
                  style={{ backgroundColor: c.accent }}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="cart-grip inline-block h-3 w-7 shrink-0" aria-hidden="true" />
                      <span className="font-mono-zine text-[10px] font-bold">{c.code} · {c.ltpc}</span>
                    </div>
                    <div className="font-poster text-sm leading-snug">{c.shortName}</div>
                  </div>
                  <SubjectEmblem
                    doodle={c.doodle}
                    className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                  <p className="text-sm text-[var(--ink-muted)] leading-snug">{c.tagline}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono-zine text-[11px] font-bold">
                      <span>{c.countLabel}</span>
                      <span>{done}/{c.tsoOrLabCount} signed</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
                      <div className="pixel-xp h-full transition-all" style={{ width: `${pct}%`, backgroundColor: c.accent }} />
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>

      {/* SECTION C: SOLVED TSOs LOG & UNIT-CLEAR REWARDS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-mono-zine text-xs font-bold uppercase tracking-widest text-[var(--ink-soft)]">
              SECTION C · {solvedCount}/{TOTAL_TSOS} SOLVED · {clearedCount}/{TOTAL_UNITS} UNITS CLEARED
            </span>
            <h2 className="font-poster text-lg sm:text-2xl flex items-center gap-2.5 mt-1 title-3d">
              <Trophy className="h-6 w-6 text-[#FFE14D] shrink-0" /> SOLVED TSOs &amp; LOOT
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { sfx.pop(); onNavigate('#/solved') }}
              className="zine-btn ink-on-bright bg-[#4DFF88] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
            >
              All Solved TSOs ({solvedCount}) <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => { sfx.pop(); onNavigate('#/rewards') }}
              className="zine-btn ink-on-bright bg-[#FF4D9D] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
            >
              <Sparkles className="h-3.5 w-3.5" /> 10-Tier Rewards
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Recently Solved TSOs */}
          <div className="zine-card p-5 lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-extrabold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--stamp-green)]" /> Recently Stamped TSOs
                </h3>
                <span className="font-mono-zine text-[10px] text-[var(--ink-soft)]">
                  {solvedCount}/{TOTAL_TSOS}
                </span>
              </div>

              {recentSolved.length === 0 ? (
                <div className="border-2 border-dashed border-[var(--border-ink)]/40 bg-[var(--bg-subtle)] p-5 text-center space-y-2">
                  <p className="text-sm font-medium text-[var(--ink-muted)]">
                    Your Solved TSO Vault is empty! Stamp any TSO inside a subject and it shows up here for instant revision.
                  </p>
                  <button
                    type="button"
                    onClick={() => { sfx.pop(); onNavigate('#/course/100109/u1') }}
                    className="zine-pill ink-on-bright bg-[#2CE6B8] px-3 py-1 text-[10px]"
                  >
                    Quick Start: UHV Unit 1 (only 2 TSOs!) →
                  </button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {recentSolved.map((entry) => (
                    <li key={entry.key}>
                      <button
                        type="button"
                        onClick={() => { sfx.pop(); onNavigate(entry.targetHash) }}
                        className="w-full border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-inset)] px-3 py-2 text-left flex items-center justify-between gap-2.5 transition-colors"
                      >
                        <div className="min-w-0 flex items-center gap-2">
                          <span
                            className="zine-pill ink-on-bright shrink-0 px-2 py-0.5 text-[9px]"
                            style={{ backgroundColor: entry.accent }}
                          >
                            {entry.courseName} · {entry.tso.id}
                          </span>
                          <span className="truncate text-xs sm:text-sm font-medium">
                            <RichText text={entry.tso.statement} />
                          </span>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {solvedCount > recentSolved.length && (
              <button
                type="button"
                onClick={() => { sfx.pop(); onNavigate('#/solved') }}
                className="zine-pill bg-[var(--bg-subtle)] w-full py-2 text-[11px] hover:bg-[#FFE14D] hover:text-[#18122b]"
              >
                View all {solvedCount} solved TSOs (with search &amp; Self-Quiz mode) →
              </button>
            )}
          </div>

          {/* Escalating Unit-Clear Fun Unlocks Teaser */}
          <div className="zine-card p-5 lg:col-span-5 flex flex-col justify-between gap-4 bg-[var(--bg-subtle)]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-extrabold flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#FF4D9D]" /> Finish Units → Unlock Toys
                </h3>
                <span className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-[10px]">
                  +500 XP / UNIT
                </span>
              </div>
              <p className="text-xs text-[var(--ink-muted)] leading-snug">
                Every cleared unit boosts your 3D <strong>? Block</strong> multiplier (now <strong>×{1 + clearedCount}</strong>) and unlocks more fun elements across the site:
              </p>

              <div className="space-y-1.5">
                {(() => {
                  const firstLocked = UNIT_REWARDS.findIndex((r) => clearedCount < r.unitsRequired)
                  const start =
                    firstLocked === -1
                      ? UNIT_REWARDS.length - 5
                      : Math.max(0, Math.min(firstLocked - 1, UNIT_REWARDS.length - 5))
                  return UNIT_REWARDS.slice(start, start + 5)
                })().map((r) => {
                  const unlocked = clearedCount >= r.unitsRequired
                  return (
                    <div
                      key={r.id}
                      className={`flex items-center justify-between gap-2 border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-[11px] ${
                        unlocked ? 'ink-on-bright' : 'bg-[var(--bg-paper)] opacity-80'
                      }`}
                      style={unlocked ? { backgroundColor: r.accent } : undefined}
                    >
                      <span className="font-display font-bold truncate">
                        {r.unitsRequired}u · {r.shortTitle}
                      </span>
                      <span className="font-mono-zine text-[9px] shrink-0 inline-flex items-center gap-1">
                        {unlocked ? '✓ OPEN' : <><Lock className="h-3 w-3" /> LOCKED</>}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => { sfx.pop(); onNavigate('#/rewards') }}
              className="zine-btn ink-on-bright bg-[#FFE14D] w-full py-2 text-xs"
            >
              See All {UNIT_REWARDS.length} Unlocks &amp; 25-Unit Grid →
            </button>
          </div>
        </div>
      </section>

      {/* EXCLUDED COURSES STUB + BRANCHES */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="zine-card-sm relative overflow-hidden bg-[var(--bg-subtle)] p-5 lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 font-mono-zine text-xs font-bold text-[var(--stamp-red)]">
              <Ban className="h-4 w-4" /> OMITTED BY REQUEST
            </div>
            <span className="rubber-stamp shrink-0 text-[10px] text-[var(--stamp-red)]">EXCLUDED</span>
          </div>
          {EXCLUDED_COURSES.map((ex) => (
            <div key={ex.code} className="border-t border-dashed border-[var(--border-ink)]/25 pt-2.5">
              <h3 className="font-display text-sm sm:text-base font-extrabold line-through decoration-[2.5px] decoration-[var(--stamp-red)] opacity-80">
                {ex.code} · {ex.title} ({ex.credits} cr)
              </h3>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{ex.reason}</p>
            </div>
          ))}
        </div>

        <div className="zine-card-sm bg-[var(--bg-paper)] p-5 lg:col-span-6">
          <button
            type="button"
            onClick={() => { sfx.click(); setShowBranches((s) => !s) }}
            className="flex w-full items-center justify-between text-left"
          >
            <div>
              <div className="font-mono-zine text-xs font-bold text-[var(--ink-soft)]">ELIGIBLE STREAMS</div>
              <div className="font-display text-base font-extrabold">
                11 Group-A B.Tech Branches (Batch 2026–2030)
              </div>
            </div>
            {showBranches ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>
          {showBranches && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {GROUP_A_BRANCHES.map((b) => (
                <li key={b} className="zine-pill bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-sans font-semibold">
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
