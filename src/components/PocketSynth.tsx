import { useCallback, useEffect, useRef, useState } from 'react'
import { Music, Pause, Play, RotateCcw, Volume2 } from 'lucide-react'
import { sfx } from '../lib/sound'

interface PianoKey {
  note: string
  freq: number
  key: string
  black?: boolean
}

const KEYS: PianoKey[] = [
  { note: 'C4', freq: 261.63, key: 'A' },
  { note: 'C#', freq: 277.18, key: 'W', black: true },
  { note: 'D4', freq: 293.66, key: 'S' },
  { note: 'D#', freq: 311.13, key: 'E', black: true },
  { note: 'E4', freq: 329.63, key: 'D' },
  { note: 'F4', freq: 349.23, key: 'F' },
  { note: 'F#', freq: 369.99, key: 'T', black: true },
  { note: 'G4', freq: 392.0, key: 'G' },
  { note: 'G#', freq: 415.3, key: 'Y', black: true },
  { note: 'A4', freq: 440.0, key: 'H' },
  { note: 'A#', freq: 466.16, key: 'U', black: true },
  { note: 'B4', freq: 493.88, key: 'J' },
  { note: 'C5', freq: 523.25, key: 'K' },
]

const WAVES: { id: OscillatorType; label: string }[] = [
  { id: 'square', label: 'SQUARE (NES)' },
  { id: 'triangle', label: 'TRIANGLE' },
  { id: 'sawtooth', label: 'SAWTOOTH' },
  { id: 'sine', label: 'SINE' },
]

const DRUM_ROWS: { id: 'kick' | 'snare' | 'hat'; label: string; color: string }[] = [
  { id: 'hat', label: 'HI-HAT', color: '#47D1FF' },
  { id: 'snare', label: 'SNARE', color: '#FF4D9D' },
  { id: 'kick', label: 'KICK', color: '#FFE14D' },
]

const STARTER_PATTERN: Record<'kick' | 'snare' | 'hat', boolean[]> = {
  hat: [true, false, true, true, true, false, true, false],
  snare: [false, false, true, false, false, false, true, false],
  kick: [true, false, false, false, true, true, false, false],
}

