import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  ArrowLeft,
  Binary,
  Check,
  Copy,
  Dices,
  Flame,
  Gamepad2,
  Gauge,
  Heart,
  Lock,
  Music,
  Play,
  RotateCcw,
  Sticker,
  Swords,
  Trash2,
  Trophy,
} from 'lucide-react'
import { STICKER_CATALOG, THEORY_COURSES, type QuizQuestion } from '../data'
import { RichText } from '../components/RichText'
import { StickerChip } from '../components/FunWidgets'
import { PocketSynth } from '../components/PocketSynth'
import { useStore } from '../lib/store'
import { sfx } from '../lib/sound'
import { spawnComicPop } from '../lib/fun'

type ArcadeTab = 'viva' | 'binary' | 'chaos' | 'stickers' | 'synth'

interface TaggedQuestion extends QuizQuestion {
  subject: string
  accent: string
  unit: number
}

/** Crisp 16x16 8-bit RPG Boss portrait — LV.99 Dr. Verma */
function ExaminerSvg({ mood }: { mood: 'stern' | 'angry' | 'shocked' | 'salute' }) {
  const k = '#18122b'
  const bg = mood === 'angry' ? '#ff99a8' : mood === 'shocked' ? '#ffe966' : mood === 'salute' ? '#7dffad' : '#d6d0c0'
  return (
    <div className="shrink-0 flex flex-col items-center gap-1">
      <svg viewBox="0 0 16 16" className="pixel-art h-24 w-24 border-[3px] border-[#18122b] shadow-[4px_4px_0_#18122b]">
        <rect x="0" y="0" width="16" height="16" fill={bg} />
        {/* Suit */}
        <rect x="2" y="12" width="12" height="4" fill={k} />
        <rect x="3" y="13" width="10" height="3" fill="#2b2154" />
        <rect x="7" y="12" width="2" height="4" fill="#fffdf7" />
        <rect x="7" y="13" width="2" height="3" fill="#ff4d6d" />
        {/* Head */}
        <rect x="4" y="3" width="8" height="9" fill={k} />
        <rect x="5" y="4" width="6" height="7" fill="#f6c8a0" />
        <rect x="10" y="4" width="1" height="7" fill="#d9a173" />
        {/* Hair tufts */}
        <rect x="3" y="4" width="2" height="3" fill="#4f4866" />
        <rect x="11" y="4" width="2" height="3" fill="#4f4866" />
        <rect x="5" y="3" width="2" height="1" fill="#4f4866" />
        <rect x="9" y="3" width="2" height="1" fill="#4f4866" />
        {/* Eyebrows */}
        {mood === 'angry' ? (
          <>
            <rect x="5" y="5" width="2" height="1" fill={k} />
            <rect x="7" y="6" width="1" height="1" fill={k} />
            <rect x="9" y="5" width="2" height="1" fill={k} />
            <rect x="8" y="6" width="1" height="1" fill={k} />
          </>
        ) : mood === 'shocked' ? (
          <>
            <rect x="5" y="4" width="2" height="1" fill={k} />
            <rect x="9" y="4" width="2" height="1" fill={k} />
          </>
        ) : (
          <>
            <rect x="5" y="5" width="2" height="1" fill={k} />
            <rect x="9" y="5" width="2" height="1" fill={k} />
          </>
        )}
        {/* Glasses */}
        <rect x="5" y="6" width="2" height="2" fill="#fffdf7" />
        <rect x="9" y="6" width="2" height="2" fill="#fffdf7" />
        <rect x="7" y="6" width="2" height="1" fill={k} />
        <rect x="6" y="7" width="1" height="1" fill={k} />
        <rect x="9" y="7" width="1" height="1" fill={k} />
        {/* Mustache */}
        <rect x="6" y="9" width="4" height="1" fill="#3b354f" />
        {/* Mouth */}
        {mood === 'angry' ? (
          <rect x="6" y="10" width="4" height="1" fill="#d91e36" />
        ) : mood === 'shocked' ? (
          <rect x="7" y="10" width="2" height="1" fill={k} />
        ) : mood === 'salute' ? (
          <rect x="6" y="10" width="4" height="1" fill="#0a8a4b" />
        ) : (
          <rect x="7" y="10" width="2" height="1" fill="#8f5d38" />
        )}
      </svg>
      <span className="zine-pill bg-[#18122b] text-[#ffe14d] px-1.5 py-0.5 text-[8px]">LV.99 BOSS</span>
    </div>
  )
}

