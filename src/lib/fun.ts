import confetti from 'canvas-confetti'

export interface ComicPopEvent {
  id: number
  x: number
  y: number
  word: string
  bg: string
  rot: number
}

const DEFAULT_WORDS = ['POW!', 'ZAP!', 'CRIT!', 'BAM!', 'K.O.!', 'BOOM!', '1-UP!', 'NICE!', 'WHAM!', 'GG!']
const STAMP_WORDS = ['+100 XP!', 'CLEAR!', '1-UP!', 'CRIT HIT!', 'S-RANK!', 'LVL UP!']
const COLORS = ['#FFE14D', '#FF4D9D', '#4DFF88', '#47D1FF', '#FF6B2B', '#2CE6B8', '#C084FC']

type Listener = (ev: ComicPopEvent) => void
const listeners = new Set<Listener>()
let nextId = 1

export function subscribeComicPop(fn: Listener) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export function spawnComicPop(
  x: number,
  y: number,
  opts?: { word?: string; bg?: string; stamp?: boolean },
) {
  const pool = opts?.stamp ? STAMP_WORDS : DEFAULT_WORDS
  const ev: ComicPopEvent = {
    id: nextId++,
    x,
    y,
    word: opts?.word ?? pool[Math.floor(Math.random() * pool.length)],
    bg: opts?.bg ?? COLORS[Math.floor(Math.random() * COLORS.length)],
    rot: Math.round((Math.random() - 0.5) * 18),
  }
  listeners.forEach((fn) => fn(ev))
}

export interface FunFxEvent {
  type: 'coin-rain'
  count?: number
}

type FxListener = (ev: FunFxEvent) => void
const fxListeners = new Set<FxListener>()

export function subscribeFunFx(fn: FxListener) {
  fxListeners.add(fn)
  return () => {
    fxListeners.delete(fn)
  }
}

export function triggerCoinRain(count = 34) {
  fxListeners.forEach((fn) => fn({ type: 'coin-rain', count }))
}

export function firePartyConfetti(big = false) {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return
  }
  const opts = {
    shapes: ['square' as const],
    colors: COLORS,
    scalar: big ? 1.05 : 0.9,
  }
  confetti({ ...opts, particleCount: big ? 65 : 42, angle: 60, spread: 68, origin: { x: 0.04, y: 0.78 } })
  confetti({ ...opts, particleCount: big ? 65 : 42, angle: 120, spread: 68, origin: { x: 0.96, y: 0.78 } })
  if (big) {
    window.setTimeout(() => {
      confetti({ ...opts, particleCount: 55, spread: 100, origin: { x: 0.5, y: 0.55 } })
    }, 190)
  }
}
