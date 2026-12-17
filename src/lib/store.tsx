import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { sfx, type SoundPack } from './sound'
import { firePartyConfetti, triggerCoinRain } from './fun'
import { STICKER_CATALOG } from '../data/meta'
import { THEORY_COURSES } from '../data'
import {
  CHAI_HATS,
  COURSE_MASTER_STICKERS,
  UNIT_CLEAR_QUIPS,
  UNIT_CLEAR_XP,
  UNIT_REWARDS,
  getCoinMultiplier,
  getNextReward,
  hasReward,
  type ChaiHat,
  type RewardId,
  type UnitRewardDef,
} from '../data/rewards'

const STORAGE_KEY = 'sem1-survival-zine-v1'
const REMOVED_PREFIXES = ['100105:', '100110:']

export type PaperStyle = 'dots' | 'grid' | 'blueprint' | 'dmg' | 'synthwave' | 'gold'
export type BuddyMood = 'chill' | 'hyped' | 'panic' | 'smug'

export interface ToastItem {
  id: string
  title: string
  body: string
  accent: string
}

export interface BuddyBubble {
  id: number
  mood: BuddyMood
  line: string
}

export interface PlacedSticker {
  uid: string
  id: string
  x: number
  y: number
  rot: number
}

export interface UnitClearCelebration {
  unitKey: string
  courseCode: string
  courseName: string
  unitNumber: number
  unitTitle: string
  accent: string
  clearedCount: number
  newRewards: UnitRewardDef[]
  masterStickerLabel?: string
  quip: string
  nextReward: UnitRewardDef | null
  coinMultiplier: number
}

interface PersistedState {
  solvedTSOs: string[]
  masteredConcepts: string[]
  signedLabs: string[]
  clearedUnits: string[]
  bookmarks: string[]
  quizBest: Record<string, number>
  darkMode: boolean
  paperStyle: PaperStyle
  crtScanlines: boolean
  powMode: boolean
  showBuddy: boolean
  chaiHat: ChaiHat
  pixelTrail: boolean
  shootingStars: boolean
  rainbowTitles: boolean
  discoGrid: boolean
  islandCoins: number
  muted: boolean
  volume: number
  soundPack: SoundPack
  chaiClicks: number
  stickers: string[]
  placedStickers: PlacedSticker[]
  vivaBest: number
  binaryBest: number
}

const DEFAULT_STATE: PersistedState = {
  solvedTSOs: [],
  masteredConcepts: [],
  signedLabs: [],
  clearedUnits: [],
  bookmarks: [],
  quizBest: {},
  darkMode: false,
  paperStyle: 'dots',
  crtScanlines: true,
  powMode: false,
  showBuddy: true,
  chaiHat: 'none',
  pixelTrail: false,
  shootingStars: false,
  rainbowTitles: false,
  discoGrid: false,
  islandCoins: 0,
  muted: false,
  volume: 0.55,
  soundPack: 'arcade',
  chaiClicks: 0,
  stickers: [],
  placedStickers: [],
  vivaBest: 0,
  binaryBest: 0,
}

const VALID_UNIT_KEYS = new Set<string>()
for (const c of THEORY_COURSES) {
  for (const u of c.units) VALID_UNIT_KEYS.add(`${c.code}:u${u.number}`)
}

const keepActiveKey = (k: string) => !REMOVED_PREFIXES.some((p) => k.startsWith(p))

function computeLiveCompletedUnits(solved: Set<string>): string[] {
  const out: string[] = []
  for (const c of THEORY_COURSES) {
    for (const u of c.units) {
      if (u.tsos.length > 0 && u.tsos.every((t) => solved.has(`${c.code}:${t.id}`))) {
        out.push(`${c.code}:u${u.number}`)
      }
    }
  }
  return out
}