function VivaBossGame() {
  const { vivaBest, recordVivaBest, pokeBuddy } = useStore()
  const bank = useMemo<TaggedQuestion[]>(() => {
    const out: TaggedQuestion[] = []
    for (const c of THEORY_COURSES) {
      for (const u of c.units) {
        for (const q of u.quiz) out.push({ ...q, subject: c.shortName, accent: c.accent, unit: u.number })
      }
    }
    return out
  }, [])

  const [phase, setPhase] = useState<'idle' | 'playing' | 'over'>('idle')
  const [deck, setDeck] = useState<TaggedQuestion[]>([])
  const [idx, setIdx] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [timeLeft, setTimeLeft] = useState(15)
  const [picked, setPicked] = useState<number | null>(null)
  const [mood, setMood] = useState<'stern' | 'angry' | 'shocked' | 'salute'>('stern')
  const [bossLine, setBossLine] = useState('“Sit down. Place your lab file on the table. Keep both hands visible.”')

  const start = () => {
    const shuffled = [...bank].sort(() => Math.random() - 0.5)
    sfx.pop()
    setDeck(shuffled)
    setIdx(0)
    setHearts(3)
    setScore(0)
    setStreak(0)
    setTimeLeft(15)
    setPicked(null)
    setMood('stern')
    setBossLine('“Alright fresher. Let’s see if you actually read the syllabus.”')
    setPhase('playing')
  }

  const current = deck[idx]

  const finish = useCallback(
    (finalScore: number, wonAll: boolean) => {
      recordVivaBest(finalScore)
      setPhase('over')
      if (finalScore >= 50 || wonAll) {
        setMood('salute')
        sfx.fanfare()
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } })
        pokeBuddy('hyped', `You survived the External Examiner with ${finalScore} pts!!`)
      } else {
        setMood('angry')
        sfx.wrong()
      }
    },
    [recordVivaBest, pokeBuddy],
  )

  useEffect(() => {
    if (phase !== 'playing' || picked !== null) return
    if (timeLeft <= 0) {
      sfx.wrong()
      setPicked(-1)
      setStreak(0)
      setMood('angry')
      setBossLine('“Time’s up! Staring at the ceiling won’t derive the answer!”')
      const nextH = hearts - 1
      setHearts(nextH)
      if (nextH <= 0) window.setTimeout(() => finish(score, false), 1100)
      return
    }
    const t = window.setTimeout(() => setTimeLeft((prev) => prev - 1), 1000)
    return () => window.clearTimeout(t)
  }, [phase, picked, timeLeft, hearts, finish, score])

  const choose = (optIdx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (picked !== null || !current) return
    setPicked(optIdx)
    const rect = e.currentTarget.getBoundingClientRect()
    if (optIdx === current.correct) {
      const nextStreak = streak + 1
      const mult = Math.min(4, nextStreak)
      const pts = 10 * mult
      const nextScore = score + pts
      setStreak(nextStreak)
      setScore(nextScore)
      sfx.success()
      spawnComicPop(rect.left + rect.width / 2, rect.top, {
        word: nextStreak >= 3 ? `+${pts} ×${mult}!!` : `+${pts}!`,
        bg: '#B8F229',
      })
      if (nextStreak >= 3) {
        setMood('shocked')
        setBossLine('“Wait… who taught you that?! Did you actually attend the 8 AM lecture?!”')
      } else {
        setMood('stern')
        setBossLine('“Hmm. Acceptable. Don’t get overconfident—next question.”')
      }
    } else {
      sfx.wrong()
      setStreak(0)
      setMood('angry')
      setBossLine(`“${current.roast}”`)
      setHearts((h) => {
        const nextH = h - 1
        if (nextH <= 0) window.setTimeout(() => finish(score, false), 1300)
        return nextH
      })
    }
  }

  const nextQ = () => {
    if (hearts <= 0) return finish(score, false)
    if (idx + 1 >= deck.length) return finish(score, true)
    sfx.click()
    setIdx((i) => i + 1)
    setPicked(null)
    setTimeLeft(15)
    setMood(streak >= 3 ? 'shocked' : 'stern')
  }

  if (phase === 'idle') {
    return (
      <div className="zine-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
        <ExaminerSvg mood="stern" />
        <div className="flex-1 space-y-3 text-center sm:text-left">
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <span className="zine-pill ink-on-bright bg-[#FF4D9D] px-2.5 py-0.5 text-[10px]">
              {bank.length} REAL QUESTIONS · ALL 5 SUBJECTS
            </span>
            {vivaBest > 0 && (
              <span className="zine-pill ink-on-bright bg-[#FFD426] px-2.5 py-0.5 text-[10px] inline-flex items-center gap-1">
                <Trophy className="h-3 w-3" /> BEST: {vivaBest}
              </span>
            )}
          </div>
          <h2 className="font-poster text-lg sm:text-xl">VIVA BOSS FIGHT</h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-xl">
            Face Dr. Verma, the visiting external examiner. You get <strong>3 hearts</strong> and{' '}
            <strong>15 seconds</strong> per question. Chain right answers for up to a <strong>×4 streak multiplier</strong>.
            Hit <strong>50+ points</strong> to unlock the <em>VIVA SLAYER</em> sticker!
          </p>
          <button
            type="button"
            onClick={start}
            className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#FFD426] px-6 py-3 text-sm"
          >
            <Swords className="h-4 w-4" /> Enter the Viva Room
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'over') {
    const verdict =
      score >= 120 ? 'LEGENDARY VIVA!' : score >= 50 ? 'PASSED WITH RESPECT' : score >= 20 ? 'BARELY ESCAPED' : 'COME BACK NEXT SEM'
    return (
      <div className="zine-card p-8 text-center space-y-5">
        <div className="flex justify-center"><ExaminerSvg mood={score >= 50 ? 'salute' : 'angry'} /></div>
        <div>
          <span className={`rubber-stamp text-lg sm:text-2xl ${score >= 50 ? 'text-[var(--stamp-green)]' : 'text-[var(--stamp-red)]'}`}>
            {verdict}
          </span>
          <div className="mt-4 font-poster text-3xl sm:text-4xl title-3d">{score} PTS</div>
          <p className="mt-1 font-mono-zine text-xs text-[var(--ink-soft)]">
            Personal Best: {Math.max(vivaBest, score)} pts · Answered {idx + 1} questions
          </p>
        </div>
        <button
          type="button"
          onClick={start}
          className="zine-btn ink-on-bright inline-flex items-center gap-2 bg-[#B8F229] px-6 py-3 text-sm"
        >
          <RotateCcw className="h-4 w-4" /> Demand a Re-Viva
        </button>
      </div>
    )
  }

  return (
    <div className="zine-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`h-6 w-6 transition-transform ${i < hearts ? 'fill-[#FF4D6D] text-[#141414] scale-100' : 'text-[var(--ink-soft)]/30 scale-75'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <span className="zine-pill ink-on-bright bg-[#FF6B2B] px-2.5 py-0.5 text-xs inline-flex items-center gap-1 animate-bounce">
              <Flame className="h-3.5 w-3.5" /> ×{Math.min(4, streak)} STREAK!
            </span>
          )}
          <span className="zine-pill bg-[var(--bg-subtle)] px-3 py-1 text-xs">
            SCORE: {score}
          </span>
          <span className={`zine-pill px-2.5 py-1 text-xs ${timeLeft <= 5 ? 'bg-[#FF3B30] text-white' : 'bg-[var(--bg-subtle)]'}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      <div className="h-3.5 w-full overflow-hidden border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
        <div
          className={`pixel-xp h-full transition-all duration-300 ${timeLeft <= 5 ? 'bg-[#FF3B30]' : 'bg-[#4DFF88]'}`}
          style={{ width: `${(timeLeft / 15) * 100}%` }}
        />
      </div>

      <div className="flex items-center gap-4 border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3.5">
        <ExaminerSvg mood={mood} />
        <p className="font-scribble text-xl sm:text-2xl leading-snug">{bossLine}</p>
      </div>

      {current && (
        <div className="space-y-3">
          <span className="zine-pill ink-on-bright px-2.5 py-0.5 text-[10px]" style={{ backgroundColor: current.accent }}>
            {current.subject} · UNIT {current.unit}
          </span>
          <h3 className="font-display text-lg sm:text-xl font-extrabold leading-snug">
            <RichText text={current.q} />
          </h3>

          <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
            {current.options.map((opt, i) => {
              const isCorrect = i === current.correct
              const isPicked = i === picked
              let cls = 'bg-[var(--bg-paper)] hover:bg-[var(--bg-subtle)]'
              if (picked !== null) {
                if (isCorrect) cls = 'bg-[#B8F229] ink-on-bright font-bold'
                else if (isPicked) cls = 'bg-[#FF4D6D] text-white animate-comic-shake'
                else cls = 'bg-[var(--bg-subtle)] opacity-55'
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={picked !== null}
                  onClick={(e) => choose(i, e)}
                  className={`zine-card-sm flex items-start gap-2.5 p-3.5 text-left text-sm transition-colors ${cls}`}
                >
                  <span className="zine-pill bg-black/10 px-1.5 py-0.5 text-[11px] shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span><RichText text={opt} /></span>
                </button>
              )
            })}
          </div>

          {picked !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-dashed border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] p-3.5 text-xs sm:text-sm">
              <span className="flex-1"><RichText text={current.explain} /></span>
              {hearts > 0 && (
                <button type="button" onClick={nextQ} className="zine-btn bg-[#141414] text-[#FAF3E0] px-4 py-2 text-xs">
                  Next Question →
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function BinaryBlitzGame() {
  const { binaryBest, recordBinaryBest, pokeBuddy } = useStore()
  const [mode, setMode] = useState<'easy' | 'classic' | 'hex'>('classic')
  const bitCount = mode === 'easy' ? 4 : 8
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [bits, setBits] = useState<number[]>(Array(8).fill(0))
  const [target, setTarget] = useState(42)
  const [solved, setSolved] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45)

  const rollTarget = useCallback((count: number, prev: number) => {
    const max = (1 << count) - 1
    let n = Math.floor(Math.random() * max) + 1
    if (n === prev) n = (n % max) + 1
    return n
  }, [])

  const start = (m = mode) => {
    const count = m === 'easy' ? 4 : 8
    setMode(m)
    setBits(Array(count).fill(0))
    setTarget(rollTarget(count, -1))
    setSolved(0)
    setTimeLeft(45)
    setFinished(false)
    setRunning(true)
    sfx.pop()
  }

  const currentVal = bits.reduce((acc, b, i) => acc + (b ? 1 << (bits.length - 1 - i) : 0), 0)

  const toggleBit = useCallback(
    (idx: number) => {
      if (!running) return
      sfx.tick()
      setBits((prev) => {
        const next = [...prev]
        next[idx] = next[idx] ? 0 : 1
        return next
      })
    },
    [running],
  )

  useEffect(() => {
    if (!running) return
    if (currentVal === target) {
      const nextSolved = solved + 1
      setSolved(nextSolved)
      setTimeLeft((t) => Math.min(60, t + 3))
      sfx.note(380 + (nextSolved % 8) * 55, 0.16)
      spawnComicPop(window.innerWidth / 2, window.innerHeight * 0.36, {
        word: `MATCH! +3s`,
        bg: '#B8F229',
      })
      setBits(Array(bitCount).fill(0))
      setTarget((prev) => rollTarget(bitCount, prev))
    }
  }, [currentVal, target, running, solved, bitCount, rollTarget])

  useEffect(() => {
    if (!running) return
    if (timeLeft <= 0) {
      setRunning(false)
      setFinished(true)
      recordBinaryBest(solved)
      sfx.fanfare()
      if (solved >= 5) pokeBuddy('hyped', `${solved} binary numbers crushed! Pure CPU energy!`)
      return
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => window.clearTimeout(id)
  }, [running, timeLeft, recordBinaryBest, solved, pokeBuddy])

  useEffect(() => {
    if (!running) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const n = Number(e.key)
      if (n >= 1 && n <= bitCount) toggleBit(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [running, bitCount, toggleBit])

  return (
    <div className="zine-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-poster text-lg">BINARY BLITZ</h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Flip the bit switches (or tap keys <kbd className="font-mono-zine font-bold">1–{bitCount}</kbd>) to hit the target. +3s per match!
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="zine-pill ink-on-bright bg-[#FFD426] px-2.5 py-1 text-xs inline-flex items-center gap-1">
            <Trophy className="h-3 w-3" /> BEST: {Math.max(binaryBest, solved)}
          </span>
          <span className="zine-pill bg-[var(--bg-subtle)] px-2.5 py-1 text-xs">HITS: {solved}</span>
          <span className={`zine-pill px-2.5 py-1 text-xs ${timeLeft <= 8 && running ? 'bg-[#FF3B30] text-white' : 'bg-[var(--bg-subtle)]'}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {([['easy', '4-Bit Warmup'], ['classic', '8-Bit Classic'], ['hex', 'Hex Chaos']] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => start(id)}
            className={`zine-btn px-3 py-1.5 text-xs ${mode === id && running ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-subtle)]'}`}
          >
            {label}
          </button>
        ))}
        {!running && (
          <button
            type="button"
            onClick={() => start(mode)}
            className="zine-btn ink-on-bright inline-flex items-center gap-1.5 bg-[#FF6B2B] px-5 py-1.5 text-xs ml-auto"
          >
            <Play className="h-3.5 w-3.5" /> {finished ? 'Play Again' : 'Start 45s Run'}
          </button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border-[2.5px] border-[var(--border-ink)] bg-[#141414] text-[#FAF3E0] p-4 text-center">
          <div className="font-mono-zine text-[10px] uppercase text-[#FFD426]">
            {mode === 'hex' ? 'TARGET (HEXADECIMAL)' : 'TARGET (DECIMAL)'}
          </div>
          <div className="font-poster text-4xl sm:text-5xl mt-1">
            {running ? (mode === 'hex' ? `0x${target.toString(16).toUpperCase().padStart(2, '0')}` : target) : finished ? `${solved} HITS!` : '--'}
          </div>
        </div>
        <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 text-center">
          <div className="font-mono-zine text-[10px] uppercase text-[var(--ink-soft)]">YOUR CURRENT VALUE</div>
          <div className="font-poster text-4xl sm:text-5xl mt-1">
            {mode === 'hex' ? `0x${currentVal.toString(16).toUpperCase().padStart(2, '0')}` : currentVal}
          </div>
        </div>
      </div>

      <div className={`grid gap-2 ${bitCount === 4 ? 'grid-cols-4 max-w-md mx-auto' : 'grid-cols-4 sm:grid-cols-8'}`}>
        {bits.map((b, i) => {
          const weight = 1 << (bits.length - 1 - i)
          return (
            <button
              key={i}
              type="button"
              disabled={!running}
              onClick={() => toggleBit(i)}
              className={`zine-card-sm flex flex-col items-center justify-between py-3 px-1 transition-all ${
                b ? 'bg-[#B8F229] ink-on-bright -translate-y-1 shadow-[4px_5px_0_var(--shadow-ink)]' : 'bg-[var(--bg-paper)]'
              }`}
            >
              <span className="font-mono-zine text-[10px] opacity-70">{weight}</span>
              <span className="font-poster text-2xl my-1">{b}</span>
              <span className="font-mono-zine text-[9px] opacity-55">[{i + 1}]</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const REEL_WHO = [
  'A stray Schrödinger’s cat',
  'My hostel roommate’s evil twin',
  'An ungrounded 230 V transformer',
  'A rogue dangling C++ pointer',
  'The ghost of Leonhard Euler',
  'A quantum-tunneling cockroach',
  'The canteen Wi-Fi router',
]
const REEL_WHAT = [
  'simultaneously ate and didn’t eat',
  'segfaulted straight through',
  'reversed the polarity of',
  'diagonalized into zero rank',
  'quantum-tunneled away with',
  'spilled masala chai across',
  'forgot a semicolon inside',
]
const REEL_THING = [
  'my signed Physics lab file.',
  'my 12-page Cayley-Hamilton proof.',
  'my breadboard right before viva.',
  'the only working pen in Block-B.',
  'my USB stick with `final_v9.c`.',
  'my 8 AM alarm clock.',
  'my Zener diode graph paper.',
]

function ChaosTools() {
  const { unlockSticker } = useStore()
  const [reels, setReels] = useState([0, 0, 0])
  const [spinning, setSpinning] = useState(false)
  const [copied, setCopied] = useState(false)

  // Delusion-o-meter sliders
  const [sleep, setSleep] = useState(4)
  const [chai, setChai] = useState(3)
  const [attendance, setAttendance] = useState(74)
  const [hoursLeft, setHoursLeft] = useState(11)

  const excuse = `“Sorry sir, ${REEL_WHO[reels[0]]} ${REEL_WHAT[reels[1]]} ${REEL_THING[reels[2]]}”`

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    unlockSticker('excuse-pro')
    let step = 0
    const finals = [
      Math.floor(Math.random() * REEL_WHO.length),
      Math.floor(Math.random() * REEL_WHAT.length),
      Math.floor(Math.random() * REEL_THING.length),
    ]
    const tick = () => {
      step++
      setReels([
        step < 8 ? Math.floor(Math.random() * REEL_WHO.length) : finals[0],
        step < 13 ? Math.floor(Math.random() * REEL_WHAT.length) : finals[1],
        step < 18 ? Math.floor(Math.random() * REEL_THING.length) : finals[2],
      ])
      if (step === 8 || step === 13 || step === 18) sfx.slot()
      else sfx.rouletteTick(step)
      if (step < 18) window.setTimeout(tick, 55)
      else {
        setSpinning(false)
        sfx.boing()
      }
    }
    tick()
  }

  // Brutally honest SGPA math (pure comedy)
  const raw = 4.6 + Math.min(sleep, 7) * 0.25 + (attendance >= 75 ? 0.9 : (attendance - 75) * 0.04) + Math.min(hoursLeft, 48) * 0.06 - Math.max(0, chai - 5) * 0.18 + Math.min(chai, 4) * 0.12
  const sgpa = Math.max(3.2, Math.min(9.9, Number(raw.toFixed(2))))
  const toldParents = Math.min(9.95, Number((sgpa + 1.35).toFixed(2)))
  const angle = -90 + ((sgpa - 3) / 7) * 180
  const verdict =
    sgpa >= 8.8
      ? 'SUSPICIOUSLY PREPARED. Are you secretly the CR?'
      : sgpa >= 7.5
        ? 'SOLID SURVIVAL ZONE. One more revision seals it!'
        : sgpa >= 6.0
          ? 'CLOSE THE REELS. Open Solved TSOs immediately.'
          : 'RED ALERT. Put a wet towel on your forehead and pray.'

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Excuse Slot Machine */}
      <div className="zine-card p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div>
          <span className="zine-pill ink-on-bright bg-[#38BDF8] px-2.5 py-0.5 text-[10px]">
            100% SCIENTIFICALLY PLAUSIBLE*
          </span>
          <h2 className="font-poster text-base sm:text-lg mt-2">BACKBENCH EXCUSE SPINNER</h2>
          <div className="mt-4 space-y-2">
            {[
              { tag: 'CULPRIT', text: REEL_WHO[reels[0]], bg: '#FFD426' },
              { tag: 'ACTION', text: REEL_WHAT[reels[1]], bg: '#FF4D9D' },
              { tag: 'VICTIM', text: REEL_THING[reels[2]], bg: '#B8F229' },
            ].map((r) => (
              <div key={r.tag} className="flex items-center gap-2.5 border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] p-2.5">
                <span className="zine-pill ink-on-bright shrink-0 px-2 py-0.5 text-[9px]" style={{ backgroundColor: r.bg }}>
                  {r.tag}
                </span>
                <span className="font-display text-sm font-bold">{r.text}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-scribble text-xl text-[var(--ink-muted)]">{excuse}</p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            disabled={spinning}
            onClick={spin}
            className="zine-btn ink-on-bright flex-1 inline-flex items-center justify-center gap-2 bg-[#FFD426] px-4 py-2.5 text-sm"
          >
            <Dices className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
            {spinning ? 'Fabricating…' : 'Spin Excuse'}
          </button>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(excuse.slice(1, -1)).catch(() => {})
              sfx.copy()
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1400)
            }}
            className="zine-btn bg-[var(--bg-paper)] px-3.5 py-2.5 text-xs inline-flex items-center gap-1"
          >
            {copied ? <Check className="h-4 w-4 text-[var(--stamp-green)]" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* CGPA Delusion-o-Meter */}
      <div className="zine-card p-5 sm:p-6 space-y-4">
        <div>
          <span className="zine-pill ink-on-bright bg-[#FF6B2B] px-2.5 py-0.5 text-[10px]">
            ZERO-MERCY ANALOG GAUGE
          </span>
          <h2 className="font-poster text-base sm:text-lg mt-2">SGPA DELUSION-O-METER</h2>
        </div>

        <div className="flex flex-col items-center">
          <svg viewBox="0 0 220 120" className="w-56">
            <path d="M 20 105 A 90 90 0 0 1 200 105" fill="none" stroke="var(--bg-inset)" strokeWidth="18" strokeLinecap="round" />
            <path d="M 20 105 A 90 90 0 0 1 80 20" fill="none" stroke="#FF4D6D" strokeWidth="14" />
            <path d="M 80 20 A 90 90 0 0 1 140 20" fill="none" stroke="#FFD426" strokeWidth="14" />
            <path d="M 140 20 A 90 90 0 0 1 200 105" fill="none" stroke="#4ADE80" strokeWidth="14" />
            <motion.g
              animate={{ rotate: angle }}
              transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              style={{ originX: '110px', originY: '105px' }}
            >
              <line x1="110" y1="105" x2="110" y2="26" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
            </motion.g>
            <circle cx="110" cy="105" r="8" fill="#141414" stroke="#FFD426" strokeWidth="3" />
          </svg>
          <div className="flex items-baseline gap-4 -mt-1">
            <div className="text-center">
              <div className="font-mono-zine text-[10px] text-[var(--ink-soft)]">REALISTIC SGPA</div>
              <div className="font-poster text-3xl">{sgpa.toFixed(2)}</div>
            </div>
            <div className="text-center opacity-70">
              <div className="font-mono-zine text-[10px]">TOLD PARENTS</div>
              <div className="font-poster text-xl line-through">{toldParents.toFixed(2)}</div>
            </div>
          </div>
          <p className="mt-1 text-center text-xs font-bold text-[var(--ink-muted)]">{verdict}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs font-mono-zine">
          <label>
            Sleep: <strong>{sleep}h</strong>
            <input type="range" min={0} max={10} value={sleep} onChange={(e) => setSleep(Number(e.target.value))} className="w-full accent-[#38BDF8]" />
          </label>
          <label>
            Chai Cups: <strong>{chai}</strong>
            <input type="range" min={0} max={12} value={chai} onChange={(e) => setChai(Number(e.target.value))} className="w-full accent-[#FF6B2B]" />
          </label>
          <label>
            Attendance: <strong>{attendance}%</strong>
            <input type="range" min={35} max={100} value={attendance} onChange={(e) => setAttendance(Number(e.target.value))} className="w-full accent-[#4ADE80]" />
          </label>
          <label>
            Hrs Till Exam: <strong>{hoursLeft}h</strong>
            <input type="range" min={1} max={72} value={hoursLeft} onChange={(e) => setHoursLeft(Number(e.target.value))} className="w-full accent-[#FF4D9D]" />
          </label>
        </div>
      </div>
    </div>
  )
}

function StickerBoard() {
  const { stickers, placedStickers, setPlacedStickers } = useStore()
  const [selected, setSelected] = useState<string | null>(stickers[0] ?? null)

  useEffect(() => {
    if (!selected && stickers.length > 0) setSelected(stickers[0])
  }, [selected, stickers])

  const slap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!selected || !stickers.includes(selected)) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(8, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(10, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100))
    const rot = Math.round((Math.random() - 0.5) * 32)
    sfx.sticker()
    spawnComicPop(e.clientX, e.clientY, { word: 'SLAP!', bg: '#FFD426' })
    setPlacedStickers([...placedStickers, { uid: `${Date.now()}-${Math.random()}`, id: selected, x, y, rot }])
  }

  return (
    <div className="space-y-5">
      <div className="zine-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-poster text-lg">LAPTOP LID STICKER BOARD</h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Unlocked <strong>{stickers.length}/{STICKER_CATALOG.length}</strong> stickers. Pick an unlocked sticker below, then click the laptop lid to slap it on (click a placed sticker to peel it off!).
            </p>
          </div>
          {placedStickers.length > 0 && (
            <button
              type="button"
              onClick={() => { sfx.click(); setPlacedStickers([]) }}
              className="zine-btn bg-[var(--bg-subtle)] px-3 py-1.5 text-xs inline-flex items-center gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" /> Peel All
            </button>
          )}
        </div>

        {/* Retro 3D Laptop lid canvas */}
        <div
          onClick={slap}
          className={`relative h-72 sm:h-80 w-full overflow-hidden border-[4px] border-[#18122b] bg-[#191529] shadow-[inset_4px_4px_0_rgba(255,255,255,0.12),inset_-4px_-4px_0_rgba(0,0,0,0.5),6px_6px_0_var(--shadow-ink)] ${
            selected && stickers.includes(selected) ? 'cursor-crosshair' : 'cursor-default'
          }`}
        >
          {/* Cartridge bezel corner screws & pixel hinge */}
          <span className="pointer-events-none absolute left-2 top-2 h-2 w-2 bg-[#483e66] border border-[#0b0814]" />
          <span className="pointer-events-none absolute right-2 top-2 h-2 w-2 bg-[#483e66] border border-[#0b0814]" />
          <div className="pointer-events-none absolute inset-x-12 bottom-0 h-3 bg-[#3c3457] border-t-2 border-[#18122b]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 border-2 border-white/15 bg-white/5 flex items-center justify-center font-poster text-[10px] text-white/25">
            S1
          </div>
          {placedStickers.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-mono-zine text-xs text-white/40 mt-20">
                {stickers.length > 0 ? 'Click anywhere here to slap your selected sticker!' : 'Unlock stickers below to decorate your lid!'}
              </span>
            </div>
          )}
          {placedStickers.map((ps) => {
            const def = STICKER_CATALOG.find((s) => s.id === ps.id)
            if (!def) return null
            return (
              <motion.button
                key={ps.uid}
                type="button"
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: ps.rot }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                onClick={(ev) => {
                  ev.stopPropagation()
                  sfx.flip()
                  setPlacedStickers(placedStickers.filter((p) => p.uid !== ps.uid))
                }}
                style={{ left: `${ps.x}%`, top: `${ps.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer bg-transparent border-0 p-0"
                title="Click to peel off"
              >
                <StickerChip sticker={def} size="sm" />
              </motion.button>
            )
          })}
        </div>

        {/* Sticker Tray */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {STICKER_CATALOG.map((st) => {
            const unlocked = stickers.includes(st.id)
            return (
              <button
                key={st.id}
                type="button"
                disabled={!unlocked}
                onClick={() => { sfx.click(); setSelected(st.id) }}
                className={`flex flex-col items-center gap-1.5 border-2 border-[var(--border-ink)] p-2.5 text-center transition-colors ${
                  selected === st.id && unlocked ? 'bg-[var(--bg-subtle)]' : 'bg-[var(--bg-paper)]'
                }`}
              >
                <StickerChip sticker={st} locked={!unlocked} selected={selected === st.id && unlocked} size="sm" />
                <span className="text-[10px] text-[var(--ink-soft)] leading-tight">{st.hint}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function ArcadeView({
  initialTab = 'viva',
  onNavigate,
}: {
  initialTab?: ArcadeTab
  onNavigate: (hash: string) => void
}) {
  const [tab, setTab] = useState<ArcadeTab>(initialTab)
  const { stickers, clearedUnits, hasUnlockedReward } = useStore()
  const synthUnlocked = hasUnlockedReward('chiptune-synth')

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  return (
    <div className="space-y-6 pb-16">
      <div className="zine-card ink-on-bright halftone-dark bg-[#FF4D9D] p-6">
        <button
          type="button"
          onClick={() => { sfx.click(); onNavigate('#/') }}
          className="mb-2 inline-flex items-center gap-1 font-mono-zine text-xs font-bold underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Hub
        </button>
        <h1 className="font-poster text-xl sm:text-3xl flex items-center gap-3 title-3d">
          <Gamepad2 className="h-7 w-7 shrink-0" /> BACKBENCH ARCADE
        </h1>
        <p className="mt-1 text-sm sm:text-base font-medium">
          Productive procrastination! Battle the External Examiner, blitz 8-bit switches, spin lab excuses &amp; sticker-bomb your laptop lid.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { sfx.pop(); setTab('viva') }}
          className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${tab === 'viva' ? 'bg-[#FFD426] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
        >
          <Swords className="h-4 w-4" /> Viva Boss Fight
        </button>
        <button
          type="button"
          onClick={() => { sfx.pop(); setTab('binary') }}
          className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${tab === 'binary' ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
        >
          <Binary className="h-4 w-4" /> Binary Blitz
        </button>
        <button
          type="button"
          onClick={() => { sfx.pop(); setTab('chaos') }}
          className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${tab === 'chaos' ? 'bg-[#38BDF8] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
        >
          <Gauge className="h-4 w-4" /> Excuse Machine &amp; SGPA Gauge
        </button>
        <button
          type="button"
          onClick={() => { sfx.pop(); setTab('stickers') }}
          className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${tab === 'stickers' ? 'bg-[#FF6B2B] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
        >
          <Sticker className="h-4 w-4" /> Sticker Lid ({stickers.length}/{STICKER_CATALOG.length})
        </button>
        <button
          type="button"
          onClick={() => { sfx.pop(); setTab('synth') }}
          className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
            tab === 'synth' ? 'bg-[#C084FC] ink-on-bright' : 'bg-[var(--bg-paper)]'
          }`}
        >
          {synthUnlocked ? <Music className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
          8-Bit Synth {!synthUnlocked && `(${clearedUnits.length}/10u)`}
        </button>
      </div>

      {tab === 'viva' && <VivaBossGame />}
      {tab === 'binary' && <BinaryBlitzGame />}
      {tab === 'chaos' && <ChaosTools />}
      {tab === 'stickers' && <StickerBoard />}
      {tab === 'synth' &&
        (synthUnlocked ? (
          <PocketSynth />
        ) : (
          <div className="zine-card p-6 sm:p-10 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border-[3px] border-[var(--border-ink)] bg-[#C084FC] ink-on-bright shadow-[4px_4px_0_var(--shadow-ink)]">
              <Lock className="h-7 w-7" />
            </div>
            <h2 className="font-poster text-base sm:text-lg">8-BIT POCKET SYNTH LOCKED</h2>
            <p className="mx-auto max-w-md text-sm text-[var(--ink-muted)]">
              Clear <strong>10 total units</strong> to unlock a playable 1-octave NES chiptune keyboard (square/triangle/sawtooth/sine) plus an 8-step retro drum sequencer!
            </p>
            <div className="mx-auto max-w-xs space-y-1.5">
              <div className="flex justify-between font-mono-zine text-xs font-bold">
                <span>PROGRESS</span>
                <span>{clearedUnits.length}/10 UNITS</span>
              </div>
              <div className="h-3.5 w-full border-2 border-[var(--border-ink)] bg-[var(--bg-inset)]">
                <div
                  className="pixel-xp h-full bg-[#C084FC]"
                  style={{ width: `${Math.min(100, Math.round((clearedUnits.length / 10) * 100))}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => { sfx.pop(); onNavigate('#/rewards') }}
              className="zine-btn ink-on-bright bg-[#FFE14D] px-4 py-2 text-xs"
            >
              View Unit Rewards Ladder →
            </button>
          </div>
        ))}
    </div>
  )
}

export default ArcadeView
