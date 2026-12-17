import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, CheckCircle2, XCircle, Shuffle } from 'lucide-react'
import type { Flashcard, QuizQuestion } from '../data/types'
import { RichText } from './RichText'
import { sfx } from '../lib/sound'
import { useStore } from '../lib/store'

export function DrillDeck({
  courseCode,
  unitNumber,
  accent,
  flashcards,
  quiz,
}: {
  courseCode: string
  unitNumber: number
  accent: string
  flashcards: Flashcard[]
  quiz: QuizQuestion[]
}) {
  const [mode, setMode] = useState<'cards' | 'quiz'>('cards')

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => { sfx.click(); setMode('cards') }}
          className="zine-btn px-4 py-2 rounded-lg text-sm"
          style={{
            backgroundColor: mode === 'cards' ? accent : 'var(--bg-paper)',
            color: mode === 'cards' ? '#141414' : 'var(--ink)',
          }}
        >
          Flashcards ({flashcards.length})
        </button>
        <button
          type="button"
          onClick={() => { sfx.click(); setMode('quiz') }}
          className="zine-btn px-4 py-2 rounded-lg text-sm"
          style={{
            backgroundColor: mode === 'quiz' ? accent : 'var(--bg-paper)',
            color: mode === 'quiz' ? '#141414' : 'var(--ink)',
          }}
        >
          Rapid Quiz ({quiz.length} Qs)
        </button>
      </div>

      {mode === 'cards' ? (
        <FlashcardDeck cards={flashcards} accent={accent} />
      ) : (
        <QuizRunner
          courseCode={courseCode}
          unitNumber={unitNumber}
          questions={quiz}
          accent={accent}
        />
      )}
    </div>
  )
}