const VALID_HATS: ChaiHat[] = ['none', 'party', 'grad', 'wizard', 'crown', 'halo']

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    const quizBest: Record<string, number> = {}
    if (parsed.quizBest && typeof parsed.quizBest === 'object') {
      for (const [k, v] of Object.entries(parsed.quizBest)) {
        if (keepActiveKey(k) && typeof v === 'number') quizBest[k] = v
      }
    }
    const solvedTSOs = Array.isArray(parsed.solvedTSOs) ? parsed.solvedTSOs.filter(keepActiveKey) : []
    const liveCleared = computeLiveCompletedUnits(new Set(solvedTSOs))
    const savedCleared = Array.isArray(parsed.clearedUnits)
      ? parsed.clearedUnits.filter((k) => typeof k === 'string' && VALID_UNIT_KEYS.has(k))
      : []
    const clearedUnits = Array.from(new Set([...savedCleared, ...liveCleared]))
    const clearedCount = clearedUnits.length

    let paperStyle: PaperStyle = 'dots'
    if (
      parsed.paperStyle === 'grid' ||
      parsed.paperStyle === 'blueprint' ||
      parsed.paperStyle === 'dmg' ||
      (parsed.paperStyle === 'synthwave' && hasReward(clearedCount, 'theme-synthwave')) ||
      (parsed.paperStyle === 'gold' && hasReward(clearedCount, 'theme-gold'))
    ) {
      paperStyle = parsed.paperStyle
    }

    const rawHat: ChaiHat =
      typeof parsed.chaiHat === 'string' && VALID_HATS.includes(parsed.chaiHat as ChaiHat)
        ? (parsed.chaiHat as ChaiHat)
        : 'none'
    const rawHatDef = CHAI_HATS.find((h) => h.id === rawHat)
    const chaiHat: ChaiHat = rawHatDef && clearedCount >= rawHatDef.unitsRequired ? rawHat : 'none'

    return {
      ...DEFAULT_STATE,
      ...parsed,
      solvedTSOs,
      masteredConcepts: Array.isArray(parsed.masteredConcepts) ? parsed.masteredConcepts.filter(keepActiveKey) : [],
      signedLabs: Array.isArray(parsed.signedLabs) ? parsed.signedLabs.filter(keepActiveKey) : [],
      clearedUnits,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter(keepActiveKey) : [],
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      placedStickers: Array.isArray(parsed.placedStickers) ? parsed.placedStickers : [],
      quizBest,
      paperStyle,
      chaiHat,
      pixelTrail: Boolean(parsed.pixelTrail) && hasReward(clearedCount, 'pixel-trail'),
      shootingStars: Boolean(parsed.shootingStars) && hasReward(clearedCount, 'voxel-trophy'),
      rainbowTitles: Boolean(parsed.rainbowTitles) && hasReward(clearedCount, 'theme-gold'),
      discoGrid: Boolean(parsed.discoGrid) && hasReward(clearedCount, 'god-mode'),
      islandCoins: typeof parsed.islandCoins === 'number' && Number.isFinite(parsed.islandCoins) ? parsed.islandCoins : 0,
      crtScanlines: typeof parsed.crtScanlines === 'boolean' ? parsed.crtScanlines : true,
    }
  } catch {
    return DEFAULT_STATE
  }
}

export const RANKS = [
  { min: 0, title: 'Sleepy Fresher', badge: 'LVL 1', quip: 'Still locating the Physics lab.' },
  { min: 5, title: 'Chai Apprentice', badge: 'LVL 2', quip: 'Highlighted the syllabus title in neon yellow.' },
  { min: 15, title: 'Notes Collector', badge: 'LVL 3', quip: 'Has 14 PDFs named final_final_v2.pdf.' },
  { min: 35, title: 'Derivation Menace', badge: 'LVL 4', quip: 'Casual friends with Cayley and Hamilton.' },
  { min: 65, title: 'Midnight Tactician', badge: 'LVL 5', quip: 'Teaching roommates at 2:30 AM.' },
  { min: 100, title: 'Last-Night Legend', badge: 'LVL 6', quip: 'Even the external examiner nods respectfully.' },
  { min: 133, title: '10 CGPA Myth', badge: 'MAX', quip: 'Wait, you actually finished ALL 133 TSOs?!' },
]

const MILESTONES: Record<number, { title: string; body: string; accent: string }> = {
  1: { title: 'FIRST BLOOD!', body: '1 TSO stamped! Only 132 left before you buy your graduation cap.', accent: '#FFD426' },
  10: { title: 'DOUBLE DIGITS!', body: '10 TSOs down! Your chai vendor is mildly proud of you.', accent: '#B8F229' },
  25: { title: 'QUARTER-ISH HERO!', body: '25 TSOs smashed! Officially out-studying 70% of the hostel corridor.', accent: '#38BDF8' },
  50: { title: 'HALF-CENTURY!', body: '50 TSOs! Raise your pen to the pavilion like a pro.', accent: '#FF6B2B' },
  100: { title: 'CENTURION!!', body: '100 TSOs solved! Are you even a real first-year student?!', accent: '#FF4D9D' },
  133: { title: 'SEM-1 CONQUERED!!', body: 'ALL 133 TSOs! Frame your hall ticket in solid gold.', accent: '#2CE6B8' },
}

