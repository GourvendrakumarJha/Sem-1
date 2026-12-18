import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import type { ChaiLesson, LessonBeat } from '../lib/chaiLesson'
import { chunkForSpeech, extractLeadTerm } from '../lib/latexToSpeech'
import { ChaiMonSvg } from './FunWidgets'
import { ChaiVisualStage } from './ChaiVisualStage'
import { ConceptDiagram } from './ConceptDiagram'
import { DataTable, FormulaCard, MathBlock, RichText } from './RichText'
import { useStore } from '../lib/store'
import { CHAI_HATS, type ChaiHat } from '../data/rewards'
import { sfx } from '../lib/sound'

type AudioMode = 'voice' | 'blip' | 'silent'
const SPEEDS = [0.85, 1, 1.15, 1.3] as const

interface ChaiTutorModalProps {
  lessons: ChaiLesson[]
  initialLessonIndex: number
  onClose: () => void
}

function pickPreferredVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null
  return (
    voices.find((v) => /^en[-_]IN/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang) && /google|natural|samantha|aria|jenny|ravi|heera|neerja/i.test(v.name)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    voices[0]
  )
}

export default function ChaiTutorModal({ lessons, initialLessonIndex, onClose }: ChaiTutorModalProps) {
  const [lessonIdx, setLessonIdx] = useState(initialLessonIndex)
  const [beatIdx, setBeatIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [autoNext, setAutoNext] = useState(true)
  const [audioMode, setAudioMode] = useState<AudioMode>(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window ? 'voice' : 'blip',
  )
  const [speedIdx, setSpeedIdx] = useState(1) // 1.0x
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('')
  const [spokenRatio, setSpokenRatio] = useState(0)
  const [voiceNote, setVoiceNote] = useState<string | null>(null)

  const runIdRef = useRef(0)
  const timerRef = useRef<number | null>(null)
  const progressRef = useRef<number | null>(null)
  const isPlayingRef = useRef(false)
  const autoNextRef = useRef(autoNext)
  autoNextRef.current = autoNext

  const {
    chaiHat,
    clearedUnits,
    darkMode,
    paperStyle,
    isConceptMastered,
    toggleConcept,
    isTSOSolved,
    toggleTSO,
    isLabSigned,
    toggleLab,
  } = useStore()

  const lesson = lessons[Math.min(Math.max(0, lessonIdx), lessons.length - 1)]
  const beat: LessonBeat | undefined = lesson?.beats[Math.min(beatIdx, (lesson?.beats.length ?? 1) - 1)]
  const speed = SPEEDS[speedIdx]

  const hatDef = CHAI_HATS.find((h) => h.id === chaiHat)
  const activeHat: ChaiHat = hatDef && clearedUnits.length >= hatDef.unitsRequired ? chaiHat : 'none'
  const shades =
    (darkMode && paperStyle !== 'dmg' && paperStyle !== 'gold') ||
    paperStyle === 'blueprint' ||
    paperStyle === 'synthwave'

  const words = useMemo(() => (beat?.speech ? beat.speech.split(/\s+/).filter(Boolean) : []), [beat?.speech])

  const stopPlayback = useCallback(() => {
    runIdRef.current += 1
    isPlayingRef.current = false
    setIsPlaying(false)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (progressRef.current) {
      window.clearInterval(progressRef.current)
      progressRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // ignore
      }
    }
  }, [])

  // Load browser speech synthesis voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const load = () => {
      const list = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
      setVoices(list)
      setSelectedVoiceURI((cur) => cur || pickPreferredVoice(list)?.voiceURI || '')
    }
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', load)
    }
  }, [])

  // Cleanup on unmount
  useEffect(() => () => stopPlayback(), [stopPlayback])

  const finishBeat = useCallback(
    (myRun: number, currentLessonIdx: number, currentBeatIdx: number) => {
      if (runIdRef.current !== myRun) return
      if (progressRef.current) {
        window.clearInterval(progressRef.current)
        progressRef.current = null
      }
      setSpokenRatio(1)
      const curLesson = lessons[currentLessonIdx]
      if (!autoNextRef.current || !curLesson) {
        isPlayingRef.current = false
        setIsPlaying(false)
        return
      }
      if (currentBeatIdx + 1 < curLesson.beats.length) {
        timerRef.current = window.setTimeout(() => {
          if (runIdRef.current !== myRun) return
          sfx.tick()
          setSpokenRatio(0)
          setBeatIdx(currentBeatIdx + 1)
        }, 650)
      } else {
        isPlayingRef.current = false
        setIsPlaying(false)
      }
    },
    [lessons],
  )

  const speakBeat = useCallback(
    (targetLessonIdx: number, targetBeatIdx: number, fromUserClick = false, overrideMode?: AudioMode) => {
      const targetLesson = lessons[targetLessonIdx]
      const targetBeat = targetLesson?.beats[targetBeatIdx]
      if (!targetBeat) return

      stopPlayback()
      const myRun = runIdRef.current
      isPlayingRef.current = true
      setIsPlaying(true)
      setSpokenRatio(0)
      if (!overrideMode) setVoiceNote(null)

      const mode = overrideMode ?? audioMode
      const text = targetBeat.speech
      const totalChars = Math.max(1, text.length)
      const estDurationMs = Math.max(2200, Math.round(((totalChars / 14.5) * 1000) / speed))

      const canVoice =
        mode === 'voice' &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined'

      if (!canVoice) {
        const started = performance.now()
        let blipCount = 0
        progressRef.current = window.setInterval(() => {
          if (runIdRef.current !== myRun) return
          const ratio = Math.min(1, (performance.now() - started) / estDurationMs)
          setSpokenRatio(ratio)
          if (mode === 'blip' && ratio < 0.96) {
            const ch = text.charCodeAt(Math.floor(ratio * (text.length - 1))) || blipCount
            sfx.talkBlip(ch + blipCount)
            blipCount += 1
          }
        }, 105)
        timerRef.current = window.setTimeout(() => finishBeat(myRun, targetLessonIdx, targetBeatIdx), estDurationMs)
        return
      }

      const chunks = chunkForSpeech(text, 210)
      if (chunks.length === 0) {
        finishBeat(myRun, targetLessonIdx, targetBeatIdx)
        return
      }

      const voiceList = window.speechSynthesis.getVoices()
      const chosenVoice =
        voiceList.find((v) => v.voiceURI === selectedVoiceURI) || pickPreferredVoice(voiceList)

      let consumedChars = 0
      let startedAny = false
      let boundarySeen = false
      const startWall = performance.now()

      // Smooth caption fallback if browser doesn't emit onboundary
      progressRef.current = window.setInterval(() => {
        if (runIdRef.current !== myRun || boundarySeen) return
        const ratio = Math.min(0.98, (performance.now() - startWall) / estDurationMs)
        setSpokenRatio(ratio)
      }, 120)

      // Guard against browsers blocking autoplay or lacking system TTS voices
      timerRef.current = window.setTimeout(() => {
        if (runIdRef.current !== myRun || startedAny) return
        if (window.speechSynthesis.speaking) return
        if (fromUserClick) {
          setAudioMode('blip')
          setVoiceNote('No system voice responded — using 8-Bit Chai blips!')
          speakBeat(targetLessonIdx, targetBeatIdx, true, 'blip')
        } else {
          // Autoplay blocked on first open: pause politely so user can tap Play
          stopPlayback()
          setVoiceNote('Tap Play (or press Space) to hear Chai-mon read aloud!')
        }
      }, 900)

      const speakChunk = (ci: number) => {
        if (runIdRef.current !== myRun) return
        if (ci >= chunks.length) {
          finishBeat(myRun, targetLessonIdx, targetBeatIdx)
          return
        }
        const chunkText = chunks[ci]
        const utt = new SpeechSynthesisUtterance(chunkText)
        if (chosenVoice) {
          utt.voice = chosenVoice
          utt.lang = chosenVoice.lang
        } else {
          utt.lang = 'en-IN'
        }
        utt.rate = speed
        utt.pitch = 1.06

        utt.onstart = () => {
          startedAny = true
          if (timerRef.current) {
            window.clearTimeout(timerRef.current)
            timerRef.current = null
          }
        }
        utt.onboundary = (ev) => {
          if (runIdRef.current !== myRun) return
          if (typeof ev.charIndex === 'number') {
            boundarySeen = true
            setSpokenRatio(Math.min(1, (consumedChars + ev.charIndex + 4) / totalChars))
          }
        }
        utt.onend = () => {
          if (runIdRef.current !== myRun) return
          consumedChars += chunkText.length + 1
          setSpokenRatio(Math.min(1, consumedChars / totalChars))
          speakChunk(ci + 1)
        }
        utt.onerror = () => {
          if (runIdRef.current !== myRun) return
          if (!startedAny) {
            setAudioMode('blip')
            setVoiceNote('Browser voice unavailable — switched to 8-Bit Chai blips!')
          }
          stopPlayback()
        }
        window.speechSynthesis.speak(utt)
      }

      speakChunk(0)
    },
    [audioMode, finishBeat, lessons, selectedVoiceURI, speed, stopPlayback],
  )

  // Continue playing automatically whenever beatIdx / lessonIdx advances while playing
  const initialMountRef = useRef(true)
  useEffect(() => {
    if (initialMountRef.current) {
      initialMountRef.current = false
      speakBeat(lessonIdx, beatIdx, false)
      return
    }
    if (isPlayingRef.current) {
      speakBeat(lessonIdx, beatIdx, true)
    } else {
      setSpokenRatio(0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonIdx, beatIdx])

  const goBeat = useCallback(
    (next: number) => {
      if (!lesson) return
      const clamped = Math.min(Math.max(0, next), lesson.beats.length - 1)
      if (clamped === beatIdx) return
      const wasPlaying = isPlayingRef.current
      stopPlayback()
      sfx.tick()
      setBeatIdx(clamped)
      if (wasPlaying) {
        isPlayingRef.current = true
      }
    },
    [beatIdx, lesson, stopPlayback],
  )

  const goLesson = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(0, next), lessons.length - 1)
      if (clamped === lessonIdx) return
      stopPlayback()
      sfx.pop()
      setBeatIdx(0)
      setLessonIdx(clamped)
      isPlayingRef.current = true
    },
    [lessonIdx, lessons.length, stopPlayback],
  )

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      sfx.click()
      stopPlayback()
    } else {
      sfx.pop()
      speakBeat(lessonIdx, beatIdx, true)
    }
  }, [beatIdx, lessonIdx, speakBeat, stopPlayback])

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return
      if (e.key === 'Escape') {
        stopPlayback()
        onClose()
      } else if (e.key === ' ') {
        e.preventDefault()
        togglePlay()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goBeat(beatIdx + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goBeat(beatIdx - 1)
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        speakBeat(lessonIdx, beatIdx, true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [beatIdx, goBeat, lessonIdx, onClose, speakBeat, stopPlayback, togglePlay])

  if (!lesson || !beat) return null

  const isDone =
    lesson.kind === 'concept'
      ? isConceptMastered(lesson.courseCode, lesson.itemKey)
      : lesson.kind === 'tso'
        ? isTSOSolved(lesson.courseCode, lesson.itemKey)
        : isLabSigned(lesson.courseCode, lesson.itemKey)

  const handleMarkDone = () => {
    let nowDone = false
    if (lesson.kind === 'concept') nowDone = toggleConcept(lesson.courseCode, lesson.itemKey)
    else if (lesson.kind === 'tso') nowDone = toggleTSO(lesson.courseCode, lesson.itemKey)
    else nowDone = toggleLab(lesson.courseCode, lesson.itemKey)
    if (nowDone) {
      sfx.stamp()
      confetti({ particleCount: 28, spread: 60, origin: { y: 0.65 }, colors: [lesson.accent, '#FFE14D', '#4DFF88'] })
    } else {
      sfx.click()
    }
  }

  const activeWordCount = isPlaying || spokenRatio > 0 ? Math.max(1, Math.ceil(spokenRatio * words.length)) : 0

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-2 sm:p-4 backdrop-blur-[3px] no-print"
      onClick={() => {
        stopPlayback()
        onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Chai-mon explains ${lesson.title}`}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="zine-card flex w-full max-w-4xl max-h-[94vh] flex-col overflow-hidden bg-[var(--bg-paper)]"
      >
        {/* TOP HEADER BAR */}
        <div
          className="ink-on-bright flex items-center justify-between gap-2 border-b-[3px] border-[var(--border-ink)] px-3.5 py-2.5 sm:px-5"
          style={{ backgroundColor: lesson.accent }}
        >
          <div className="min-w-0 flex items-center gap-2.5">
            <span className="zine-pill bg-[#141414] text-[#FFE14D] px-2 py-0.5 text-[10px] shrink-0">
              CHAI-MON TUTOR
            </span>
            <span className="zine-pill bg-[#fffdf7] text-[#141414] px-2 py-0.5 text-[10px] shrink-0 hidden sm:inline">
              {lesson.badge}
            </span>
            {lessons.length > 1 && (
              <span className="font-mono-zine text-[10px] font-bold shrink-0">
                ({lessonIdx + 1}/{lessons.length})
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {lessons.length > 1 && (
              <>
                <button
                  type="button"
                  disabled={lessonIdx <= 0}
                  onClick={() => goLesson(lessonIdx - 1)}
                  className="zine-pill bg-[#fffdf7] text-[#141414] px-2 py-0.5 text-[10px] disabled:opacity-40"
                  title="Previous topic"
                >
                  ← Prev Topic
                </button>
                <button
                  type="button"
                  disabled={lessonIdx >= lessons.length - 1}
                  onClick={() => goLesson(lessonIdx + 1)}
                  className="zine-pill bg-[#fffdf7] text-[#141414] px-2 py-0.5 text-[10px] disabled:opacity-40"
                  title="Next topic"
                >
                  Next Topic →
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                sfx.click()
                stopPlayback()
                onClose()
              }}
              className="zine-btn bg-[#fffdf7] text-[#141414] p-1"
              aria-label="Close Chai-mon tutor"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* STORY-STYLE BEAT PROGRESS SEGMENTS */}
        <div className="flex gap-1 bg-[#1b142e] px-3.5 py-2 sm:px-5">
          {lesson.beats.map((_b, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goBeat(i)}
              className="group relative h-2.5 flex-1 overflow-hidden bg-white/15 cursor-pointer"
              aria-label={`Go to slide ${i + 1} of ${lesson.beats.length}`}
            >
              <div
                className="h-full transition-all duration-150"
                style={{
                  backgroundColor: i <= beatIdx ? '#FFE14D' : 'transparent',
                  width: i < beatIdx ? '100%' : i === beatIdx ? `${Math.max(12, Math.round(spokenRatio * 100))}%` : '0%',
                }}
              />
            </button>
          ))}
        </div>

        {/* SCROLLABLE CHALKBOARD STAGE */}
        <div className="flex-1 overflow-y-auto bg-[#15372c] text-[#f8f5e6] p-4 sm:p-6 shadow-[inset_0_0_48px_rgba(0,0,0,0.45)] border-b-[6px] border-[#8c5a2b]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.id}-${beatIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-block border-2 border-[#ffe14d] bg-[#0e261e] px-2.5 py-0.5 font-mono-zine text-[10px] font-bold uppercase tracking-wider text-[#ffe14d]">
                  {beat.kicker}
                </span>
                <span className="font-mono-zine text-[10px] text-[#f8f5e6]/70">
                  SLIDE {beatIdx + 1} / {lesson.beats.length}
                </span>
              </div>

              {/* INTRO BEAT */}
              {beat.kind === 'intro' && (
                <div className="grid gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-6 space-y-3">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-[#fffdf7]">
                      <RichText text={beat.title} />
                    </h2>
                    <div className="border-l-4 border-[#ffe14d] bg-black/20 p-3 text-sm sm:text-base leading-relaxed text-[#f8f5e6]/95">
                      <RichText text={beat.body} />
                    </div>
                    {beat.extra && (
                      <div className="border border-dashed border-[#47d1ff]/70 bg-[#0d241c] p-2.5 text-xs sm:text-sm text-[#c7f0ff]">
                        <RichText text={beat.extra} />
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-6">
                    <ChaiVisualStage scene={beat.scene} accent={lesson.accent} step={beatIdx} />
                  </div>
                </div>
              )}

              {/* DIAGRAM SPOTLIGHT BEAT */}
              {beat.kind === 'diagram' && (
                <div className="space-y-3">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#fffdf7]">{beat.title}</h3>
                  <div className="relative">
                    <ConceptDiagram id={beat.diagram} accent={lesson.accent} />
                    <motion.div
                      className="pointer-events-none absolute top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border-[3px] border-[#ff4d9d] shadow-[0_0_16px_#ff4d9d]"
                      animate={{ left: ['12%', '48%', '82%', '48%', '12%'] }}
                      transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                    />
                  </div>
                  <div className="bg-black/25 px-3.5 py-2 text-xs sm:text-sm text-[#f8f5e6]/90">
                    <RichText text={beat.caption} />
                  </div>
                </div>
              )}

              {/* VISUAL POINTS MAP BEAT */}
              {beat.kind === 'points' && (
                <div className="grid gap-4 md:grid-cols-12 items-start">
                  <div className="md:col-span-7 space-y-2">
                    {beat.allPoints.map((pt, i) => {
                      const active = i === beat.activeIndex
                      const seen = i < beat.activeIndex
                      const { lead, rest } = extractLeadTerm(pt)
                      return (
                        <motion.div
                          key={i}
                          animate={{ scale: active ? 1.02 : 0.98, opacity: active ? 1 : seen ? 0.72 : 0.35 }}
                          className={`border-2 p-3 transition-colors ${
                            active
                              ? 'border-[#ffe14d] bg-[#fffdf7] text-[#18122b] shadow-[4px_4px_0_#18122b]'
                              : 'border-white/20 bg-black/20 text-[#f8f5e6]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center border-2 border-[#18122b] font-mono-zine text-xs font-bold ${
                                active ? 'bg-[#ffe14d] text-[#18122b]' : seen ? 'bg-[#4dff88] text-[#18122b]' : 'bg-white/15 text-white'
                              }`}
                            >
                              {seen ? '✓' : i + 1}
                            </span>
                            <div className="text-xs sm:text-sm leading-relaxed">
                              {lead && (
                                <span
                                  className={`mr-1.5 inline-block px-1.5 py-0.5 font-mono-zine text-[10px] font-bold uppercase ${
                                    active ? 'bg-[#18122b] text-[#ffe14d]' : 'bg-white/15 text-[#ffe14d]'
                                  }`}
                                >
                                  <RichText text={lead} />
                                </span>
                              )}
                              <RichText text={lead ? rest : pt} />
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                  <div className="md:col-span-5 space-y-2">
                    <ChaiVisualStage scene={beat.scene} accent={lesson.accent} step={beat.activeIndex} />
                    <div className="text-center font-mono-zine text-[10px] text-[#ffe14d]/85">
                      ↑ Watch how idea #{beat.activeIndex + 1} fits the picture
                    </div>
                  </div>
                </div>
              )}

              {/* FORMULA SPOTLIGHT BEAT */}
              {beat.kind === 'formulas' && (
                <div className="space-y-4">
                  <motion.div
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    className="border-[3px] border-[#ffe14d] bg-[#fffdf7] text-[#18122b] p-5 sm:p-7 text-center shadow-[6px_6px_0_#18122b]"
                  >
                    <div className="font-mono-zine text-xs font-bold uppercase tracking-wider text-[#c92a76] mb-2">
                      ★ {beat.formulas[beat.activeIndex].label}
                    </div>
                    <MathBlock expr={beat.formulas[beat.activeIndex].expr} className="text-lg sm:text-2xl py-2" />
                    {beat.formulas[beat.activeIndex].note && (
                      <div className="mt-2 inline-block border border-[#18122b]/30 bg-[#fff6cc] px-3 py-1 text-xs sm:text-sm font-medium">
                        <RichText text={beat.formulas[beat.activeIndex].note!} />
                      </div>
                    )}
                  </motion.div>
                  {beat.formulas.length > 1 && (
                    <div className="grid gap-2 sm:grid-cols-3 text-xs">
                      {beat.formulas.map((f, i) => (
                        <div
                          key={i}
                          className={`border px-2.5 py-1.5 font-mono-zine truncate ${
                            i === beat.activeIndex
                              ? 'border-[#ffe14d] bg-[#ffe14d]/20 text-[#ffe14d] font-bold'
                              : 'border-white/20 text-white/60'
                          }`}
                        >
                          {i + 1}. {f.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TABLE COMPARISON BEAT */}
              {beat.kind === 'table' && (
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#fffdf7]">{beat.title}</h3>
                  <div className="bg-[var(--bg-paper)] text-[var(--ink)] p-1">
                    <DataTable table={beat.table} accent={lesson.accent} />
                  </div>
                </div>
              )}

              {/* CHAI-BREAK ANALOGY BEAT */}
              {beat.kind === 'analogy' && (
                <div className="grid gap-4 sm:grid-cols-11 items-center py-2">
                  <div className="sm:col-span-4 border-2 border-[#47d1ff] bg-[#0e261e] p-4 text-center space-y-2">
                    <div className="font-mono-zine text-[10px] font-bold text-[#47d1ff]">TEXTBOOK IDEA</div>
                    <div className="font-display text-sm sm:text-base font-extrabold text-[#fffdf7]">
                      <RichText text={beat.topicTitle} />
                    </div>
                  </div>
                  <div className="sm:col-span-1 text-center font-poster text-xl text-[#ffe14d]">≈</div>
                  <motion.div
                    initial={{ rotate: -1.5, scale: 0.96 }}
                    animate={{ rotate: 0, scale: 1 }}
                    className="sm:col-span-6 border-[3px] border-[#18122b] bg-[#ffe885] text-[#18122b] p-4 sm:p-5 shadow-[5px_5px_0_#18122b] space-y-2"
                  >
                    <div className="flex items-center gap-1.5 font-mono-zine text-[11px] font-bold uppercase text-[#a64b00]">
                      <Coffee className="h-4 w-4" /> REAL-LIFE / CHAI ANALOGY
                    </div>
                    <div className="text-sm sm:text-base font-medium leading-relaxed">
                      <RichText text={beat.analogy} />
                    </div>
                  </motion.div>
                </div>
              )}

              {/* EXAM TRAP BEAT */}
              {beat.kind === 'trap' && (
                <motion.div
                  initial={{ scale: 0.94 }}
                  animate={{ scale: 1 }}
                  className="mx-auto max-w-2xl border-[3px] border-[#ff5ca8] bg-[#3b1020] p-5 sm:p-6 shadow-[6px_6px_0_#18122b] space-y-3"
                >
                  <div className="flex items-center gap-2 font-poster text-xs sm:text-sm text-[#ffe14d]">
                    <AlertTriangle className="h-5 w-5 text-[#ff5ca8] animate-bounce" />
                    {beat.title}
                  </div>
                  <div className="text-sm sm:text-base leading-relaxed text-[#fff5f8]">
                    <RichText text={beat.trap} />
                  </div>
                </motion.div>
              )}

              {/* TSO STEP LADDER BEAT */}
              {beat.kind === 'step' && (
                <div className="grid gap-4 md:grid-cols-12 items-start">
                  <div className="md:col-span-4 space-y-1.5">
                    {beat.stepLabels.map((lbl, i) => {
                      const active = i === beat.stepIndex
                      const done = i < beat.stepIndex
                      return (
                        <div
                          key={i}
                          className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs ${
                            active
                              ? 'border-[#ffe14d] bg-[#ffe14d] text-[#18122b] font-bold'
                              : done
                                ? 'border-[#4dff88]/60 bg-[#4dff88]/15 text-[#4dff88]'
                                : 'border-white/15 bg-black/20 text-white/50'
                          }`}
                        >
                          <span className="font-mono-zine font-bold">{done ? '✓' : i + 1}.</span>
                          <span className="truncate">{lbl}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="md:col-span-8 border-[3px] border-[#ffe14d] bg-[#fffdf7] text-[#18122b] p-4 sm:p-5 shadow-[5px_5px_0_#18122b] space-y-2">
                    <div className="font-display text-base sm:text-lg font-extrabold flex items-center gap-2">
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#18122b] font-mono-zine text-xs"
                        style={{ backgroundColor: lesson.accent }}
                      >
                        {beat.stepIndex + 1}
                      </span>
                      {beat.stepLabel}
                    </div>
                    <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                      <RichText text={beat.stepDetail} />
                    </div>
                  </div>
                </div>
              )}

              {/* RECAP / COMPLETE BEAT */}
              {beat.kind === 'recap' && (
                <div className="mx-auto max-w-2xl space-y-3 text-center">
                  <Trophy className="mx-auto h-9 w-9 text-[#ffe14d]" />
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#fffdf7]">
                    <RichText text={beat.title} />
                  </h3>
                  <div className="border-[3px] border-[#4dff88] bg-[#fffdf7] text-[#18122b] p-4 text-sm sm:text-base font-medium shadow-[5px_5px_0_#18122b] text-left">
                    <RichText text={beat.highlight} />
                  </div>
                  {beat.keyFormula && (
                    <div className="text-left text-[var(--ink)]">
                      <FormulaCard item={beat.keyFormula} accent={lesson.accent} />
                    </div>
                  )}
                  {beat.tldr && (
                    <div className="border-2 border-[#ffe14d]/70 bg-black/30 p-3 text-xs sm:text-sm text-left">
                      <strong className="font-mono-zine text-[#ffe14d]">TL;DR: </strong>
                      <RichText text={beat.tldr} />
                    </div>
                  )}
                  {beat.tip && (
                    <div className="text-xs text-[#c7f0ff]">
                      <RichText text={beat.tip} />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleMarkDone}
                      className={`zine-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm ${
                        isDone ? 'bg-[#4dff88] ink-on-bright' : 'bg-[#ffe14d] ink-on-bright'
                      }`}
                    >
                      {isDone ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                      {isDone
                        ? 'SAVED AS DONE!'
                        : lesson.kind === 'concept'
                          ? 'Mark Topic Read (+25 XP)'
                          : lesson.kind === 'tso'
                            ? 'Stamp TSO Solved (+100 XP)'
                            : 'Sign Lab (+75 XP)'}
                    </button>
                    {lessonIdx + 1 < lessons.length && (
                      <button
                        type="button"
                        onClick={() => goLesson(lessonIdx + 1)}
                        className="zine-btn bg-[#47d1ff] ink-on-bright inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm"
                      >
                        Next Topic <SkipForward className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CHAI-MON TEACHER + LIVE SPEECH BUBBLE */}
        <div className="flex items-end gap-3 bg-[var(--bg-subtle)] px-3.5 py-3 sm:px-5 border-b-[2.5px] border-[var(--border-ink)]">
          <motion.div
            animate={isPlaying ? { y: [0, -5, 0], rotate: [-2, 2, -2] } : { y: 0, rotate: 0 }}
            transition={isPlaying ? { repeat: Infinity, duration: 0.55 } : { duration: 0.2 }}
            className="shrink-0 text-[var(--ink)]"
          >
            <ChaiMonSvg
              mood={beat.mood}
              shades={shades}
              hat={activeHat}
              talking={isPlaying}
              pointing
              className="h-16 w-20 sm:h-20 sm:w-24"
            />
          </motion.div>
          <div className="relative min-w-0 flex-1 border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs sm:text-sm leading-relaxed shadow-[3px_3px_0_var(--shadow-ink)]">
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="font-mono-zine text-[10px] font-bold uppercase text-[#FF6B2B]">
                CHAI-MON {isPlaying ? '· SPEAKING…' : '· READY'}
              </span>
              {voiceNote && (
                <span className="font-mono-zine text-[10px] text-[#c92a76] font-bold">{voiceNote}</span>
              )}
            </div>
            <p className="max-h-20 overflow-y-auto pr-1">
              {words.map((w, i) => (
                <span
                  key={i}
                  className={
                    i === activeWordCount - 1 && isPlaying
                      ? 'bg-[#FFE14D] text-[#18122b] font-bold px-0.5'
                      : i < activeWordCount
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--ink-soft)]'
                  }
                >
                  {w}{' '}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* PLAYBACK & VOICE CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-paper)] px-3.5 py-2.5 sm:px-5 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={beatIdx <= 0}
              onClick={() => goBeat(beatIdx - 1)}
              className="zine-btn bg-[var(--bg-subtle)] p-2 disabled:opacity-40"
              aria-label="Previous slide"
              title="Previous slide (←)"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className={`zine-btn inline-flex items-center gap-1.5 px-3.5 py-2 font-mono-zine font-bold ${
                isPlaying ? 'bg-[#FF4D9D] text-white' : 'bg-[#4DFF88] ink-on-bright'
              }`}
              title="Play / Pause (Space)"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => speakBeat(lessonIdx, beatIdx, true)}
              className="zine-btn bg-[var(--bg-subtle)] p-2"
              aria-label="Replay slide"
              title="Replay slide (R)"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={beatIdx >= lesson.beats.length - 1}
              onClick={() => goBeat(beatIdx + 1)}
              className="zine-btn bg-[var(--bg-subtle)] p-2 disabled:opacity-40"
              aria-label="Next slide"
              title="Next slide (→)"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Audio mode cycle */}
            <button
              type="button"
              onClick={() => {
                sfx.tick()
                stopPlayback()
                setAudioMode((m) => (m === 'voice' ? 'blip' : m === 'blip' ? 'silent' : 'voice'))
              }}
              className="zine-pill bg-[var(--bg-subtle)] inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
              title="Switch audio mode: Spoken Voice / 8-Bit Blips / Silent"
            >
              {audioMode === 'silent' ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {audioMode === 'voice' ? 'Voice' : audioMode === 'blip' ? '8-Bit' : 'Silent'}
            </button>

            {/* Voice picker */}
            {audioMode === 'voice' && voices.length > 0 && (
              <select
                value={selectedVoiceURI}
                onChange={(e) => {
                  setSelectedVoiceURI(e.target.value)
                  if (isPlayingRef.current) stopPlayback()
                }}
                aria-label="Select Chai-mon voice"
                className="max-w-[130px] sm:max-w-[170px] truncate border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] px-1.5 py-1 text-[10px] font-mono-zine font-bold"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name.replace(/Microsoft |Google /g, '')} ({v.lang})
                  </option>
                ))}
              </select>
            )}

            {/* Speed */}
            <button
              type="button"
              onClick={() => {
                sfx.tick()
                setSpeedIdx((i) => (i + 1) % SPEEDS.length)
              }}
              className="zine-pill bg-[var(--bg-subtle)] px-2 py-1 text-[10px]"
              title="Reading speed"
            >
              {speed}×
            </button>

            {/* Auto-advance */}
            <button
              type="button"
              onClick={() => {
                sfx.tick()
                setAutoNext((a) => !a)
              }}
              className={`zine-pill px-2 py-1 text-[10px] ${
                autoNext ? 'bg-[#FFE14D] ink-on-bright' : 'bg-[var(--bg-subtle)]'
              }`}
              title="Automatically move to the next slide after speaking"
            >
              Auto {autoNext ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