function FlashcardDeck({ cards, accent }: { cards: Flashcard[]; accent: string }) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i))
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)

  useEffect(() => {
    setOrder(cards.map((_, i) => i))
    setIdx(0)
    setFlipped(false)
    setShowHint(false)
  }, [cards])

  const current = cards[order[idx]] ?? cards[0]

  const flip = () => {
    sfx.flip()
    setFlipped((f) => !f)
  }
  const prev = () => {
    sfx.tick()
    setFlipped(false)
    setShowHint(false)
    setIdx((i) => (i - 1 + order.length) % order.length)
  }
  const next = () => {
    sfx.tick()
    setFlipped(false)
    setShowHint(false)
    setIdx((i) => (i + 1) % order.length)
  }
  const shuffle = () => {
    sfx.pop()
    const copy = [...order]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    setOrder(copy)
    setIdx(0)
    setFlipped(false)
    setShowHint(false)
  }

  if (!current) return null

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-2 text-xs font-mono-zine font-bold">
        <span>CARD {idx + 1} / {order.length}</span>
        <span className="text-[var(--ink-soft)]">Click card to flip!</span>
      </div>

      <div className="perspective-1000">
        <button
          type="button"
          onClick={flip}
          className="relative w-full min-h-[250px] text-left cursor-pointer focus-visible:outline-none"
          aria-label={flipped ? 'Show question side' : 'Reveal answer side'}
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="preserve-3d relative w-full min-h-[250px]"
          >
            {/* Front */}
            <div className="backface-hidden absolute inset-0 zine-card rounded-2xl p-6 flex flex-col justify-between bg-[var(--bg-paper)]">
              <div className="flex items-center justify-between">
                <span
                  className="zine-pill text-[11px] px-2.5 py-0.5 rounded text-[#141414]"
                  style={{ backgroundColor: accent }}
                >
                  PROMPT
                </span>
                <span className="font-mono-zine text-xs text-[var(--ink-soft)]">TAP TO FLIP ↻</span>
              </div>
              <div className="text-lg sm:text-xl font-display font-bold text-center py-6 leading-snug">
                <RichText text={current.front} />
              </div>
              <div className="text-center">
                {current.hint && !showHint && (
                  <span
                    onClick={(e) => { e.stopPropagation(); sfx.tick(); setShowHint(true) }}
                    className="inline-block text-xs font-mono-zine underline decoration-dashed cursor-pointer text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  >
                    Need a nudge?
                  </span>
                )}
                {showHint && current.hint && (
                  <span className="inline-block text-xs px-2.5 py-1 rounded bg-[var(--sticky-bg)] text-[var(--sticky-ink)] border border-[var(--border-ink)]">
                    Hint: <RichText text={current.hint} />
                  </span>
                )}
              </div>
            </div>

            {/* Back */}
            <div
              className="backface-hidden rotate-y-180 absolute inset-0 zine-card rounded-2xl p-6 flex flex-col justify-between text-[#141414]"
              style={{ backgroundColor: accent }}
            >
              <div className="flex items-center justify-between">
                <span className="zine-pill text-[11px] px-2.5 py-0.5 rounded bg-[#141414] text-[#fff]">
                  ANSWER
                </span>
                <span className="font-mono-zine text-xs font-bold">GOT IT?</span>
              </div>
              <div className="text-base sm:text-lg font-medium text-center py-5 leading-relaxed">
                <RichText text={current.back} />
              </div>
              <div className="text-center font-scribble text-lg font-bold">
                (tap again to flip back!)
              </div>
            </div>
          </motion.div>
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 mt-4">
        <button type="button" onClick={prev} className="zine-btn px-3.5 py-2 rounded-lg bg-[var(--bg-paper)] inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft className="w-4 h-4" /> Prev
        </button>
        <button type="button" onClick={shuffle} className="zine-btn px-3.5 py-2 rounded-lg bg-[var(--bg-subtle)] inline-flex items-center gap-1.5 text-sm">
          <Shuffle className="w-4 h-4" /> Shuffle
        </button>
        <button type="button" onClick={next} className="zine-btn px-3.5 py-2 rounded-lg bg-[var(--bg-paper)] inline-flex items-center gap-1.5 text-sm">
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function QuizRunner({
  courseCode,
  unitNumber,
  questions,
  accent,
}: {
  courseCode: string
  unitNumber: number
  questions: QuizQuestion[]
  accent: string
}) {
  const { recordQuiz, quizBest } = useStore()
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)
  const [shake, setShake] = useState(false)

  useEffect(() => {
    setIdx(0); setPicked(null); setScore(0); setStreak(0); setDone(false)
  }, [questions])

  const best = quizBest[`${courseCode}:u${unitNumber}`]
  const q = questions[idx]

  const choose = (optIdx: number) => {
    if (picked !== null) return
    setPicked(optIdx)
    if (optIdx === q.correct) {
      sfx.success()
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
    } else {
      sfx.wrong()
      setStreak(0)
      setShake(true)
      window.setTimeout(() => setShake(false), 320)
    }
  }

  const next = () => {
    sfx.click()
    if (idx + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100)
      recordQuiz(courseCode, unitNumber, pct)
      setDone(true)
      if (pct >= 75) {
        sfx.fanfare()
        confetti({
          particleCount: 65,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#FFD426', '#FF4D9D', '#B8F229', '#38BDF8', '#FF6B2B'],
          disableForReducedMotion: true,
        })
      }
    } else {
      setIdx((i) => i + 1)
      setPicked(null)
    }
  }

  const restart = () => {
    sfx.pop()
    setIdx(0); setPicked(null); setScore(0); setStreak(0); setDone(false)
  }

  if (!q && !done) return null

  if (done) {
    const pct = Math.round((score / questions.length) * 100)
    const verdict =
      pct === 100
        ? 'FLAWLESS! Are you secretly setting the question paper?'
        : pct >= 75
        ? 'SOLID! Certified pass-with-style energy.'
        : pct >= 50
        ? 'SURVIVABLE! One more cup of chai and you’re unstoppable.'
        : 'OOF! Good thing this wasn’t the real exam. Flip the flashcards & bounce back!'
    return (
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-xl mx-auto zine-card rounded-2xl p-6 text-center"
      >
        <div
          className="inline-flex items-center gap-1.5 zine-pill px-3 py-1 rounded-full text-xs text-[#141414] mb-3"
          style={{ backgroundColor: accent }}
        >
          <Sparkles className="w-3.5 h-3.5" /> QUIZ VERDICT
        </div>
        <div className="font-poster text-3xl sm:text-4xl my-2 title-3d">
          {score}/{questions.length}
        </div>
        <p className="font-mono-zine text-sm font-bold text-[var(--ink-soft)] mb-3">
          {pct}% ACCURACY · BEST: {Math.max(pct, best ?? 0)}%
        </p>
        <p className="text-base font-medium mb-5">{verdict}</p>
        <button
          type="button"
          onClick={restart}
          className="zine-btn px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 text-[#141414]"
          style={{ backgroundColor: accent }}
        >
          <RotateCcw className="w-4 h-4" /> Run It Back
        </button>
      </motion.div>
    )
  }

  return (
    <div className={`max-w-2xl mx-auto zine-card rounded-2xl p-5 sm:p-6 ${shake ? 'animate-comic-shake' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono-zine font-bold">
        <span>QUESTION {idx + 1} / {questions.length}</span>
        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <span className="px-2 py-0.5 rounded bg-[#FF6B2B] text-[#141414] border border-[#141414]">
              🔥 {streak} STREAK
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-ink)]">
            SCORE: {score}
          </span>
        </div>
      </div>

      <h4 className="text-base sm:text-lg font-display font-bold leading-snug mb-4">
        <RichText text={q.q} />
      </h4>

      <div className="grid gap-2.5">
        {q.options.map((opt, oi) => {
          const isPicked = picked === oi
          const isCorrect = oi === q.correct
          let bg = 'var(--bg-paper)'
          let color = 'var(--ink)'
          if (picked !== null) {
            if (isCorrect) { bg = '#4ADE80'; color = '#141414' }
            else if (isPicked) { bg = '#ff8585'; color = '#141414' }
          }
          return (
            <button
              key={oi}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(oi)}
              className="zine-btn text-left px-4 py-3 rounded-xl flex items-start gap-3 text-sm sm:text-[15px] disabled:opacity-100"
              style={{ backgroundColor: bg, color }}
            >
              <span className="font-mono-zine font-bold text-xs px-1.5 py-0.5 rounded bg-[#141414] text-[#fff] shrink-0 mt-0.5">
                {String.fromCharCode(65 + oi)}
              </span>
              <span className="flex-1 leading-snug font-sans font-medium">
                <RichText text={opt} />
              </span>
              {picked !== null && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0 text-[#141414]" />}
              {picked !== null && isPicked && !isCorrect && <XCircle className="w-5 h-5 shrink-0 text-[#141414]" />}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {picked !== null && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--sticky-bg)] text-[var(--sticky-ink)] text-sm space-y-1.5"
          >
            <p className="font-bold">
              {picked === q.correct ? 'BOOM! Nailed it.' : `Nope! ${q.roast}`}
            </p>
            <p className="leading-snug">
              <RichText text={q.explain} />
            </p>
            <div className="pt-1.5 flex justify-end">
              <button
                type="button"
                onClick={next}
                className="zine-btn px-4 py-1.5 rounded-lg text-xs text-[#141414] inline-flex items-center gap-1"
                style={{ backgroundColor: accent }}
              >
                {idx + 1 >= questions.length ? 'See Score' : 'Next Question'} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