const HYPE_LINES = [
  'WHOA!! Look at that crisp stamp!',
  'Certified backbench-to-topper arc!',
  'Your GPA just gained +0.07 aura!',
  'Even Euler is clapping from 1770!',
  'Easy money. Next TSO is shaking!',
]

interface StoreContextValue extends PersistedState {
  panicMode: boolean
  setPanicMode: (v: boolean) => void
  toggleTSO: (courseCode: string, tsoId: string) => boolean
  isTSOSolved: (courseCode: string, tsoId: string) => boolean
  toggleConcept: (courseCode: string, topicCode: string) => boolean
  isConceptMastered: (courseCode: string, topicCode: string) => boolean
  toggleLab: (courseCode: string, leId: string) => boolean
  isLabSigned: (courseCode: string, leId: string) => boolean
  liveCompletedUnits: string[]
  isUnitCompleted: (courseCode: string, unitNumber: number) => boolean
  isUnitEverCleared: (courseCode: string, unitNumber: number) => boolean
  hasUnlockedReward: (id: RewardId) => boolean
  recentUnitClear: UnitClearCelebration | null
  dismissUnitClear: () => void
  recordQuiz: (courseCode: string, unitNum: number, pct: number) => void
  recordVivaBest: (score: number) => void
  recordBinaryBest: (score: number) => void
  setDarkMode: (v: boolean) => void
  setPaperStyle: (p: PaperStyle) => void
  setCrtScanlines: (v: boolean) => void
  setPowMode: (v: boolean) => void
  setShowBuddy: (v: boolean) => void
  setChaiHat: (hat: ChaiHat) => void
  setPixelTrail: (v: boolean) => void
  setShootingStars: (v: boolean) => void
  setRainbowTitles: (v: boolean) => void
  setDiscoGrid: (v: boolean) => void
  addIslandCoins: (delta: number) => number
  launchPartyCannon: () => void
  launchCoinRain: () => void
  setMuted: (v: boolean) => void
  setVolume: (v: number) => void
  setSoundPack: (p: SoundPack) => void
  bumpChai: () => number
  unlockSticker: (id: string) => boolean
  setPlacedStickers: (items: PlacedSticker[]) => void
  resetProgress: () => void
  xp: number
  rank: (typeof RANKS)[number]
  nextRank: (typeof RANKS)[number] | null
  toasts: ToastItem[]
  pushToast: (title: string, body: string, accent?: string) => void
  dismissToast: (id: string) => void
  buddyBubble: BuddyBubble | null
  pokeBuddy: (mood: BuddyMood, line: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)
let bubbleSeq = 1

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState())
  const stateRef = useRef(state)
  stateRef.current = state
  const [panicMode, setPanicMode] = useState(false)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [buddyBubble, setBuddyBubble] = useState<BuddyBubble | null>(null)
  const [recentUnitClear, setRecentUnitClear] = useState<UnitClearCelebration | null>(null)
  const bubbleTimerRef = useRef<number | null>(null)

  const pushToast = useCallback((title: string, body: string, accent = '#FFD426') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev.slice(-2), { id, title, body, accent }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4600)
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const dismissUnitClear = useCallback(() => {
    setRecentUnitClear(null)
  }, [])

  const pokeBuddy = useCallback((mood: BuddyMood, line: string) => {
    setBuddyBubble({ id: bubbleSeq++, mood, line })
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    bubbleTimerRef.current = window.setTimeout(() => setBuddyBubble(null), 4200)
  }, [])

  const unlockSticker = useCallback(
    (id: string) => {
      if (stateRef.current.stickers.includes(id)) return false
      const def = STICKER_CATALOG.find((s) => s.id === id)
      const updated = { ...stateRef.current, stickers: [...stateRef.current.stickers, id] }
      stateRef.current = updated
      setState(updated)
      window.setTimeout(() => {
        sfx.sticker()
        pushToast(
          `STICKER UNLOCKED: ${def?.label ?? id}!`,
          'Peel & slap it onto your Laptop Lid in the Arcade!',
          def?.bg ?? '#FFD426',
        )
      }, 260)
      return true
    },
    [pushToast],
  )

  useEffect(() => {
    sfx.configure({ muted: state.muted, volume: state.volume, pack: state.soundPack })
  }, [state.muted, state.volume, state.soundPack])

  useEffect(() => {
    const root = document.documentElement
    const overridePalette =
      state.paperStyle === 'blueprint' ||
      state.paperStyle === 'dmg' ||
      state.paperStyle === 'synthwave' ||
      state.paperStyle === 'gold'
    root.classList.toggle('dark', state.darkMode && !overridePalette)
    root.classList.remove('paper-dots', 'paper-grid', 'paper-blueprint', 'paper-dmg', 'paper-synthwave', 'paper-gold')
    root.classList.add(`paper-${state.paperStyle}`)
    root.classList.toggle('crt-scanlines', state.crtScanlines)
    root.classList.toggle('rainbow-titles', state.rainbowTitles && hasReward(state.clearedUnits.length, 'theme-gold'))
  }, [state.darkMode, state.paperStyle, state.crtScanlines, state.rainbowTitles, state.clearedUnits.length])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [state])

  const toggleTSO = useCallback(
    (courseCode: string, tsoId: string) => {
      const key = `${courseCode}:${tsoId}`
      const prev = stateRef.current
      const exists = prev.solvedTSOs.includes(key)
      const nextSolved = exists ? prev.solvedTSOs.filter((k) => k !== key) : [...prev.solvedTSOs, key]
      let updated: PersistedState = { ...prev, solvedTSOs: nextSolved }
      let celebration: UnitClearCelebration | null = null
      let newlyEarnedStickers: string[] = []

      if (!exists) {
        const nextSet = new Set(nextSolved)
        const course = THEORY_COURSES.find((c) => c.code === courseCode)
        const unit = course?.units.find((u) => u.tsos.some((t) => t.id === tsoId))
        if (course && unit && unit.tsos.length > 0 && unit.tsos.every((t) => nextSet.has(`${course.code}:${t.id}`))) {
          const unitKey = `${course.code}:u${unit.number}`
          if (!prev.clearedUnits.includes(unitKey)) {
            const prevCount = prev.clearedUnits.length
            const nextCleared = [...prev.clearedUnits, unitKey]
            const nextCount = nextCleared.length
            const newRewards = UNIT_REWARDS.filter(
              (r) => r.unitsRequired > prevCount && r.unitsRequired <= nextCount,
            )

            // Auto-enable newly unlocked ambient toys so the user feels the upgrade immediately
            let chaiHat = updated.chaiHat
            let pixelTrail = updated.pixelTrail
            let shootingStars = updated.shootingStars
            let rainbowTitles = updated.rainbowTitles
            let discoGrid = updated.discoGrid
            if (newRewards.some((r) => r.id === 'chai-hats') && chaiHat === 'none') chaiHat = 'party'
            if (newRewards.some((r) => r.id === 'pixel-trail')) pixelTrail = true
            if (newRewards.some((r) => r.id === 'voxel-trophy')) shootingStars = true
            if (newRewards.some((r) => r.id === 'god-mode')) {
              discoGrid = true
              rainbowTitles = true
            }

            updated = {
              ...updated,
              clearedUnits: nextCleared,
              chaiHat,
              pixelTrail,
              shootingStars,
              rainbowTitles,
              discoGrid,
            }

            if (nextCount >= 1) newlyEarnedStickers.push('first-unit')
            const allCourseCleared = course.units.every((u) => nextCleared.includes(`${course.code}:u${u.number}`))
            let masterStickerLabel: string | undefined
            if (allCourseCleared) {
              const msId = COURSE_MASTER_STICKERS[course.code]
              if (msId) {
                newlyEarnedStickers.push(msId)
                masterStickerLabel = STICKER_CATALOG.find((s) => s.id === msId)?.label
              }
            }

            celebration = {
              unitKey,
              courseCode: course.code,
              courseName: course.shortName,
              unitNumber: unit.number,
              unitTitle: unit.title,
              accent: course.accent,
              clearedCount: nextCount,
              newRewards,
              masterStickerLabel,
              quip: UNIT_CLEAR_QUIPS[(nextCount - 1) % UNIT_CLEAR_QUIPS.length],
              nextReward: getNextReward(nextCount),
              coinMultiplier: getCoinMultiplier(nextCount),
            }
          }
        }
      }

      stateRef.current = updated
      setState(updated)

      if (!exists) {
        if (nextSolved.length >= 1) unlockSticker('first-tso')
        if (nextSolved.length >= 25) unlockSticker('grinder-25')
        for (const sid of newlyEarnedStickers) unlockSticker(sid)

        if (celebration) {
          const cel = celebration
          pokeBuddy('hyped', `STAGE CLEAR!! Unit ${cel.unitNumber} crushed! (${cel.clearedCount}/25)`)
          window.setTimeout(() => {
            sfx.unitClear()
            firePartyConfetti(true)
            setRecentUnitClear(cel)
          }, 220)
        } else {
          pokeBuddy('hyped', HYPE_LINES[nextSolved.length % HYPE_LINES.length])
        }

        if (MILESTONES[nextSolved.length]) {
          const m = MILESTONES[nextSolved.length]
          window.setTimeout(() => {
            if (!celebration) sfx.fanfare()
            pushToast(m.title, m.body, m.accent)
          }, 180)
        }
      }
      return !exists
    },
    [pushToast, pokeBuddy, unlockSticker],
  )

  const toggleConcept = useCallback(
    (courseCode: string, topicCode: string) => {
      const key = `${courseCode}:${topicCode}`
      const cur = stateRef.current.masteredConcepts
      const exists = cur.includes(key)
      const next = exists ? cur.filter((k) => k !== key) : [...cur, key]
      const updated = { ...stateRef.current, masteredConcepts: next }
      stateRef.current = updated
      setState(updated)
      if (!exists) pokeBuddy('smug', `Brain updated with ${topicCode}!`)
      return !exists
    },
    [pokeBuddy],
  )

  const toggleLab = useCallback(
    (courseCode: string, leId: string) => {
      const key = `${courseCode}:${leId}`
      const cur = stateRef.current.signedLabs
      const exists = cur.includes(key)
      const next = exists ? cur.filter((k) => k !== key) : [...cur, key]
      const updated = { ...stateRef.current, signedLabs: next }
      stateRef.current = updated
      setState(updated)
      if (!exists) {
        pokeBuddy('hyped', `${leId} signed! Zero burnt fuses!`)
        unlockSticker('lab-rat')
      }
      return !exists
    },
    [pokeBuddy, unlockSticker],
  )

  const recordQuiz = useCallback((courseCode: string, unitNum: number, pct: number) => {
    const key = `${courseCode}:u${unitNum}`
    setState((prev) => ({
      ...prev,
      quizBest: { ...prev.quizBest, [key]: Math.max(prev.quizBest[key] ?? 0, pct) },
    }))
  }, [])

  const recordVivaBest = useCallback(
    (score: number) => {
      if (score >= 50) unlockSticker('viva-survivor')
      setState((prev) => ({ ...prev, vivaBest: Math.max(prev.vivaBest, score) }))
    },
    [unlockSticker],
  )

  const recordBinaryBest = useCallback(
    (score: number) => {
      if (score >= 5) unlockSticker('bit-wizard')
      setState((prev) => ({ ...prev, binaryBest: Math.max(prev.binaryBest, score) }))
    },
    [unlockSticker],
  )

  const bumpChai = useCallback(() => {
    const count = stateRef.current.chaiClicks + 1
    const updated = { ...stateRef.current, chaiClicks: count }
    stateRef.current = updated
    setState(updated)
    if (count >= 3) unlockSticker('chai-addict')
    return count
  }, [unlockSticker])

  const addIslandCoins = useCallback((delta: number) => {
    const next = stateRef.current.islandCoins + delta
    const updated = { ...stateRef.current, islandCoins: next }
    stateRef.current = updated
    setState(updated)
    return next
  }, [])

  const launchPartyCannon = useCallback(() => {
    sfx.fanfare()
    firePartyConfetti(false)
    pokeBuddy('hyped', 'WOOO!! Pocket confetti cannon deployed!!')
  }, [pokeBuddy])

  const launchCoinRain = useCallback(() => {
    sfx.coinRain()
    triggerCoinRain(38)
    pokeBuddy('smug', 'It’s raining 8-bit gold! (Still can’t bribe Dr. Verma.)')
  }, [pokeBuddy])

  const setDarkMode = useCallback(
    (darkMode: boolean) => {
      setState((p) => ({ ...p, darkMode }))
      if (darkMode) unlockSticker('night-owl')
    },
    [unlockSticker],
  )

  const setPowMode = useCallback(
    (powMode: boolean) => {
      setState((p) => ({ ...p, powMode }))
      if (powMode) unlockSticker('pow-fan')
    },
    [unlockSticker],
  )

  const resetProgress = useCallback(() => {
    setRecentUnitClear(null)
    setState((prev) => ({
      ...DEFAULT_STATE,
      darkMode: prev.darkMode,
      paperStyle: prev.paperStyle === 'synthwave' || prev.paperStyle === 'gold' ? 'dots' : prev.paperStyle,
      crtScanlines: prev.crtScanlines,
      showBuddy: prev.showBuddy,
      muted: prev.muted,
      volume: prev.volume,
      soundPack: prev.soundPack,
    }))
  }, [])

  const solvedSet = useMemo(() => new Set(state.solvedTSOs), [state.solvedTSOs])
  const conceptSet = useMemo(() => new Set(state.masteredConcepts), [state.masteredConcepts])
  const labSet = useMemo(() => new Set(state.signedLabs), [state.signedLabs])
  const clearedEverSet = useMemo(() => new Set(state.clearedUnits), [state.clearedUnits])
  const liveCompletedUnits = useMemo(() => computeLiveCompletedUnits(solvedSet), [solvedSet])
  const liveCompletedSet = useMemo(() => new Set(liveCompletedUnits), [liveCompletedUnits])

  const { rank, nextRank } = useMemo(() => {
    const n = state.solvedTSOs.length
    let idx = 0
    for (let i = 0; i < RANKS.length; i++) {
      if (n >= RANKS[i].min) idx = i
    }
    return { rank: RANKS[idx], nextRank: RANKS[idx + 1] ?? null }
  }, [state.solvedTSOs.length])

  const xp =
    state.solvedTSOs.length * 100 +
    state.clearedUnits.length * UNIT_CLEAR_XP +
    state.signedLabs.length * 75 +
    state.masteredConcepts.length * 25 +
    state.vivaBest +
    state.binaryBest * 20

  const value: StoreContextValue = {
    ...state,
    panicMode,
    setPanicMode,
    toggleTSO,
    isTSOSolved: (c, id) => solvedSet.has(`${c}:${id}`),
    toggleConcept,
    isConceptMastered: (c, id) => conceptSet.has(`${c}:${id}`),
    toggleLab,
    isLabSigned: (c, id) => labSet.has(`${c}:${id}`),
    liveCompletedUnits,
    isUnitCompleted: (c, n) => liveCompletedSet.has(`${c}:u${n}`),
    isUnitEverCleared: (c, n) => clearedEverSet.has(`${c}:u${n}`),
    hasUnlockedReward: (id) => hasReward(state.clearedUnits.length, id),
    recentUnitClear,
    dismissUnitClear,
    recordQuiz,
    recordVivaBest,
    recordBinaryBest,
    setDarkMode,
    setPaperStyle: (paperStyle) => setState((p) => ({ ...p, paperStyle })),
    setCrtScanlines: (crtScanlines) => setState((p) => ({ ...p, crtScanlines })),
    setPowMode,
    setShowBuddy: (showBuddy) => setState((p) => ({ ...p, showBuddy })),
    setChaiHat: (chaiHat) => setState((p) => ({ ...p, chaiHat })),
    setPixelTrail: (pixelTrail) => setState((p) => ({ ...p, pixelTrail })),
    setShootingStars: (shootingStars) => setState((p) => ({ ...p, shootingStars })),
    setRainbowTitles: (rainbowTitles) => setState((p) => ({ ...p, rainbowTitles })),
    setDiscoGrid: (discoGrid) => setState((p) => ({ ...p, discoGrid })),
    addIslandCoins,
    launchPartyCannon,
    launchCoinRain,
    setMuted: (muted) => setState((p) => ({ ...p, muted })),
    setVolume: (volume) => setState((p) => ({ ...p, volume })),
    setSoundPack: (soundPack) => setState((p) => ({ ...p, soundPack })),
    bumpChai,
    unlockSticker,
    setPlacedStickers: (placedStickers) => setState((p) => ({ ...p, placedStickers })),
    resetProgress,
    xp,
    rank,
    nextRank,
    toasts,
    pushToast,
    dismissToast,
    buddyBubble,
    pokeBuddy,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
