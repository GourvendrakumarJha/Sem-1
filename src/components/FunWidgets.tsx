import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Crown, Grid3X3, Lock, Minus, Monitor, Palette, PartyPopper, Sparkles, Stars, X, Zap } from 'lucide-react'
import { subscribeComicPop, spawnComicPop, type ComicPopEvent } from '../lib/fun'
import { useStore, type BuddyMood, type PaperStyle } from '../lib/store'
import { CHAI_FORTUNES, type StickerDef } from '../data/meta'
import { CHAI_HATS, type ChaiHat } from '../data/rewards'
import { sfx } from '../lib/sound'

/** Full-screen non-blocking layer that renders tilted comic starbursts on click/stamp */
export function ComicPopLayer() {
  const { powMode } = useStore()
  const [pops, setPops] = useState<ComicPopEvent[]>([])
  const lastPowRef = useRef(0)

  useEffect(() => {
    return subscribeComicPop((ev) => {
      setPops((prev) => [...prev.slice(-10), ev])
      window.setTimeout(() => {
        setPops((prev) => prev.filter((p) => p.id !== ev.id))
      }, 720)
    })
  }, [])

  useEffect(() => {
    if (!powMode) return
    const onDown = (e: PointerEvent) => {
      const now = performance.now()
      if (now - lastPowRef.current < 160) return
      // Skip dragging range sliders or typing in inputs
      if (e.target instanceof HTMLInputElement && (e.target.type === 'range' || e.target.type === 'text')) return
      lastPowRef.current = now
      sfx.pow()
      spawnComicPop(e.clientX, e.clientY)
    }
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onDown)
  }, [powMode])

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden no-print" aria-hidden="true">
      <AnimatePresence>
        {pops.map((p) => (
          <div
            key={p.id}
            style={{ left: p.x, top: p.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              initial={{ scale: 0.25, opacity: 0, y: 8, rotate: p.rot - 14 }}
              animate={{ scale: 1.05, opacity: 1, y: -26, rotate: p.rot }}
              exit={{ scale: 1.25, opacity: 0, y: -54 }}
              transition={{ type: 'spring', stiffness: 520, damping: 22 }}
            >
              <div
                className="relative font-poster text-[10px] sm:text-xs uppercase tracking-wider text-[#18122b] border-[3px] border-[#18122b] px-3 py-1.5 whitespace-nowrap"
                style={{
                  backgroundColor: p.bg,
                  boxShadow:
                    'inset 2px 2px 0 rgba(255,255,255,0.65), inset -2px -2px 0 rgba(0,0,0,0.22), 2px 2px 0 #18122b, 4px 4px 0 #18122b, 6px 6px 0 rgba(24,18,43,0.55)',
                }}
              >
                {p.word}
              </div>
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

const BUDDY_POKE_LINES = [
  'Psst… try pressing ↑↑↓↓←→←→BA on your keyboard!',
  'Fun fact: Matrices are just spreadsheets with anxiety.',
  'Stop scrolling & stamp ONE TSO. I dare you.',
  'Did you check the Viva Boss Fight in the Arcade yet?',
  'Your attendance is praying for you right now.',
  'Remember to un-comment `return 0;` before submission!',
  'Two sips of chai = +15% eigenvalue intuition (unverified).',
  'I’m literally made of SVG paths and I still know Ohm’s law!',
  'If an examiner asks "why?", say "for better efficiency" and nod.',
  'Go slap your unlocked stickers on the laptop lid in Arcade!',
]

/** Crisp 16x22 3D-shaded 8-bit pixel-art cutting-chai glass mascot with unlockable hats */
export function ChaiMonSvg({
  mood,
  shades,
  hat,
  talking = false,
  pointing = false,
  className = 'h-[72px] w-14 sm:h-[88px] sm:w-16',
}: {
  mood: BuddyMood | 'thinking' | 'warning'
  shades: boolean
  hat: ChaiHat
  talking?: boolean
  pointing?: boolean
  className?: string
}) {
  const [mouthFrame, setMouthFrame] = useState(0)
  useEffect(() => {
    if (!talking) {
      setMouthFrame(0)
      return
    }
    const id = window.setInterval(() => setMouthFrame((f) => (f + 1) % 3), 125)
    return () => window.clearInterval(id)
  }, [talking])

  const k = '#18122b'
  const isAlert = mood === 'panic' || mood === 'warning'
  const tea = isAlert ? '#ff6b2b' : '#d9822b'
  const teaDark = isAlert ? '#c93c00' : '#a65a14'
  return (
    <svg
      viewBox={pointing ? '0 -3 23 23' : '0 -2 16 22'}
      className={`pixel-art ${className} drop-shadow-[4px_4px_0_#18122b]`}
    >
      {/* Thinking sparkle bulb / Warning pixel badge */}
      {mood === 'thinking' && (
        <motion.g animate={{ y: [0, -1, 0], opacity: [0.75, 1, 0.75] }} transition={{ repeat: Infinity, duration: 1.1 }}>
          <rect x="0" y="0" width="2" height="2" fill="#ffe14d" />
          <rect x="1" y="-1" width="1" height="1" fill="#fffdf7" />
        </motion.g>
      )}
      {mood === 'warning' && (
        <motion.g animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 0.6 }}>
          <rect x="0" y="-1" width="3" height="5" fill="#ff3b30" />
          <rect x="1" y="0" width="1" height="2" fill="#fffdf7" />
          <rect x="1" y="3" width="1" height="1" fill="#fffdf7" />
        </motion.g>
      )}
      {/* Animated square pixel steam (only when hatless) */}
      {hat === 'none' && (
        <>
          <motion.rect
            x="4" y="2" width="2" height="2" fill="currentColor"
            animate={{ y: [3, 0, 3], opacity: [0.3, 0.95, 0.3] }}
            transition={{ repeat: Infinity, duration: mood === 'panic' ? 0.45 : 1.4 }}
          />
          <motion.rect
            x="8" y="1" width="2" height="2" fill="currentColor"
            animate={{ y: [2, 0, 2], opacity: [0.95, 0.3, 0.95] }}
            transition={{ repeat: Infinity, duration: mood === 'panic' ? 0.4 : 1.2, delay: 0.2 }}
          />
          <motion.rect
            x="11" y="2" width="2" height="2" fill="currentColor"
            animate={{ y: [3, 1, 3], opacity: [0.4, 0.9, 0.4] }}
            transition={{ repeat: Infinity, duration: mood === 'panic' ? 0.5 : 1.5, delay: 0.35 }}
          />
        </>
      )}
      {/* Unlockable pixel-art hats */}
      {hat === 'party' && (
        <>
          <rect x="7" y="-1" width="2" height="1" fill="#ffe14d" />
          <rect x="6" y="0" width="4" height="1" fill={k} />
          <rect x="5" y="1" width="6" height="2" fill={k} />
          <rect x="4" y="3" width="8" height="2" fill={k} />
          <rect x="7" y="0" width="2" height="1" fill="#ff4d9d" />
          <rect x="6" y="1" width="4" height="1" fill="#47d1ff" />
          <rect x="6" y="2" width="4" height="1" fill="#ff4d9d" />
          <rect x="5" y="3" width="6" height="1" fill="#ffe14d" />
          <rect x="5" y="4" width="6" height="1" fill="#4dff88" />
        </>
      )}
      {hat === 'grad' && (
        <>
          <rect x="1" y="1" width="14" height="2" fill={k} />
          <rect x="2" y="1" width="12" height="1" fill="#2b2154" />
          <rect x="4" y="3" width="8" height="2" fill={k} />
          <rect x="5" y="3" width="6" height="2" fill="#3a2f6b" />
          <rect x="13" y="2" width="1" height="4" fill="#ffe14d" />
          <rect x="12" y="5" width="2" height="1" fill="#ff9f1c" />
        </>
      )}
      {hat === 'wizard' && (
        <>
          <rect x="8" y="-2" width="3" height="2" fill={k} />
          <rect x="6" y="0" width="5" height="2" fill={k} />
          <rect x="4" y="2" width="8" height="2" fill={k} />
          <rect x="1" y="3" width="14" height="2" fill={k} />
          <rect x="8" y="-1" width="2" height="1" fill="#8b5cf6" />
          <rect x="7" y="0" width="3" height="2" fill="#a855f7" />
          <rect x="5" y="2" width="6" height="1" fill="#7c3aed" />
          <rect x="2" y="4" width="12" height="1" fill="#8b5cf6" />
          <rect x="7" y="1" width="1" height="1" fill="#ffe14d" />
          <rect x="9" y="3" width="1" height="1" fill="#ffe14d" />
        </>
      )}
      {hat === 'crown' && (
        <>
          <rect x="2" y="1" width="2" height="4" fill={k} />
          <rect x="7" y="0" width="2" height="5" fill={k} />
          <rect x="12" y="1" width="2" height="4" fill={k} />
          <rect x="2" y="2" width="12" height="3" fill={k} />
          <rect x="3" y="2" width="1" height="2" fill="#ffe14d" />
          <rect x="7" y="1" width="2" height="3" fill="#ffe14d" />
          <rect x="12" y="2" width="1" height="2" fill="#ffe14d" />
          <rect x="3" y="3" width="10" height="1" fill="#ffd426" />
          <rect x="4" y="3" width="1" height="1" fill="#ff3b30" />
          <rect x="7" y="3" width="2" height="1" fill="#38f6ff" />
          <rect x="11" y="3" width="1" height="1" fill="#4dff88" />
        </>
      )}
      {hat === 'halo' && (
        <motion.g
          animate={{ y: [0, -1.2, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <rect x="3" y="0" width="10" height="3" fill={k} />
          <rect x="4" y="0" width="8" height="1" fill="#fff066" />
          <rect x="4" y="1" width="8" height="1" fill="#ffe14d" />
          <rect x="5" y="1" width="6" height="1" fill="#4dff88" />
        </motion.g>
      )}
      {/* Rim */}
      <rect x="2" y="5" width="12" height="2" fill={k} />
      <rect x="3" y="5" width="10" height="1" fill="#ffe14d" />
      <rect x="3" y="6" width="10" height="1" fill="#d9a404" />
      {/* Glass outline */}
      <rect x="2" y="7" width="12" height="10" fill={k} />
      <rect x="3" y="17" width="10" height="2" fill={k} />
      {/* Glass interior */}
      <rect x="3" y="7" width="10" height="2" fill="#fffdf7" />
      <rect x="11" y="7" width="2" height="2" fill="#d6cfbf" />
      {/* Tea fill with 3D right shadow & left highlight */}
      <rect x="3" y="9" width="10" height="8" fill={tea} />
      <rect x="4" y="17" width="8" height="1" fill={teaDark} />
      <rect x="11" y="9" width="2" height="8" fill={teaDark} />
      <rect x="3" y="9" width="1" height="8" fill="#f0a854" />
      {/* Panic red pixel headband */}
      {mood === 'panic' && (
        <>
          <rect x="2" y="8" width="12" height="2" fill="#ff3b30" />
          <rect x="14" y="7" width="2" height="2" fill="#ff3b30" />
          <rect x="14" y="9" width="1" height="1" fill="#b8140d" />
          <rect x="12" y="10" width="1" height="2" fill="#47d1ff" />
        </>
      )}
      {/* Eyes */}
      {shades && mood !== 'panic' ? (
        <>
          <rect x="3" y="11" width="4" height="2" fill={k} />
          <rect x="9" y="11" width="4" height="2" fill={k} />
          <rect x="7" y="11" width="2" height="1" fill={k} />
          <rect x="4" y="11" width="2" height="1" fill="#4dff88" />
          <rect x="10" y="11" width="2" height="1" fill="#4dff88" />
        </>
      ) : mood === 'hyped' ? (
        <>
          <rect x="4" y="11" width="2" height="1" fill="#ffe14d" />
          <rect x="5" y="10" width="1" height="3" fill="#ffe14d" />
          <rect x="10" y="11" width="2" height="1" fill="#ffe14d" />
          <rect x="10" y="10" width="1" height="3" fill="#ffe14d" />
        </>
      ) : mood === 'panic' ? (
        <>
          <rect x="4" y="11" width="2" height="2" fill="#fffdf7" />
          <rect x="5" y="11" width="1" height="1" fill={k} />
          <rect x="10" y="11" width="2" height="2" fill="#fffdf7" />
          <rect x="10" y="11" width="1" height="1" fill={k} />
        </>
      ) : (
        <>
          <rect x="5" y="11" width="1" height="2" fill={k} />
          <rect x="10" y="11" width="1" height="2" fill={k} />
          <rect x="5" y="11" width="1" height="1" fill={mood === 'smug' ? k : '#fffdf7'} opacity="0.7" />
        </>
      )}
      {/* Cheeks */}
      <rect x="3" y="13" width="2" height="1" fill="#ff4d9d" />
      <rect x="11" y="13" width="2" height="1" fill="#ff4d9d" />
      {/* Mouth */}
      {talking ? (
        mouthFrame === 0 ? (
          <rect x="6" y="14" width="4" height="1" fill={k} />
        ) : mouthFrame === 1 ? (
          <>
            <rect x="6" y="14" width="4" height="2" fill={k} />
            <rect x="7" y="15" width="2" height="1" fill="#ff4d9d" />
          </>
        ) : (
          <>
            <rect x="7" y="13" width="2" height="3" fill={k} />
            <rect x="7" y="15" width="2" height="1" fill="#ff4d9d" />
          </>
        )
      ) : isAlert ? (
        <rect x="7" y="14" width="2" height="2" fill={k} />
      ) : mood === 'hyped' ? (
        <>
          <rect x="6" y="14" width="4" height="2" fill={k} />
          <rect x="7" y="14" width="2" height="1" fill="#ff4d9d" />
        </>
      ) : (
        <rect x="6" y="14" width="4" height="1" fill={k} />
      )}
      {/* Pixel wooden chalk pointer stick (teacher mode) */}
      {pointing && (
        <motion.g
          style={{ transformOrigin: '14px 13px' }}
          animate={talking ? { rotate: [-6, 8, -4, 6, -6] } : { rotate: [0, 3, 0] }}
          transition={{ repeat: Infinity, duration: talking ? 1.0 : 2.2 }}
        >
          <rect x="14" y="12" width="2" height="1" fill={k} />
          <rect x="15" y="11" width="2" height="1" fill="#f5d08a" />
          <rect x="16" y="10" width="2" height="1" fill="#f5d08a" />
          <rect x="17" y="9" width="2" height="1" fill="#e0a94c" />
          <rect x="18" y="8" width="2" height="1" fill="#f5d08a" />
          <rect x="19" y="7" width="2" height="1" fill="#ff4d9d" />
          <rect x="20" y="6" width="2" height="1" fill="#ffe14d" />
        </motion.g>
      )}
    </svg>
  )
}

export function ChaiBuddy({ timerOpen }: { timerOpen: boolean }) {
  const { showBuddy, setShowBuddy, buddyBubble, pokeBuddy, panicMode, darkMode, paperStyle, bumpChai, chaiHat, clearedUnits } = useStore()
  const [hopKey, setHopKey] = useState(0)
  const pokeCountRef = useRef(0)

  const hatDef = CHAI_HATS.find((h) => h.id === chaiHat)
  const activeHat: ChaiHat = hatDef && clearedUnits.length >= hatDef.unitsRequired ? chaiHat : 'none'

  if (!showBuddy) {
    return (
      <button
        type="button"
        onClick={() => { sfx.boing(); setShowBuddy(true); pokeBuddy('hyped', 'I’m back! Did you miss me?') }}
        className={`fixed right-4 z-30 zine-pill ink-on-bright bg-[#FFD426] px-2.5 py-1 text-[10px] shadow-[3px_3px_0_var(--shadow-ink)] no-print ${
          timerOpen ? 'bottom-[320px] md:bottom-[260px]' : 'bottom-[4.5rem] md:bottom-4'
        }`}
        title="Summon Chai-mon study buddy"
      >
        + CHAI-MON
      </button>
    )
  }

  const mood: BuddyMood = panicMode ? 'panic' : buddyBubble?.mood ?? 'chill'
  const shades = (darkMode && paperStyle !== 'dmg' && paperStyle !== 'gold') || paperStyle === 'blueprint' || paperStyle === 'synthwave'

  const handlePoke = (e: React.MouseEvent<HTMLButtonElement>) => {
    const n = bumpChai()
    pokeCountRef.current += 1
    setHopKey((k) => k + 1)
    const rect = e.currentTarget.getBoundingClientRect()
    if (pokeCountRef.current % 3 === 0) {
      sfx.boing()
      spawnComicPop(rect.left + rect.width / 2, rect.top, { word: 'SLURP!', bg: '#FFD426' })
    } else {
      sfx.chai()
    }
    const pool = [...BUDDY_POKE_LINES, ...CHAI_FORTUNES]
    pokeBuddy(pokeCountRef.current % 2 === 0 ? 'smug' : 'hyped', pool[(n - 1) % pool.length])
  }

  return (
    <div
      className={`fixed right-3 sm:right-5 z-30 flex flex-col items-end gap-1.5 no-print transition-all duration-300 ${
        timerOpen ? 'bottom-[324px] md:bottom-[264px]' : 'bottom-[4.25rem] md:bottom-4'
      }`}
    >
      <AnimatePresence>
        {buddyBubble && (
          <motion.div
            key={buddyBubble.id}
            initial={{ opacity: 0, y: 10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 440, damping: 24 }}
            className="relative max-w-[230px] zine-card-sm bg-[var(--bg-paper)] px-3 py-2 text-xs font-medium leading-snug"
          >
            <span className="font-mono-zine text-[9px] font-bold uppercase text-[#FF6B2B] block mb-0.5">
              CHAI-MON:
            </span>
            {buddyBubble.line}
            <div className="absolute -bottom-2 right-5 h-3 w-3 rotate-45 border-b-2 border-r-2 border-[var(--border-ink)] bg-[var(--bg-paper)]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="group relative flex items-end">
        <button
          type="button"
          onClick={() => { sfx.click(); setShowBuddy(false) }}
          className="absolute -left-2 -top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--border-ink)] bg-[var(--bg-paper)] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
          aria-label="Hide Chai-mon buddy"
          title="Hide Chai-mon"
        >
          <Minus className="h-3 w-3" />
        </button>

        <motion.button
          key={hopKey}
          type="button"
          onClick={handlePoke}
          whileHover={{ scale: 1.09, rotate: -5 }}
          whileTap={{ scale: 0.9, rotate: 6 }}
          initial={hopKey > 0 ? { y: -14, rotate: 8 } : false}
          animate={panicMode ? { y: [0, -5, 0], rotate: [-3, 3, -3] } : { y: 0, rotate: 0 }}
          transition={panicMode ? { repeat: Infinity, duration: 0.35 } : { type: 'spring', stiffness: 500, damping: 18 }}
          className="cursor-pointer bg-transparent p-0 text-[var(--ink)]"
          aria-label="Poke Chai-mon for a study tip or joke"
          title="Poke Chai-mon!"
        >
          <ChaiMonSvg mood={mood} shades={shades} hat={activeHat} />
        </motion.button>
      </div>
    </div>
  )
}

const PAPERS: { id: PaperStyle; label: string; desc: string; unitsRequired: number }[] = [
  { id: 'dots', label: 'Overworld', desc: 'Sky & 3D floor', unitsRequired: 0 },
  { id: 'grid', label: 'Tile Grid', desc: 'Retro dungeon', unitsRequired: 0 },
  { id: 'blueprint', label: 'Blueprint', desc: '1985 CAD 3D', unitsRequired: 0 },
  { id: 'dmg', label: 'Game Boy', desc: '4-shade olive', unitsRequired: 0 },
  { id: 'synthwave', label: 'Synthwave', desc: '1984 neon sun', unitsRequired: 4 },
  { id: 'gold', label: 'Gold Cart', desc: 'Legendary NES', unitsRequired: 18 },
]

export function VibePopover({ open, onClose }: { open: boolean; onClose: () => void }) {
  const {
    paperStyle,
    setPaperStyle,
    crtScanlines,
    setCrtScanlines,
    powMode,
    setPowMode,
    showBuddy,
    setShowBuddy,
    panicMode,
    setPanicMode,
    pokeBuddy,
    clearedUnits,
    chaiHat,
    setChaiHat,
    pixelTrail,
    setPixelTrail,
    shootingStars,
    setShootingStars,
    rainbowTitles,
    setRainbowTitles,
    discoGrid,
    setDiscoGrid,
    hasUnlockedReward,
    launchPartyCannon,
  } = useStore()
  const clearedCount = clearedUnits.length
  const canHats = hasUnlockedReward('chai-hats')
  const canTrail = hasUnlockedReward('pixel-trail')
  const canParty = hasUnlockedReward('confetti-cannon')
  const canStars = hasUnlockedReward('voxel-trophy')
  const canRainbow = hasUnlockedReward('theme-gold')
  const canDisco = hasUnlockedReward('god-mode')

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute right-0 top-12 z-50 w-72 max-h-[calc(100vh-5rem)] overflow-y-auto zine-card p-3.5 no-print"
          initial={{ y: -8, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -8, opacity: 0, scale: 0.96 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5" /> 3D 8-Bit Vibes
            </span>
            <button type="button" onClick={onClose} className="rounded p-0.5 hover:bg-[var(--bg-subtle)]" aria-label="Close">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-2.5">
            <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-1 flex items-center gap-1">
              <Grid3X3 className="h-3 w-3" /> World Theme
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {PAPERS.map((p) => {
                const locked = clearedCount < p.unitsRequired
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={locked}
                    onClick={() => { sfx.tick(); setPaperStyle(p.id) }}
                    className={`border-2 border-[var(--border-ink)] px-2 py-1.5 text-left text-[11px] ${
                      locked
                        ? 'bg-[var(--bg-inset)] opacity-55 cursor-not-allowed'
                        : paperStyle === p.id
                          ? 'bg-[#FFD426] ink-on-bright font-bold'
                          : 'bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div className="leading-tight flex items-center justify-between gap-1">
                      <span>{p.label}</span>
                      {locked && <Lock className="h-3 w-3 shrink-0" />}
                    </div>
                    <div className="text-[9px] opacity-75">
                      {locked ? `Clear ${p.unitsRequired} units` : p.desc}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Unlockable Chai-mon Hats */}
          <div className="mt-3">
            <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)] mb-1 flex items-center justify-between">
              <span className="inline-flex items-center gap-1"><Crown className="h-3 w-3" /> Chai-mon Hat</span>
              <span>{clearedCount}/25u</span>
            </div>
            {canHats ? (
              <div className="grid grid-cols-3 gap-1">
                {CHAI_HATS.map((h) => {
                  const locked = clearedCount < h.unitsRequired
                  return (
                    <button
                      key={h.id}
                      type="button"
                      disabled={locked}
                      onClick={() => { sfx.pop(); setChaiHat(h.id) }}
                      className={`border-2 border-[var(--border-ink)] px-1.5 py-1 text-[9px] font-mono-zine font-bold truncate ${
                        locked
                          ? 'bg-[var(--bg-inset)] opacity-50 cursor-not-allowed'
                          : chaiHat === h.id
                            ? 'bg-[#FF4D9D] ink-on-bright'
                            : 'bg-[var(--bg-subtle)]'
                      }`}
                      title={locked ? `Clear ${h.unitsRequired} units to unlock` : h.label}
                    >
                      {locked ? `🔒${h.unitsRequired}u` : h.label.split(' ')[0]}
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="border-2 border-dashed border-[var(--border-ink)]/40 bg-[var(--bg-inset)] px-2 py-1 text-[10px] text-[var(--ink-soft)] flex items-center gap-1.5">
                <Lock className="h-3 w-3 shrink-0" /> Clear 1 unit to unlock hats!
              </div>
            )}
          </div>

          <div className="mt-3 space-y-1.5">
            <button
              type="button"
              onClick={() => { sfx.toggle(!crtScanlines); setCrtScanlines(!crtScanlines) }}
              className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                crtScanlines ? 'bg-[#47D1FF] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><Monitor className="h-3.5 w-3.5" /> CRT Scanlines</span>
              <span className="font-mono-zine text-[10px]">{crtScanlines ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              disabled={!canTrail}
              onClick={() => { sfx.toggle(!pixelTrail); setPixelTrail(!pixelTrail) }}
              className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                !canTrail
                  ? 'bg-[var(--bg-inset)] opacity-55 cursor-not-allowed'
                  : pixelTrail
                    ? 'bg-[#C084FC] ink-on-bright'
                    : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Pixel Cursor Trail</span>
              <span className="font-mono-zine text-[10px]">{!canTrail ? '🔒 2u' : pixelTrail ? 'ON' : 'OFF'}</span>
            </button>

            {canStars && (
              <button
                type="button"
                onClick={() => { sfx.toggle(!shootingStars); setShootingStars(!shootingStars) }}
                className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                  shootingStars ? 'bg-[#2CE6B8] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5"><Stars className="h-3.5 w-3.5" /> Shooting Stars</span>
                <span className="font-mono-zine text-[10px]">{shootingStars ? 'ON' : 'OFF'}</span>
              </button>
            )}

            {canRainbow && (
              <button
                type="button"
                onClick={() => { sfx.toggle(!rainbowTitles); setRainbowTitles(!rainbowTitles) }}
                className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                  rainbowTitles ? 'bg-[#FFE14D] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Rainbow Titles</span>
                <span className="font-mono-zine text-[10px]">{rainbowTitles ? 'ON' : 'OFF'}</span>
              </button>
            )}

            {canDisco && (
              <button
                type="button"
                onClick={() => { sfx.toggle(!discoGrid); setDiscoGrid(!discoGrid) }}
                className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                  discoGrid ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5"><Grid3X3 className="h-3.5 w-3.5" /> Disco Floor Grid</span>
                <span className="font-mono-zine text-[10px]">{discoGrid ? 'ON' : 'OFF'}</span>
              </button>
            )}

            {canParty && (
              <button
                type="button"
                onClick={launchPartyCannon}
                className="flex w-full items-center justify-between border-2 border-[var(--border-ink)] bg-[#FFE14D] ink-on-bright px-2.5 py-1.5 text-xs font-bold"
              >
                <span className="inline-flex items-center gap-1.5"><PartyPopper className="h-3.5 w-3.5" /> Fire Confetti!</span>
                <span className="font-mono-zine text-[10px]">BOOM</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                const next = !powMode
                setPowMode(next)
                if (next) sfx.pow()
                else sfx.click()
              }}
              className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                powMode ? 'bg-[#FF4D9D] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5" /> POW! Click FX</span>
              <span className="font-mono-zine text-[10px]">{powMode ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => { sfx.toggle(!showBuddy); setShowBuddy(!showBuddy) }}
              className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                showBuddy ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Chai-mon Buddy</span>
              <span className="font-mono-zine text-[10px]">{showBuddy ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !panicMode
                setPanicMode(next)
                if (next) {
                  sfx.siren()
                  pokeBuddy('panic', 'EXAM IS TOMORROW!! GO GO GO!!')
                } else {
                  sfx.click()
                  pokeBuddy('chill', 'Phew… pulse back to 72 bpm.')
                }
              }}
              className={`flex w-full items-center justify-between border-2 border-[var(--border-ink)] px-2.5 py-1.5 text-xs font-bold ${
                panicMode ? 'bg-[#FF3B30] text-white' : 'bg-[var(--bg-subtle)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" /> 3 AM Panic Mode</span>
              <span className="font-mono-zine text-[10px]">{panicMode ? 'LIVE' : 'OFF'}</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function StickerChip({
  sticker,
  locked = false,
  selected = false,
  size = 'md',
}: {
  sticker: StickerDef
  locked?: boolean
  selected?: boolean
  size?: 'sm' | 'md'
}) {
  return (
    <div
      className={`inline-flex items-center justify-center border-[2.5px] font-mono-zine font-bold uppercase tracking-tight select-none transition-transform px-2.5 py-1.5 ${
        size === 'sm' ? 'text-[9px]' : 'text-[11px]'
      } ${
        locked
          ? 'border-dashed border-[var(--border-ink)]/40 bg-[var(--bg-inset)] text-[var(--ink-soft)] opacity-60'
          : 'border-[#18122b] text-[#18122b]'
      } ${selected ? 'ring-4 ring-[#FF4D9D] -translate-y-0.5' : ''}`}
      style={{
        backgroundColor: locked ? undefined : sticker.bg,
        boxShadow: locked
          ? undefined
          : 'inset 2px 2px 0 rgba(255,255,255,0.6), inset -2px -2px 0 rgba(0,0,0,0.22), 2px 2px 0 #18122b, 4px 4px 0 #18122b',
      }}
    >
      {locked ? '???' : `${sticker.shape === 'star' ? '★ ' : sticker.shape === 'bolt' ? '⚡ ' : ''}${sticker.label}`}
    </div>
  )
}
