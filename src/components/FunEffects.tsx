import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Coins, PartyPopper, Sparkles, Trophy, X } from 'lucide-react'
import { subscribeFunFx } from '../lib/fun'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'
import { TOTAL_UNITS, UNIT_CLEAR_XP, type UnitRewardDef } from '../data/rewards'

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  life: number
  maxLife: number
  color: string
}

interface CoinParticle {
  x: number
  y: number
  vx: number
  vy: number
  phase: number
  bounces: number
}

const SPARK_COLORS = ['#FFE14D', '#FF4D9D', '#4DFF88', '#47D1FF', '#FF6B2B', '#C084FC']

/** Single lightweight fixed canvas for the unlockable Pixel Cursor Trail (2u) & Coin Rain (7u) */
export function PixelEffectsLayer() {
  const { pixelTrail, hasUnlockedReward } = useStore()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const trailOn = pixelTrail && hasUnlockedReward('pixel-trail')
  const trailOnRef = useRef(trailOn)
  trailOnRef.current = trailOn

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sparks: Spark[] = []
    const coins: CoinParticle[] = []
    let rafId: number | null = null
    let lastSpawn = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.08
        s.life -= 1
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        ctx.globalAlpha = Math.max(0, s.life / s.maxLife)
        ctx.fillStyle = '#18122b'
        ctx.fillRect(Math.round(s.x) + 1, Math.round(s.y) + 1, s.size, s.size)
        ctx.fillStyle = s.color
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size)
      }

      ctx.globalAlpha = 1
      for (let i = coins.length - 1; i >= 0; i--) {
        const c = coins[i]
        c.x += c.vx
        c.y += c.vy
        c.vy += 0.42
        c.phase += 0.24
        const floor = canvas.height - 18
        if (c.y >= floor && c.vy > 0) {
          c.y = floor
          c.vy = -c.vy * 0.56
          c.bounces += 1
        }
        if (c.bounces > 3 || c.y > canvas.height + 40) {
          coins.splice(i, 1)
          continue
        }
        const spinW = Math.max(4, Math.round(Math.abs(Math.cos(c.phase)) * 16))
        const cx = Math.round(c.x - spinW / 2)
        const cy = Math.round(c.y - 8)
        ctx.fillStyle = '#18122b'
        ctx.fillRect(cx - 2, cy - 2, spinW + 4, 20)
        ctx.fillStyle = '#FFE14D'
        ctx.fillRect(cx, cy, spinW, 16)
        if (spinW >= 10) {
          ctx.fillStyle = '#D9A404'
          ctx.fillRect(cx + Math.floor(spinW / 2) - 1, cy + 3, 2, 10)
        }
      }

      if (sparks.length > 0 || coins.length > 0) {
        rafId = window.requestAnimationFrame(step)
      } else {
        rafId = null
      }
    }

    const ensureLoop = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(step)
    }

    const onMove = (e: PointerEvent) => {
      if (!trailOnRef.current) return
      const now = performance.now()
      if (now - lastSpawn < 24) return
      lastSpawn = now
      sparks.push({
        x: e.clientX - 3 + (Math.random() - 0.5) * 6,
        y: e.clientY - 3 + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.4 - Math.random() * 0.9,
        size: Math.random() > 0.45 ? 6 : 8,
        life: 24,
        maxLife: 24,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      })
      if (sparks.length > 60) sparks.splice(0, sparks.length - 60)
      ensureLoop()
    }

    const unsub = subscribeFunFx((ev) => {
      if (ev.type === 'coin-rain') {
        const count = ev.count ?? 34
        for (let i = 0; i < count; i++) {
          coins.push({
            x: 24 + Math.random() * Math.max(80, canvas.width - 48),
            y: -20 - Math.random() * 260,
            vx: (Math.random() - 0.5) * 2.4,
            vy: 1 + Math.random() * 3.5,
            phase: Math.random() * Math.PI * 2,
            bounces: 0,
          })
        }
        ensureLoop()
      }
    })

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      unsub()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[55] no-print"
      aria-hidden="true"
    />
  )
}