export function PocketSynth() {
  const [wave, setWave] = useState<OscillatorType>('square')
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [pattern, setPattern] = useState(() => ({
    hat: [...STARTER_PATTERN.hat],
    snare: [...STARTER_PATTERN.snare],
    kick: [...STARTER_PATTERN.kick],
  }))
  const patternRef = useRef(pattern)
  patternRef.current = pattern
  const [playing, setPlaying] = useState(false)
  const [bpm, setBpm] = useState(124)
  const [step, setStep] = useState(-1)

  const triggerNote = useCallback(
    (k: PianoKey) => {
      sfx.playNote(k.freq, wave, 0.3)
      setActiveKey(k.note)
      window.setTimeout(() => setActiveKey((cur) => (cur === k.note ? null : cur)), 150)
    },
    [wave],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const found = KEYS.find((k) => k.key.toLowerCase() === e.key.toLowerCase())
      if (found) triggerNote(found)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [triggerNote])

  useEffect(() => {
    if (!playing) {
      setStep(-1)
      return
    }
    let idx = 0
    const ms = Math.round((60 / bpm / 2) * 1000)
    const tick = () => {
      setStep(idx)
      const p = patternRef.current
      if (p.kick[idx]) sfx.drum('kick')
      if (p.snare[idx]) sfx.drum('snare')
      if (p.hat[idx]) sfx.drum('hat')
      idx = (idx + 1) % 8
    }
    tick()
    const id = window.setInterval(tick, ms)
    return () => window.clearInterval(id)
  }, [playing, bpm])

  const toggleCell = (row: 'kick' | 'snare' | 'hat', col: number) => {
    sfx.tick()
    setPattern((prev) => ({
      ...prev,
      [row]: prev[row].map((v, i) => (i === col ? !v : v)),
    }))
  }

  return (
    <div className="zine-card overflow-hidden">
      <div className="ink-on-bright halftone-dark border-b-[3px] border-[var(--border-ink)] bg-[#C084FC] p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="zine-pill bg-[#18122b] text-[#FFE14D] px-2 py-0.5 text-[10px]">
            10-UNIT REWARD · PLAYABLE
          </span>
          <h2 className="font-poster text-lg sm:text-xl mt-1 flex items-center gap-2">
            <Music className="h-5 w-5" /> 8-BIT POCKET SYNTH
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {WAVES.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => { sfx.tick(); setWave(w.id) }}
              className={`zine-pill px-2 py-1 text-[9px] ${
                wave === w.id ? 'bg-[#18122b] text-[#FFE14D]' : 'bg-[#fffdf7] text-[#18122b]'
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Keyboard */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono-zine text-[var(--ink-soft)]">
            <span className="inline-flex items-center gap-1"><Volume2 className="h-3.5 w-3.5" /> Tap keys or press A–K on your keyboard</span>
            <span>{activeKey ?? 'READY'}</span>
          </div>
          <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5 overflow-x-auto pb-1">
            {KEYS.map((k) => {
              const pressed = activeKey === k.note
              return (
                <button
                  key={k.note}
                  type="button"
                  onPointerDown={() => triggerNote(k)}
                  className={`flex flex-col items-center justify-between border-[2.5px] border-[var(--border-ink)] py-3 px-1 transition-transform ${
                    k.black
                      ? 'bg-[#18122b] text-[#fffdf7] h-20'
                      : 'bg-[#fffdf7] text-[#18122b] h-24'
                  } ${pressed ? 'translate-y-1 bg-[#FFE14D] text-[#18122b]' : 'shadow-[3px_3px_0_var(--shadow-ink)]'}`}
                >
                  <span className="font-mono-zine text-[9px] opacity-70">{k.key}</span>
                  <span className="font-mono-zine text-[10px] font-bold">{k.note}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 8-Step Mini Drum Sequencer */}
        <div className="zine-card-sm bg-[var(--bg-subtle)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className={`zine-btn ink-on-bright inline-flex items-center gap-1.5 px-3 py-1.5 text-xs ${
                  playing ? 'bg-[#FF4D9D]' : 'bg-[#4DFF88]'
                }`}
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'STOP BEAT' : 'PLAY BEAT'}
              </button>
              <button
                type="button"
                onClick={() => sfx.drum('zap')}
                className="zine-btn ink-on-bright bg-[#FF6B2B] px-3 py-1.5 text-xs"
              >
                LASER ZAP!
              </button>
              <button
                type="button"
                onClick={() =>
                  setPattern({
                    hat: [...STARTER_PATTERN.hat],
                    snare: [...STARTER_PATTERN.snare],
                    kick: [...STARTER_PATTERN.kick],
                  })
                }
                className="zine-pill bg-[var(--bg-paper)] p-1.5"
                title="Reset starter beat"
                aria-label="Reset starter beat"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
            <label className="flex items-center gap-2 font-mono-zine text-[11px]">
              <span>{bpm} BPM</span>
              <input
                type="range"
                min={86}
                max={168}
                step={2}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="w-24"
              />
            </label>
          </div>

          <div className="space-y-2">
            {DRUM_ROWS.map((row) => (
              <div key={row.id} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => sfx.drum(row.id)}
                  className="w-16 shrink-0 zine-pill bg-[var(--bg-paper)] px-1.5 py-1 text-[9px] text-center"
                >
                  {row.label}
                </button>
                <div className="grid flex-1 grid-cols-8 gap-1.5">
                  {pattern[row.id].map((on, col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => toggleCell(row.id, col)}
                      className={`h-8 border-2 border-[var(--border-ink)] transition-transform ${
                        step === col ? 'ring-2 ring-[#FF4D9D] -translate-y-0.5' : ''
                      } ${on ? '' : 'bg-[var(--bg-paper)] opacity-75'}`}
                      style={on ? { backgroundColor: row.color } : undefined}
                      aria-label={`${row.label} step ${col + 1} ${on ? 'on' : 'off'}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
