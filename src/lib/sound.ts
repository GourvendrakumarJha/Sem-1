export type SoundPack = 'funky' | 'arcade' | 'lofi'

class SoundEngine {
  private ctx: AudioContext | null = null
  private muted = false
  private volume = 0.55
  private pack: SoundPack = 'funky'
  private lastTick = 0

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx()
      } catch {
        return null
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public configure(opts: { muted?: boolean; volume?: number; pack?: SoundPack }) {
    if (typeof opts.muted === 'boolean') this.muted = opts.muted
    if (typeof opts.volume === 'number') this.volume = Math.max(0, Math.min(1, opts.volume))
    if (opts.pack) this.pack = opts.pack
  }

  public isMuted() {
    return this.muted
  }

  private gainLevel(base: number) {
    return Math.max(0.0001, base * this.volume)
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gain = 0.14,
    delay = 0,
    freqEnd?: number
  ) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const amp = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + duration)
    }
    const g = this.gainLevel(gain)
    amp.gain.setValueAtTime(0.0001, now)
    amp.gain.linearRampToValueAtTime(g, now + 0.008)
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    osc.connect(amp)
    amp.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  private noise(duration: number, filterFreq: number, q: number, gain: number, delay = 0) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime + delay
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration))
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(filterFreq, now)
    filter.Q.setValueAtTime(q, now)
    const amp = ctx.createGain()
    amp.gain.setValueAtTime(0.0001, now)
    amp.gain.linearRampToValueAtTime(this.gainLevel(gain), now + 0.006)
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    src.connect(filter)
    filter.connect(amp)
    amp.connect(ctx.destination)
    src.start(now)
    src.stop(now + duration + 0.02)
  }

  public tick() {
    const now = performance.now()
    if (now - this.lastTick < 45) return
    this.lastTick = now
    if (this.pack === 'arcade') {
      this.tone(720, 0.03, 'square', 0.035)
    } else if (this.pack === 'lofi') {
      this.tone(420, 0.04, 'sine', 0.035, 0, 380)
    } else {
      this.tone(560, 0.035, 'triangle', 0.055, 0, 680)
    }
  }

  public click() {
    if (this.pack === 'arcade') {
      this.tone(480, 0.055, 'square', 0.06, 0, 620)
    } else if (this.pack === 'lofi') {
      this.tone(310, 0.065, 'sine', 0.075, 0, 260)
      this.noise(0.025, 1100, 1.5, 0.03)
    } else {
      // Snappy mechanical typewriter/synth pop
      this.tone(340, 0.06, 'triangle', 0.12, 0, 520)
      this.noise(0.025, 1800, 2, 0.045)
    }
  }

  public pop() {
    if (this.pack === 'arcade') {
      this.tone(380, 0.07, 'square', 0.06, 0, 760)
    } else if (this.pack === 'lofi') {
      this.tone(340, 0.11, 'sine', 0.08, 0, 480)
    } else {
      // Rubbery funky bubble pop
      this.tone(240, 0.095, 'sine', 0.16, 0, 640)
      this.tone(480, 0.06, 'triangle', 0.07, 0.02, 780)
    }
  }

  public close() {
    if (this.pack === 'arcade') {
      this.tone(580, 0.065, 'square', 0.05, 0, 260)
    } else if (this.pack === 'lofi') {
      this.tone(420, 0.09, 'sine', 0.065, 0, 270)
    } else {
      this.tone(480, 0.085, 'sine', 0.12, 0, 210)
    }
  }

  public flip() {
    if (this.pack === 'arcade') {
      this.tone(520, 0.05, 'triangle', 0.07, 0, 880)
      this.tone(720, 0.05, 'triangle', 0.05, 0.04, 1020)
    } else {
      // Crisp paper card whoosh
      this.noise(0.11, 2200, 0.9, 0.11)
      this.tone(280, 0.07, 'sine', 0.05, 0, 460)
    }
  }

  public stamp() {
    // Tactile ink stamp slam + joyful confirm ping
    if (this.pack === 'arcade') {
      this.tone(180, 0.08, 'sawtooth', 0.08, 0, 65)
      this.tone(987.77, 0.08, 'square', 0.07, 0.05)
      this.tone(1318.51, 0.18, 'square', 0.075, 0.12)
    } else if (this.pack === 'lofi') {
      this.tone(140, 0.09, 'sine', 0.13, 0, 60)
      this.noise(0.045, 700, 0.8, 0.06)
      this.tone(523.25, 0.16, 'sine', 0.075, 0.05)
      this.tone(659.25, 0.22, 'sine', 0.07, 0.11)
    } else {
      this.tone(155, 0.11, 'sine', 0.24, 0, 48)
      this.noise(0.055, 950, 0.7, 0.14)
      this.tone(523.25, 0.12, 'triangle', 0.11, 0.06)
      this.tone(783.99, 0.18, 'triangle', 0.11, 0.12)
    }
  }

  public toggle(on: boolean) {
    if (on) {
      this.tone(360, 0.05, 'triangle', 0.1, 0, 580)
      this.noise(0.02, 2600, 3, 0.04)
    } else {
      this.tone(520, 0.05, 'triangle', 0.1, 0, 300)
      this.noise(0.02, 1400, 3, 0.04)
    }
  }

  public copy() {
    this.tone(660, 0.06, 'triangle', 0.09)
    this.tone(880, 0.09, 'triangle', 0.09, 0.055)
  }

  public success() {
    if (this.pack === 'arcade') {
      const notes = [523.25, 659.25, 783.99, 1046.5]
      notes.forEach((n, i) => this.tone(n, 0.1, 'square', 0.065, i * 0.055))
    } else if (this.pack === 'lofi') {
      const notes = [392, 493.88, 587.33, 739.99]
      notes.forEach((n, i) => this.tone(n, 0.26, 'sine', 0.07, i * 0.06))
    } else {
      // Funky Cmaj9 upward pluck
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]
      notes.forEach((n, i) => this.tone(n, 0.18, 'triangle', 0.1, i * 0.048))
    }
  }

  public wrong() {
    if (this.pack === 'arcade') {
      this.tone(240, 0.14, 'sawtooth', 0.075, 0, 175)
      this.tone(175, 0.24, 'sawtooth', 0.075, 0.13, 110)
    } else if (this.pack === 'lofi') {
      this.tone(260, 0.18, 'sine', 0.08, 0, 215)
      this.tone(215, 0.25, 'sine', 0.07, 0.15, 175)
    } else {
      // Classic gentle comical womp-womp
      this.tone(293.66, 0.17, 'sawtooth', 0.07, 0, 265)
      this.tone(246.94, 0.34, 'sawtooth', 0.07, 0.17, 185)
    }
  }

  public fanfare() {
    const wave: OscillatorType = this.pack === 'arcade' ? 'square' : this.pack === 'lofi' ? 'sine' : 'triangle'
    const g = this.pack === 'arcade' ? 0.07 : this.pack === 'lofi' ? 0.085 : 0.12
    const seq: [number, number, number][] = [
      [523.25, 0.0, 0.11],
      [659.25, 0.08, 0.11],
      [783.99, 0.16, 0.11],
      [1046.5, 0.25, 0.14],
      [783.99, 0.37, 0.09],
      [1046.5, 0.46, 0.36],
      [1318.51, 0.46, 0.36],
    ]
    seq.forEach(([f, d, dur]) => this.tone(f, dur, wave, g, d))
  }

  public rouletteTick(step: number) {
    const freq = 320 + (step % 6) * 85
    this.tone(freq, 0.04, this.pack === 'arcade' ? 'square' : 'triangle', 0.07)
  }

  public note(freq: number, dur = 0.22) {
    this.tone(freq, dur, 'sine', 0.12)
    this.tone(freq * 2, dur * 0.6, 'triangle', 0.035)
  }

  public boing() {
    this.tone(190, 0.28, 'sine', 0.17, 0, 520)
    this.tone(520, 0.18, 'triangle', 0.08, 0.12, 340)
  }

  public chai() {
    const notes = [587.33, 739.99, 880, 1174.66]
    notes.forEach((f, i) => this.tone(f, 0.22, 'sine', 0.09, i * 0.09))
  }

  public pow() {
    const wave: OscillatorType = this.pack === 'arcade' ? 'square' : 'sawtooth'
    this.noise(0.09, 1400, 1.1, 0.14)
    this.tone(420, 0.14, wave, 0.09, 0, 110)
    this.tone(760, 0.08, 'triangle', 0.08, 0.03, 980)
  }

  public slot() {
    this.tone(520, 0.05, 'triangle', 0.12)
    this.tone(780, 0.09, 'triangle', 0.1, 0.04)
  }

  public siren() {
    this.tone(520, 0.2, 'sawtooth', 0.07, 0, 880)
    this.tone(880, 0.22, 'sawtooth', 0.07, 0.2, 520)
  }

  public sticker() {
    this.noise(0.04, 2400, 1.8, 0.08)
    this.tone(330, 0.12, 'triangle', 0.11, 0, 660)
    this.tone(990, 0.18, 'sine', 0.09, 0.06)
  }

  public coin() {
    const wave: OscillatorType = this.pack === 'lofi' ? 'triangle' : 'square'
    const g = wave === 'square' ? 0.065 : 0.11
    this.tone(987.77, 0.075, wave, g, 0)
    this.tone(1318.51, 0.24, wave, g, 0.075)
  }

  public coinRain() {
    const wave: OscillatorType = this.pack === 'lofi' ? 'triangle' : 'square'
    const g = wave === 'square' ? 0.05 : 0.08
    const delays = [0, 0.09, 0.17, 0.28, 0.39]
    delays.forEach((d, i) => {
      const f = 987.77 + i * 55
      this.tone(f, 0.06, wave, g, d)
      this.tone(f * 1.334, 0.16, wave, g, d + 0.055)
    })
  }

  public unitClear() {
    const wave: OscillatorType = this.pack === 'lofi' ? 'triangle' : 'square'
    const g = wave === 'square' ? 0.07 : 0.12
    const notes: [number, number, number][] = [
      [523.25, 0.0, 0.11],
      [659.25, 0.1, 0.11],
      [783.99, 0.2, 0.11],
      [1046.5, 0.3, 0.18],
      [783.99, 0.48, 0.1],
      [1046.5, 0.58, 0.38],
    ]
    for (const [f, d, dur] of notes) this.tone(f, dur, wave, g, d)
    this.tone(261.63, 0.3, 'triangle', 0.13, 0)
    this.tone(392.0, 0.22, 'triangle', 0.13, 0.3)
    this.tone(523.25, 0.42, 'triangle', 0.14, 0.56)
  }

  public playNote(freq: number, wave: OscillatorType = 'square', duration = 0.28) {
    const g = wave === 'square' || wave === 'sawtooth' ? 0.075 : 0.14
    this.tone(freq, duration, wave, g, 0)
  }

  public drum(kind: 'kick' | 'snare' | 'hat' | 'zap') {
    if (kind === 'kick') {
      this.tone(150, 0.14, 'sine', 0.22, 0, 38)
      this.tone(110, 0.08, 'triangle', 0.12, 0, 40)
    } else if (kind === 'snare') {
      this.noise(0.11, 1800, 0.9, 0.16)
      this.tone(210, 0.07, 'triangle', 0.11, 0, 110)
    } else if (kind === 'hat') {
      this.noise(0.045, 6200, 2.2, 0.1)
    } else {
      this.tone(880, 0.16, 'sawtooth', 0.07, 0, 160)
    }
  }

  public talkBlip(seed = 0) {
    const now = performance.now()
    if (now - this.lastTick < 75) return
    this.lastTick = now
    const scale = [392, 440, 493.88, 523.25, 587.33, 659.25]
    const f = scale[Math.abs(seed) % scale.length]
    const wave: OscillatorType = this.pack === 'lofi' ? 'sine' : 'triangle'
    this.tone(f, 0.055, wave, 0.09, 0, f * 1.06)
  }
}

export const sfx = new SoundEngine()
