import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  Crown,
  Dice5,
  Eye,
  EyeOff,
  Lock,
  PartyPopper,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react'
import {
  CHAI_HATS,
  COURSE_MASTER_STICKERS,
  COURSE_SUMMARIES,
  STICKER_CATALOG,
  THEORY_COURSES,
  TOTAL_TSOS,
  TOTAL_UNITS,
  UNIT_CLEAR_XP,
  UNIT_REWARDS,
  getAllTSOEntries,
  getCoinMultiplier,
  getNextReward,
  type SolvedTSO,
  type UnitRewardDef,
} from '../data'
import { RichText } from '../components/RichText'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'

type VaultTab = 'tsos' | 'rewards'
type KindFilter = 'ALL' | SolvedTSO['kind']

export function SolvedTSOsView({
  initialTab = 'tsos',
  onNavigate,
}: {
  initialTab?: VaultTab
  onNavigate: (hash: string) => void
}) {
  const {
    solvedTSOs,
    clearedUnits,
    isTSOSolved,
    isUnitCompleted,
    isUnitEverCleared,
    toggleTSO,
    chaiHat,
    setChaiHat,
    paperStyle,
    setPaperStyle,
    pixelTrail,
    setPixelTrail,
    shootingStars,
    setShootingStars,
    rainbowTitles,
    setRainbowTitles,
    discoGrid,
    setDiscoGrid,
    launchPartyCannon,
    launchCoinRain,
    islandCoins,
  } = useStore()

  const [tab, setTab] = useState<VaultTab>(initialTab)
  const [courseFilter, setCourseFilter] = useState<string>('ALL')
  const [kindFilter, setKindFilter] = useState<KindFilter>('ALL')
  const [sortBy, setSortBy] = useState<'recent' | 'course'>('recent')
  const [query, setQuery] = useState('')
  const [quizSelf, setQuizSelf] = useState(false)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  const allEntries = useMemo(() => getAllTSOEntries(), [])
  const theorySummaries = useMemo(() => COURSE_SUMMARIES.filter((c) => c.kind === 'theory'), [])

  const orderMap = useMemo(() => {
    const m = new Map<string, number>()
    solvedTSOs.forEach((k, i) => m.set(k, i))
    return m
  }, [solvedTSOs])

  const solvedEntries = useMemo(() => {
    const list = allEntries.filter((e) => orderMap.has(e.key))
    if (sortBy === 'recent') {
      list.sort((a, b) => (orderMap.get(b.key) ?? 0) - (orderMap.get(a.key) ?? 0))
    }
    return list
  }, [allEntries, orderMap, sortBy])

  const filteredSolved = useMemo(() => {
    const q = query.trim().toLowerCase()
    return solvedEntries.filter((e) => {
      if (courseFilter !== 'ALL' && e.courseCode !== courseFilter) return false
      if (kindFilter !== 'ALL' && e.tso.kind !== kindFilter) return false
      if (q && !e.haystack.includes(q)) return false
      return true
    })
  }, [solvedEntries, courseFilter, kindFilter, query])

  const solvedCount = solvedTSOs.length
  const solvedPct = Math.round((solvedCount / TOTAL_TSOS) * 100)
  const clearedCount = clearedUnits.length
  const unitPct = Math.round((clearedCount / TOTAL_UNITS) * 100)
  const nextReward = getNextReward(clearedCount)
  const multiplier = getCoinMultiplier(clearedCount)

  const jumpRandomUnsolved = () => {
    const pool = allEntries.filter((e) => !orderMap.has(e.key))
    if (pool.length === 0) return
    sfx.pop()
    const pick = pool[Math.floor(Math.random() * pool.length)]
    onNavigate(pick.targetHash)
  }

  const switchTab = (next: VaultTab) => {
    sfx.pop()
    setTab(next)
    onNavigate(next === 'rewards' ? '#/rewards' : '#/solved')
  }

  const quickUnits = useMemo(
    () =>
      THEORY_COURSES.map((c) => {
        const easiest = [...c.units].sort((a, b) => a.tsos.length - b.tsos.length)[0]
        return { course: c, unit: easiest }
      }).sort((a, b) => a.unit.tsos.length - b.unit.tsos.length),
    [],
  )

  const renderRewardControl = (r: UnitRewardDef, unlocked: boolean) => {
    if (!unlocked) {
      const left = r.unitsRequired - clearedCount
      const pct = Math.min(100, Math.round((clearedCount / r.unitsRequired) * 100))
      return (
        <div className="space-y-1.5 w-full sm:w-44 shrink-0">
          <div className="flex items-center justify-between font-mono-zine text-[10px] text-[var(--ink-soft)]">
            <span className="inline-flex items-center gap-1"><Lock className="h-3 w-3" /> {left} more unit{left === 1 ? '' : 's'}</span>
            <span>{clearedCount}/{r.unitsRequired}</span>
          </div>
          <div className="h-2.5 w-full border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
            <div className="pixel-xp h-full bg-[#9c90c9]" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )
    }

    switch (r.id) {
      case 'chai-hats':
        return <span className="zine-pill ink-on-bright bg-[#4DFF88] px-2.5 py-1 text-[10px]">✓ EQUIP ABOVE</span>
      case 'pixel-trail':
        return (
          <button
            type="button"
            onClick={() => { sfx.toggle(!pixelTrail); setPixelTrail(!pixelTrail) }}
            className={`zine-btn px-3 py-1.5 text-[10px] ${pixelTrail ? 'bg-[#4DFF88] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
          >
            {pixelTrail ? 'TRAIL: ON' : 'TRAIL: OFF'}
          </button>
        )
      case 'voxel-tree':
        return (
          <button
            type="button"
            onClick={() => { sfx.pop(); onNavigate('#/') }}
            className="zine-btn ink-on-bright bg-[#4DFF88] px-3 py-1.5 text-[10px]"
          >
            See 3D Island →
          </button>
        )
      case 'theme-synthwave':
        return (
          <button
            type="button"
            onClick={() => { sfx.pop(); setPaperStyle(paperStyle === 'synthwave' ? 'dots' : 'synthwave') }}
            className={`zine-btn px-3 py-1.5 text-[10px] ${paperStyle === 'synthwave' ? 'bg-[#38f6ff] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
          >
            {paperStyle === 'synthwave' ? 'ACTIVE ✓' : 'EQUIP THEME'}
          </button>
        )
      case 'confetti-cannon':
        return (
          <button
            type="button"
            onClick={launchPartyCannon}
            className="zine-btn ink-on-bright bg-[#FFE14D] inline-flex items-center gap-1 px-3 py-1.5 text-[10px]"
          >
            <PartyPopper className="h-3.5 w-3.5" /> FIRE!
          </button>
        )
      case 'coin-fountain':
        return (
          <button
            type="button"
            onClick={launchCoinRain}
            className="zine-btn ink-on-bright bg-[#47D1FF] inline-flex items-center gap-1 px-3 py-1.5 text-[10px]"
          >
            <Coins className="h-3.5 w-3.5" /> RAIN COINS!
          </button>
        )
      case 'chiptune-synth':
        return (
          <button
            type="button"
            onClick={() => { sfx.pop(); onNavigate('#/arcade/synth') }}
            className="zine-btn ink-on-bright bg-[#C084FC] px-3 py-1.5 text-[10px]"
          >
            Open Synth →
          </button>
        )
      case 'voxel-trophy':
        return (
          <button
            type="button"
            onClick={() => { sfx.toggle(!shootingStars); setShootingStars(!shootingStars) }}
            className={`zine-btn px-3 py-1.5 text-[10px] ${shootingStars ? 'bg-[#2CE6B8] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
          >
            {shootingStars ? 'STARS: ON' : 'STARS: OFF'}
          </button>
        )
      case 'theme-gold':
        return (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => { sfx.pop(); setPaperStyle(paperStyle === 'gold' ? 'dots' : 'gold') }}
              className={`zine-btn px-2.5 py-1.5 text-[10px] ${paperStyle === 'gold' ? 'bg-[#FFE14D] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
            >
              {paperStyle === 'gold' ? 'GOLD ✓' : 'EQUIP GOLD'}
            </button>
            <button
              type="button"
              onClick={() => { sfx.toggle(!rainbowTitles); setRainbowTitles(!rainbowTitles) }}
              className={`zine-btn px-2.5 py-1.5 text-[10px] ${rainbowTitles ? 'bg-[#FF4D9D] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
            >
              {rainbowTitles ? 'RAINBOW ✓' : 'RAINBOW'}
            </button>
          </div>
        )
      case 'god-mode':
        return (
          <button
            type="button"
            onClick={() => { sfx.toggle(!discoGrid); setDiscoGrid(!discoGrid) }}
            className={`zine-btn px-3 py-1.5 text-[10px] ${discoGrid ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
          >
            {discoGrid ? 'DISCO: ON' : 'DISCO: OFF'}
          </button>
        )
    }
  }

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <section className="zine-card overflow-hidden">
        <div className="ink-on-bright halftone-dark border-b-[3px] border-[var(--border-ink)] bg-[#4DFF88] p-6">
          <button
            type="button"
            onClick={() => { sfx.click(); onNavigate('#/') }}
            className="mb-2 inline-flex items-center gap-1 font-mono-zine text-xs font-bold underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Hub
          </button>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-poster text-xl sm:text-3xl flex items-center gap-3 title-3d">
                <Trophy className="h-7 w-7 shrink-0" /> SOLVED TSO VAULT
              </h1>
              <p className="mt-1.5 text-sm sm:text-base font-medium">
                Every TSO you’ve stamped solved in one searchable revision list — plus escalating 3D 8-bit rewards for every unit you clear!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="zine-pill bg-[#18122b] text-[#FFE14D] px-3 py-1.5 text-xs">
                {solvedCount}/{TOTAL_TSOS} TSOs ({solvedPct}%)
              </span>
              <span className="zine-pill bg-[#fffdf7] text-[#18122b] px-3 py-1.5 text-xs">
                ★ {clearedCount}/{TOTAL_UNITS} UNITS
              </span>
            </div>
          </div>
        </div>

        {/* 5-Subject Quick Mastery Strip */}
        <div className="grid gap-3 bg-[var(--bg-subtle)] p-4 sm:grid-cols-2 lg:grid-cols-5">
          {theorySummaries.map((c) => {
            const course = THEORY_COURSES.find((tc) => tc.code === c.code)!
            const done = solvedTSOs.filter((k) => k.startsWith(`${c.code}:`)).length
            const pct = Math.round((done / c.tsoOrLabCount) * 100)
            const active = tab === 'tsos' && courseFilter === c.code
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  sfx.tick()
                  if (tab !== 'tsos') switchTab('tsos')
                  setCourseFilter((prev) => (prev === c.code ? 'ALL' : c.code))
                }}
                className={`zine-card-sm p-3 text-left transition-transform ${
                  active ? 'ink-on-bright -translate-y-0.5' : 'bg-[var(--bg-paper)] hover:-translate-y-0.5'
                }`}
                style={active ? { backgroundColor: c.accent } : undefined}
              >
                <div className="flex items-center justify-between font-mono-zine text-[10px] font-bold">
                  <span className="truncate">{c.shortName}</span>
                  <span>{done}/{c.tsoOrLabCount}</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
                  <div className="pixel-xp h-full" style={{ width: `${pct}%`, backgroundColor: active ? '#18122b' : c.accent }} />
                </div>
                <div className="mt-2 flex items-center gap-1" title="Units cleared">
                  {course.units.map((u) => {
                    const cleared = isUnitCompleted(c.code, u.number)
                    const ever = isUnitEverCleared(c.code, u.number)
                    return (
                      <span
                        key={u.number}
                        className="h-2.5 flex-1 border border-[var(--border-ink)]"
                        style={{
                          backgroundColor: cleared ? '#4DFF88' : ever ? '#FFE14D' : 'var(--bg-inset)',
                        }}
                        title={`Unit ${u.number}: ${cleared ? 'Cleared' : ever ? 'Previously cleared' : 'In progress'}`}
                      />
                    )
                  })}
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* SUB-TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchTab('tsos')}
            className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
              tab === 'tsos' ? 'bg-[#FFE14D] ink-on-bright' : 'bg-[var(--bg-paper)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" /> Solved TSOs ({solvedCount})
          </button>
          <button
            type="button"
            onClick={() => switchTab('rewards')}
            className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
              tab === 'rewards' ? 'bg-[#FF4D9D] ink-on-bright' : 'bg-[var(--bg-paper)]'
            }`}
          >
            <Sparkles className="h-4 w-4" /> Unit Rewards &amp; Loot ({clearedCount}/{TOTAL_UNITS})
          </button>
        </div>

        {nextReward && (
          <div className="zine-pill bg-[var(--bg-paper)] px-3 py-1.5 text-[10px]">
            NEXT UNLOCK: <span className="text-[#FF4D9D]">{nextReward.shortTitle}</span> in{' '}
            {nextReward.unitsRequired - clearedCount} unit{nextReward.unitsRequired - clearedCount === 1 ? '' : 's'}!
          </div>
        )}
      </div>

      {/* TAB 1: SOLVED TSOs */}
      {tab === 'tsos' && (
        <div className="space-y-4">
          {solvedCount === 0 ? (
            <div className="zine-card p-6 sm:p-8 text-center space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-[3px] border-[var(--border-ink)] bg-[#FFE14D] ink-on-bright shadow-[4px_4px_0_var(--shadow-ink)]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-poster text-base sm:text-lg">NO TSOs STAMPED YET!</h2>
                <p className="mx-auto max-w-md text-sm text-[var(--ink-muted)]">
                  Open any theory unit, tap <strong>“Stamp TSO as Solved”</strong>, and every solved outcome collects right here. Finish all TSOs in a single unit to trigger a{' '}
                  <strong>+500 XP Stage Clear</strong> and unlock <strong>Chai-mon’s Hat Wardrobe</strong>!
                </p>
              </div>
              <button
                type="button"
                onClick={jumpRandomUnsolved}
                className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#FFE14D] px-5 py-2.5 text-xs sm:text-sm"
              >
                <Dice5 className="h-4 w-4" /> Jump to Random Unsolved TSO
              </button>

              <div className="pt-3 text-left">
                <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-2 text-center">
                  Fastest Units to Clear First
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {quickUnits.map(({ course, unit }) => (
                    <button
                      key={`${course.code}-${unit.number}`}
                      type="button"
                      onClick={() => { sfx.pop(); onNavigate(`#/course/${course.code}/u${unit.number}`) }}
                      className="zine-card-sm bg-[var(--bg-subtle)] p-3 text-left hover:-translate-y-0.5 transition-transform"
                    >
                      <span className="zine-pill ink-on-bright px-2 py-0.5 text-[9px]" style={{ backgroundColor: course.accent }}>
                        {course.shortName} · U{unit.number}
                      </span>
                      <div className="mt-1.5 font-display text-xs font-extrabold line-clamp-2">{unit.title}</div>
                      <div className="mt-1 font-mono-zine text-[10px] text-[var(--ink-soft)]">
                        Only {unit.tsos.length} TSOs →
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Filter & Revision Toolbar */}
              <div className="zine-card-sm bg-[var(--bg-paper)] p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-soft)]" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Filter solved TSOs by ID, keyword, or answer…"
                      className="w-full border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] py-2 pl-9 pr-3 text-xs sm:text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => { sfx.tick(); setSortBy((s) => (s === 'recent' ? 'course' : 'recent')) }}
                    className="zine-btn bg-[var(--bg-subtle)] inline-flex items-center gap-1.5 px-3 py-2 text-xs"
                  >
                    <ArrowUpDown className="h-3.5 w-3.5" />
                    {sortBy === 'recent' ? 'Newest First' : 'Course Order'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { sfx.toggle(!quizSelf); setQuizSelf((q) => !q); setRevealed({}) }}
                    className={`zine-btn inline-flex items-center gap-1.5 px-3 py-2 text-xs ${
                      quizSelf ? 'bg-[#C084FC] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {quizSelf ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {quizSelf ? 'Self-Quiz: ON' : 'Self-Quiz Mode'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => { sfx.tick(); setCourseFilter('ALL') }}
                      className={`zine-pill px-2.5 py-1 text-[10px] ${
                        courseFilter === 'ALL' ? 'bg-[#18122b] text-[#FFE14D]' : 'bg-[var(--bg-subtle)]'
                      }`}
                    >
                      ALL COURSES ({solvedCount})
                    </button>
                    {(['ALL', 'NUMERICAL', 'DERIVATION', 'THEORY', 'COMPARISON', 'APPLICATION'] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => { sfx.tick(); setKindFilter(k) }}
                        className={`zine-pill px-2.5 py-1 text-[10px] ${
                          kindFilter === k ? 'bg-[#18122b] text-[#fffdf7]' : 'bg-[var(--bg-subtle)]'
                        }`}
                      >
                        {k === 'ALL' ? 'ALL KINDS' : k}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono-zine text-[10px] text-[var(--ink-soft)]">
                    Showing {filteredSolved.length} of {solvedCount}
                  </span>
                </div>
              </div>

              {filteredSolved.length === 0 ? (
                <div className="zine-card-sm bg-[var(--bg-subtle)] p-8 text-center text-sm space-y-2">
                  <p>No solved TSOs match your current filter.</p>
                  <button
                    type="button"
                    onClick={() => { setCourseFilter('ALL'); setKindFilter('ALL'); setQuery('') }}
                    className="zine-pill bg-[var(--bg-paper)] px-3 py-1 text-xs"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredSolved.map((entry) => {
                    const isOpen = expanded[entry.key] ?? false
                    const unitDone = isUnitCompleted(entry.courseCode, entry.unitNumber)
                    const hideAns = quizSelf && !revealed[entry.key]
                    return (
                      <article
                        key={entry.key}
                        className="zine-card-sm overflow-hidden border-[var(--stamp-green)] bg-[var(--bg-paper)]"
                      >
                        <button
                          type="button"
                          onClick={() => { sfx.flip(); setExpanded((p) => ({ ...p, [entry.key]: !isOpen })) }}
                          className="flex w-full items-start justify-between gap-3 bg-[var(--bg-subtle)] p-4 text-left hover:brightness-95"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className="zine-pill ink-on-bright px-2 py-0.5 text-[10px]"
                                style={{ backgroundColor: entry.accent }}
                              >
                                {entry.courseName} · {entry.tso.id}
                              </span>
                              <span className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-[10px]">
                                UNIT {entry.unitNumber}
                              </span>
                              <span className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-[10px]">
                                {entry.tso.kind}
                              </span>
                              {unitDone && (
                                <span className="font-mono-zine text-[10px] font-bold text-[var(--stamp-green)]">
                                  ★ UNIT CLEAR
                                </span>
                              )}
                            </div>
                            <h3 className="font-display text-sm sm:text-base font-extrabold leading-snug">
                              <RichText text={entry.tso.statement} />
                            </h3>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 shrink-0 mt-0.5" />
                          ) : (
                            <ChevronDown className="h-5 w-5 shrink-0 mt-0.5" />
                          )}
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden border-t-2 border-[var(--border-ink)]/20"
                            >
                              <div className="p-4 space-y-3">
                                {hideAns ? (
                                  <button
                                    type="button"
                                    onClick={() => { sfx.pop(); setRevealed((p) => ({ ...p, [entry.key]: true })) }}
                                    className="w-full border-2 border-dashed border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 text-center font-mono-zine text-xs hover:bg-[var(--bg-inset)]"
                                  >
                                    Answer hidden for Self-Quiz — Click to reveal TL;DR &amp; Final Answer
                                  </button>
                                ) : (
                                  <div className="grid gap-3 md:grid-cols-2">
                                    <div className="border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3 text-xs sm:text-sm">
                                      <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-1">
                                        2:59 AM TL;DR
                                      </div>
                                      <RichText text={entry.tso.tldr} />
                                    </div>
                                    <div className="border-2 border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] p-3 text-xs sm:text-sm">
                                      <div className="font-mono-zine text-[10px] font-bold uppercase mb-1">
                                        Final Answer
                                      </div>
                                      <RichText text={entry.tso.finalAnswer} />
                                    </div>
                                  </div>
                                )}

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => { sfx.click(); toggleTSO(entry.courseCode, entry.tso.id) }}
                                    className="zine-pill bg-[var(--bg-subtle)] inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
                                  >
                                    <RotateCcw className="h-3 w-3" /> Unstamp
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => { sfx.pop(); onNavigate(entry.targetHash) }}
                                    className="zine-btn ink-on-bright inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                                    style={{ backgroundColor: entry.accent }}
                                  >
                                    Open Full Solution <ArrowRight className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 2: UNIT REWARDS & LOOT */}
      {tab === 'rewards' && (
        <div className="space-y-6">
          {/* Overall Unit Progress Banner */}
          <div className="zine-card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)]">
                  UNIT CLEAR LADDER · +{UNIT_CLEAR_XP} XP &amp; +1× COIN MULTIPLIER PER UNIT
                </div>
                <h2 className="font-poster text-sm sm:text-base mt-1">
                  {clearedCount} / {TOTAL_UNITS} UNITS CLEARED ({unitPct}%)
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="zine-pill ink-on-bright bg-[#FFE14D] px-2.5 py-1 text-[10px]">
                  ? BLOCK: ×{multiplier} ({islandCoins.toLocaleString()} coins)
                </span>
                <span className="zine-pill ink-on-bright bg-[#4DFF88] px-2.5 py-1 text-[10px]">
                  BONUS XP: +{(clearedCount * UNIT_CLEAR_XP).toLocaleString()}
                </span>
              </div>
            </div>
            <div className="h-4 w-full border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
              <div
                className="pixel-xp h-full bg-[#FF4D9D] transition-all duration-300"
                style={{ width: `${Math.max(unitPct, clearedCount > 0 ? 4 : 0)}%` }}
              />
            </div>
            <p className="text-xs text-[var(--ink-soft)]">
              Finish every TSO in any unit to clear it. Unlocked fun elements stay yours even if you unstamp a TSO later for revision.
            </p>
          </div>

          {/* Chai-mon Hat Wardrobe */}
          <div className="zine-card-sm bg-[var(--bg-paper)] p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-extrabold flex items-center gap-2">
              <Crown className="h-4 w-4 text-[#FFE14D]" /> Chai-mon Pixel Hat Wardrobe
            </h3>
            <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {CHAI_HATS.map((h) => {
                const unlocked = clearedCount >= h.unitsRequired
                const equipped = chaiHat === h.id && unlocked
                return (
                  <button
                    key={h.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => { sfx.pop(); setChaiHat(h.id) }}
                    className={`border-2 border-[var(--border-ink)] p-2.5 text-center transition-transform ${
                      !unlocked
                        ? 'bg-[var(--bg-inset)] opacity-55 cursor-not-allowed'
                        : equipped
                          ? 'ink-on-bright -translate-y-0.5 shadow-[3px_3px_0_var(--shadow-ink)]'
                          : 'bg-[var(--bg-subtle)] hover:-translate-y-0.5'
                    }`}
                    style={equipped ? { backgroundColor: h.accent } : undefined}
                  >
                    <div className="font-mono-zine text-[10px] font-bold">{h.label}</div>
                    <div className="mt-1 font-mono-zine text-[9px] opacity-80">
                      {!unlocked ? `🔒 ${h.unitsRequired}u` : equipped ? 'EQUIPPED' : h.unitsRequired === 0 ? 'DEFAULT' : 'WEAR'}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 10-Tier Escalating Unlock Ladder */}
          <div className="space-y-3">
            <h3 className="font-poster text-sm sm:text-base title-3d">ESCALATING FUN UNLOCKS (10 TIERS)</h3>
            {UNIT_REWARDS.map((r) => {
              const unlocked = clearedCount >= r.unitsRequired
              return (
                <div
                  key={r.id}
                  className={`zine-card-sm p-4 flex flex-wrap items-center justify-between gap-4 ${
                    unlocked ? 'bg-[var(--bg-paper)]' : 'bg-[var(--bg-subtle)] opacity-90'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div
                      className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center border-[2.5px] border-[var(--border-ink)] font-poster text-[10px] ${
                        unlocked ? 'ink-on-bright' : 'bg-[var(--bg-inset)] text-[var(--ink-soft)]'
                      }`}
                      style={unlocked ? { backgroundColor: r.accent } : undefined}
                    >
                      <span>{r.unitsRequired}U</span>
                      {unlocked ? <Sparkles className="h-3 w-3 mt-0.5" /> : <Lock className="h-3 w-3 mt-0.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="zine-pill bg-[var(--bg-inset)] px-2 py-0.5 text-[9px]">{r.category}</span>
                        {unlocked && (
                          <span className="font-mono-zine text-[10px] font-bold text-[var(--stamp-green)]">
                            ✓ UNLOCKED
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-sm sm:text-base font-extrabold mt-0.5">{r.title}</h4>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">{r.description}</p>
                    </div>
                  </div>
                  {renderRewardControl(r, unlocked)}
                </div>
              )
            })}
          </div>

          {/* 25-Unit Stamp Matrix */}
          <div className="space-y-3">
            <h3 className="font-poster text-sm sm:text-base title-3d">25-UNIT STAMP MATRIX</h3>
            <div className="space-y-3">
              {THEORY_COURSES.map((c) => {
                const clearedInCourse = c.units.filter((u) => isUnitEverCleared(c.code, u.number)).length
                const masterStickerId = COURSE_MASTER_STICKERS[c.code]
                const masterLabel = STICKER_CATALOG.find((s) => s.id === masterStickerId)?.label
                const allDone = clearedInCourse === c.units.length
                return (
                  <div key={c.code} className="zine-card-sm bg-[var(--bg-paper)] p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="zine-pill ink-on-bright px-2 py-0.5 text-[10px]" style={{ backgroundColor: c.accent }}>
                          {c.code} · {c.shortName}
                        </span>
                        <span className="font-mono-zine text-[11px] font-bold">
                          {clearedInCourse}/{c.units.length} cleared
                        </span>
                      </div>
                      {masterLabel && (
                        <span
                          className={`zine-pill px-2 py-0.5 text-[9px] ${
                            allDone ? 'ink-on-bright bg-[#FFE14D]' : 'bg-[var(--bg-subtle)] text-[var(--ink-soft)]'
                          }`}
                        >
                          {allDone ? `★ STICKER: ${masterLabel}` : `5/5 → ${masterLabel} Sticker`}
                        </span>
                      )}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-5">
                      {c.units.map((u) => {
                        const done = u.tsos.filter((t) => isTSOSolved(c.code, t.id)).length
                        const cleared = done === u.tsos.length
                        const pct = Math.round((done / u.tsos.length) * 100)
                        return (
                          <button
                            key={u.number}
                            type="button"
                            onClick={() => { sfx.pop(); onNavigate(`#/course/${c.code}/u${u.number}`) }}
                            className={`border-2 border-[var(--border-ink)] p-2.5 text-left transition-transform hover:-translate-y-0.5 ${
                              cleared ? 'ink-on-bright' : 'bg-[var(--bg-subtle)]'
                            }`}
                            style={cleared ? { backgroundColor: c.accent } : undefined}
                          >
                            <div className="flex items-center justify-between font-mono-zine text-[10px] font-bold">
                              <span>U{u.number}</span>
                              <span>{cleared ? '★ CLEAR' : `${done}/${u.tsos.length}`}</span>
                            </div>
                            <div className="mt-1 text-[11px] font-display font-bold line-clamp-1">{u.title}</div>
                            <div className="mt-1.5 h-2 w-full border border-[var(--border-ink)] bg-[var(--bg-inset)]">
                              <div
                                className="pixel-xp h-full"
                                style={{ width: `${pct}%`, backgroundColor: cleared ? '#18122b' : c.accent }}
                              />
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SolvedTSOsView
