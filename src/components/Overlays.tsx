import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  X,
  Coffee,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  CornerDownLeft,
} from 'lucide-react'
import { getSearchIndex, type SearchEntry } from '../data'
import { useStore } from '../lib/store'
import { sfx, type SoundPack } from '../lib/sound'

export function SearchModal({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean
  onClose: () => void
  onNavigate: (hash: string) => void
}) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const results = useMemo<SearchEntry[]>(() => {
    const idx = getSearchIndex()
    const q = query.trim().toLowerCase()
    if (!q) return idx.filter((e) => e.kind === 'course' || e.kind === 'tso').slice(0, 14)
    const terms = q.split(/\s+/).filter(Boolean)
    const scored: { entry: SearchEntry; score: number }[] = []
    for (const entry of idx) {
      if (!terms.every((t) => entry.haystack.includes(t))) continue
      const titleLow = entry.title.toLowerCase()
      let score = 1
      for (const t of terms) {
        if (titleLow.includes(t)) score += 4
        if (entry.courseCode.toLowerCase() === t) score += 6
      }
      if (entry.kind === 'course') score += 3
      if (entry.kind === 'tso') score += 2
      scored.push({ entry, score })
    }
    scored.sort((a, b) => b.score - a.score)
    return scored.slice(0, 30).map((s) => s.entry)
  }, [query])

  useEffect(() => {
    setCursor(0)
  }, [results.length, query])

  const pick = (entry: SearchEntry) => {
    sfx.pop()
    onNavigate(entry.targetHash)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-16 sm:pt-24 backdrop-blur-[2px] no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => { sfx.close(); onClose() }}
        >
          <motion.div
            className="zine-card w-full max-w-2xl overflow-hidden"
            initial={{ y: -24, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -16, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-4 py-3">
              <Search className="h-5 w-5 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') { sfx.close(); onClose() }
                  else if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    sfx.tick()
                    setCursor((c) => Math.min(Math.max(0, results.length - 1), c + 1))
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    sfx.tick()
                    setCursor((c) => Math.max(0, c - 1))
                  } else if (e.key === 'Enter' && results[cursor]) {
                    e.preventDefault()
                    pick(results[cursor])
                  }
                }}
                placeholder="Search 133 TSOs, topics, 45 labs… e.g. 'eigenvalues', 'TSO 2f', 'Zener', 'pointer'"
                className="w-full bg-transparent text-base font-medium outline-none placeholder:text-[var(--ink-soft)]"
              />
              <button
                type="button"
                onClick={() => { sfx.close(); onClose() }}
                className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-xs"
                aria-label="Close search"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y-2 divide-[var(--border-ink)]/15">
              {results.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="font-display text-lg font-bold">Nothing found in the survival zine!</p>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">
                    (If you typed “100105” or “100110”, both Introduction to AI and Constitution were kicked off the bus.)
                  </p>
                </div>
              ) : (
                results.map((entry, idx) => {
                  const active = idx === cursor
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={() => pick(entry)}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                        active ? 'bg-[var(--accent-pop)] text-[#141414]' : 'hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span
                        className="zine-pill ink-on-bright shrink-0 px-2 py-0.5 text-[10px] uppercase"
                        style={{ backgroundColor: entry.accent }}
                      >
                        {entry.kind}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-display text-sm font-bold">{entry.title}</div>
                        <div className={`truncate text-xs ${active ? 'text-[#141414]/80' : 'text-[var(--ink-soft)]'}`}>
                          {entry.subtitle}
                        </div>
                      </div>
                      {active && <CornerDownLeft className="h-4 w-4 shrink-0" />}
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-4 py-2 text-[11px] font-mono-zine text-[var(--ink-soft)]">
              <span>↑↓ navigate · ↵ jump</span>
              <span>{results.length} shown</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const PRESETS = [
  { label: '25m Focus', secs: 25 * 60 },
  { label: '10m Cram', secs: 10 * 60 },
  { label: '5m Chai', secs: 5 * 60 },
]

export function ChaiTimer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [total, setTotal] = useState(25 * 60)
  const [left, setLeft] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const { pushToast } = useStore()

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          sfx.fanfare()
          pushToast('CHAI TIMER DING!', 'Put the pen down! Hydrate, stretch, or pour another cutting chai.', '#FFD426')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, pushToast])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  const pct = total > 0 ? ((total - left) / total) * 100 : 0

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed bottom-[4.5rem] md:bottom-4 right-3 md:right-4 z-40 w-72 zine-card p-4 no-print"
          initial={{ y: 40, opacity: 0, rotate: 2 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-display text-sm font-extrabold">
              <Coffee className="h-4 w-4 text-[#FF6B2B]" />
              <span>CHAI-ODORO</span>
            </div>
            <button
              type="button"
              onClick={() => { sfx.close(); onClose() }}
              className="rounded p-1 hover:bg-[var(--bg-subtle)]"
              aria-label="Hide timer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2 flex items-baseline justify-center gap-1 rounded border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] py-3">
            <span className="font-mono-zine text-4xl font-bold tracking-wider">
              {mm}:{ss}
            </span>
          </div>

          <div className="mt-2 h-3.5 w-full overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
            <div className="pixel-xp h-full bg-[#4DFF88] transition-all duration-300" style={{ width: `${pct}%` }} />
          </div>

          <div className="mt-3 flex gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  sfx.tick()
                  setRunning(false)
                  setTotal(p.secs)
                  setLeft(p.secs)
                }}
                className={`flex-1 zine-pill px-1.5 py-1 text-[10px] ${
                  total === p.secs ? 'bg-[#FFD426] ink-on-bright' : 'bg-[var(--bg-paper)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                if (left === 0) setLeft(total)
                sfx.toggle(!running)
                setRunning((r) => !r)
              }}
              className="zine-btn ink-on-bright flex flex-1 items-center justify-center gap-1.5 bg-[#FF6B2B] px-3 py-1.5 text-sm"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? 'Pause' : 'Brew'}
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.click()
                setRunning(false)
                setLeft(total)
              }}
              className="zine-btn bg-[var(--bg-paper)] px-2.5 py-1.5"
              aria-label="Reset timer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const PACKS: { id: SoundPack; label: string; desc: string }[] = [
  { id: 'funky', label: 'Funky', desc: 'Snappy comic pops' },
  { id: 'arcade', label: 'Arcade', desc: 'Retro 8-bit bleeps' },
  { id: 'lofi', label: 'Lo-Fi', desc: 'Soft 3 AM clicks' },
]

export function SoundPopover({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { muted, setMuted, volume, setVolume, soundPack, setSoundPack } = useStore()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute right-0 top-12 z-50 w-64 zine-card p-3.5 no-print"
          initial={{ y: -8, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -8, opacity: 0, scale: 0.96 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-extrabold uppercase tracking-wide">Sound FX Deck</span>
            <button
              type="button"
              onClick={onClose}
              className="rounded p-0.5 hover:bg-[var(--bg-subtle)]"
              aria-label="Close audio menu"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              const next = !muted
              setMuted(next)
              if (!next) {
                sfx.configure({ muted: false })
                sfx.pop()
              }
            }}
            className={`mt-2.5 flex w-full items-center justify-center gap-2 zine-btn px-3 py-1.5 text-xs ${
              muted ? 'bg-[var(--bg-subtle)]' : 'bg-[#B8F229] ink-on-bright'
            }`}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {muted ? 'SFX Muted — Click to Unmute' : 'SFX Active (Web Audio)'}
          </button>

          <label className="mt-3 block text-[11px] font-mono-zine text-[var(--ink-soft)]">
            Volume: {Math.round(volume * 100)}%
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="mt-1 w-full accent-[#FF4D9D]"
            />
          </label>

          <div className="mt-2.5 space-y-1.5">
            {PACKS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSoundPack(p.id)
                  sfx.configure({ pack: p.id, muted: false })
                  if (muted) setMuted(false)
                  sfx.boing()
                }}
                className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-left text-xs ${
                  soundPack === p.id ? 'bg-[#FFD426] ink-on-bright font-bold' : 'bg-[var(--bg-subtle)]'
                }`}
              >
                <span>{p.label}</span>
                <span className="text-[10px] opacity-75">{p.desc}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => sfx.fanfare()}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 zine-pill bg-[var(--bg-paper)] py-1 text-[11px] hover:bg-[var(--bg-subtle)]"
          >
            <Sparkles className="h-3.5 w-3.5" /> Test Fanfare!
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ToastStack() {
  const { toasts, dismissToast } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-[4.5rem] md:bottom-4 left-3 md:left-4 z-50 flex max-w-sm flex-col gap-2 no-print">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ x: -60, opacity: 0, rotate: -3 }}
            animate={{ x: 0, opacity: 1, rotate: -0.6 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="pointer-events-auto zine-card-sm ink-on-bright flex items-start gap-2.5 p-3"
            style={{ backgroundColor: t.accent }}
          >
            <div className="flex-1">
              <div className="font-poster text-[10px] leading-snug uppercase tracking-wide">{t.title}</div>
              <div className="mt-0.5 text-xs font-medium leading-snug">{t.body}</div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="rounded p-0.5 hover:bg-black/10"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