/** Floating bottom-left pocket toy dock unlocked at 5 units (Confetti) & 7 units (Coin Rain) */
export function PartyDock() {
  const { hasUnlockedReward, launchPartyCannon, launchCoinRain } = useStore()
  const showParty = hasUnlockedReward('confetti-cannon')
  const showCoins = hasUnlockedReward('coin-fountain')
  if (!showParty && !showCoins) return null

  return (
    <div className="fixed bottom-[4.5rem] md:bottom-4 left-3 md:left-4 z-30 flex items-center gap-2 no-print">
      {showParty && (
        <button
          type="button"
          onClick={launchPartyCannon}
          className="zine-btn ink-on-bright bg-[#FFE14D] inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px]"
          title="Fire Pocket Confetti Cannon (Unlocked at 5 units)"
        >
          <PartyPopper className="h-3.5 w-3.5" /> PARTY!
        </button>
      )}
      {showCoins && (
        <button
          type="button"
          onClick={launchCoinRain}
          className="zine-btn ink-on-bright bg-[#47D1FF] inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px]"
          title="Shower 8-Bit Coins (Unlocked at 7 units)"
        >
          <Coins className="h-3.5 w-3.5" /> COINS!
        </button>
      )}
    </div>
  )
}

/** 3D 8-bit celebration dialog shown whenever a unit is cleared for the first time */
export function UnitClearModal({ onNavigate }: { onNavigate: (hash: string) => void }) {
  const {
    recentUnitClear,
    dismissUnitClear,
    setPaperStyle,
    launchPartyCannon,
    launchCoinRain,
  } = useStore()

  useEffect(() => {
    if (!recentUnitClear) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissUnitClear()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [recentUnitClear, dismissUnitClear])

  const renderRewardAction = (r: UnitRewardDef) => {
    if (r.id === 'theme-synthwave') {
      return (
        <button
          type="button"
          onClick={() => { sfx.pop(); setPaperStyle('synthwave'); dismissUnitClear() }}
          className="zine-btn ink-on-bright bg-[#38f6ff] px-3 py-1 text-[10px]"
        >
          Equip Synthwave!
        </button>
      )
    }
    if (r.id === 'theme-gold') {
      return (
        <button
          type="button"
          onClick={() => { sfx.pop(); setPaperStyle('gold'); dismissUnitClear() }}
          className="zine-btn ink-on-bright bg-[#FFE14D] px-3 py-1 text-[10px]"
        >
          Equip Gold Cart!
        </button>
      )
    }
    if (r.id === 'confetti-cannon') {
      return (
        <button
          type="button"
          onClick={() => launchPartyCannon()}
          className="zine-btn ink-on-bright bg-[#FFE14D] px-3 py-1 text-[10px]"
        >
          Test Cannon!
        </button>
      )
    }
    if (r.id === 'coin-fountain') {
      return (
        <button
          type="button"
          onClick={() => launchCoinRain()}
          className="zine-btn ink-on-bright bg-[#47D1FF] px-3 py-1 text-[10px]"
        >
          Make It Rain!
        </button>
      )
    }
    if (r.id === 'chiptune-synth') {
      return (
        <button
          type="button"
          onClick={() => { sfx.pop(); dismissUnitClear(); onNavigate('#/arcade/synth') }}
          className="zine-btn ink-on-bright bg-[#C084FC] px-3 py-1 text-[10px]"
        >
          Open 8-Bit Synth!
        </button>
      )
    }
    return null
  }

  return (
    <AnimatePresence>
      {recentUnitClear && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-4 no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissUnitClear}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Unit cleared celebration"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.78, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 12, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="zine-card relative w-full max-w-lg overflow-hidden bg-[var(--bg-paper)]"
          >
            <div
              className="ink-on-bright halftone-dark border-b-[3px] border-[var(--border-ink)] p-5 text-center relative"
              style={{ backgroundColor: recentUnitClear.accent }}
            >
              <button
                type="button"
                onClick={() => { sfx.click(); dismissUnitClear() }}
                className="absolute right-3 top-3 border-2 border-[#18122b] bg-[#fffdf7] p-1 text-[#18122b]"
                aria-label="Close celebration"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="inline-flex items-center gap-1.5 zine-pill bg-[#18122b] text-[#FFE14D] px-3 py-1 text-[10px]">
                <Trophy className="h-3.5 w-3.5" /> STAGE CLEAR · {recentUnitClear.clearedCount}/{TOTAL_UNITS} UNITS
              </div>
              <h2 className="mt-3 font-poster text-xl sm:text-2xl leading-snug">
                UNIT {recentUnitClear.unitNumber} CLEARED!
              </h2>
              <p className="mt-1 font-display text-xs sm:text-sm font-bold">
                {recentUnitClear.courseName} — {recentUnitClear.unitTitle}
              </p>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="zine-pill ink-on-bright bg-[#4DFF88] px-3 py-1 text-xs">
                  +{UNIT_CLEAR_XP} BONUS XP
                </span>
                <span className="zine-pill ink-on-bright bg-[#FFE14D] px-3 py-1 text-xs">
                  ? BLOCK NOW ×{recentUnitClear.coinMultiplier}
                </span>
                {recentUnitClear.masterStickerLabel && (
                  <span className="zine-pill ink-on-bright bg-[#FF4D9D] px-3 py-1 text-xs">
                    ★ COURSE MASTER: {recentUnitClear.masterStickerLabel}
                  </span>
                )}
              </div>

              <p className="text-center font-scribble text-xl text-[var(--ink-muted)]">
                “{recentUnitClear.quip}”
              </p>

              {recentUnitClear.newRewards.length > 0 ? (
                <div className="space-y-2.5">
                  <div className="font-mono-zine text-[10px] font-bold uppercase text-center text-[#FF4D9D] flex items-center justify-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" /> NEW FUN ELEMENT UNLOCKED!
                  </div>
                  {recentUnitClear.newRewards.map((r) => (
                    <div
                      key={r.id}
                      className="zine-card-sm ink-on-bright p-3.5 flex flex-wrap items-center justify-between gap-3"
                      style={{ backgroundColor: r.accent }}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-mono-zine text-[9px] font-bold uppercase">{r.category} UNLOCK</div>
                        <div className="font-poster text-xs sm:text-sm leading-snug mt-0.5">{r.title}</div>
                        <p className="text-xs mt-1 font-medium">{r.description}</p>
                      </div>
                      {renderRewardAction(r)}
                    </div>
                  ))}
                </div>
              ) : recentUnitClear.nextReward ? (
                <div className="zine-card-sm bg-[var(--bg-subtle)] p-3.5 text-center space-y-1.5">
                  <div className="font-mono-zine text-[10px] font-bold uppercase text-[var(--ink-soft)]">
                    NEXT FUN UNLOCK IN {recentUnitClear.nextReward.unitsRequired - recentUnitClear.clearedCount}{' '}
                    MORE UNIT{recentUnitClear.nextReward.unitsRequired - recentUnitClear.clearedCount === 1 ? '' : 'S'}
                  </div>
                  <div className="font-display text-sm font-extrabold">{recentUnitClear.nextReward.title}</div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => { sfx.pop(); dismissUnitClear(); onNavigate('#/rewards') }}
                  className="zine-btn bg-[var(--bg-subtle)] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs"
                >
                  Open Loot &amp; Rewards <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => { sfx.click(); dismissUnitClear() }}
                  className="zine-btn ink-on-bright bg-[#FFE14D] px-4 py-2 text-xs"
                >
                  Keep Grinding!
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
