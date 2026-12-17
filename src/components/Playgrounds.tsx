import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw } from 'lucide-react'
import type { PlaygroundId } from '../data/types'
import { sfx } from '../lib/sound'

export function PlaygroundEmbed({ id }: { id: PlaygroundId }) {
  switch (id) {
    case 'matrix':
      return <MatrixPlayground />
    case 'curvature':
      return <CurvaturePlayground />
    case 'fiber-optics':
      return <FiberOpticsPlayground />
    case 'quantum-box':
      return <QuantumBoxPlayground />
    case 'ac-phasor':
      return <ACPhasorPlayground />
    case 'digital-sandbox':
      return <DigitalSandboxPlayground />
  }
}

export const PLAYGROUND_CATALOG: {
  id: PlaygroundId
  title: string
  subject: string
  accent: string
  desc: string
}[] = [
  { id: 'matrix', title: 'Matrix Rank & Eigen Cruncher', subject: '100102 · Math-I', accent: '#FFD426', desc: 'Edit a 2×2 or 3×3 matrix and watch row-echelon reduction, rank, determinant & eigenvalues compute live.' },
  { id: 'curvature', title: 'Tangent & Curvature Sketcher', subject: '100102 · Math-I', accent: '#FFD426', desc: 'Slide along curves to inspect tangent slope, normal line, and the live osculating circle of curvature.' },
  { id: 'fiber-optics', title: 'Optical Fiber TIR Lab', subject: '100104 · Physics', accent: '#FF4D9D', desc: 'Tweak core/cladding indices and launch angle to trigger Total Internal Reflection or leak the laser.' },
  { id: 'quantum-box', title: 'Quantum Particle-in-a-Box', subject: '100104 · Physics', accent: '#FF4D9D', desc: 'Jump between energy levels n = 1..5, toggle ψ(x) vs |ψ(x)|², and hear quantized harmonic tones.' },
  { id: 'ac-phasor', title: 'AC Phasor & RLC Impedance', subject: '100111 · BEEE', accent: '#FF6B2B', desc: 'Dial R, X_L, X_C to see rotating phasors, phase shift, power triangle & hunt down resonance.' },
  { id: 'digital-sandbox', title: 'Base Converter + Gates + 7-Seg', subject: '100108 / 100111', accent: '#B8F229', desc: 'Flip bits for 1’s & 2’s complement, poke all 7 logic gates, and light up a 7-segment display live.' },
]

function Shell({
  title,
  tag,
  accent,
  subtitle,
  children,
}: {
  title: string
  tag: string
  accent: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <div className="zine-card rounded-2xl overflow-hidden bg-[var(--bg-paper)]">
      <div
        className="px-4 py-3 border-b-2 border-[var(--border-ink)] flex flex-wrap items-center justify-between gap-2 text-[#141414]"
        style={{ backgroundColor: accent }}
      >
        <div>
          <span className="font-mono-zine text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#141414] text-white">
            {tag}
          </span>
          <h3 className="font-display font-extrabold text-lg sm:text-xl mt-1 leading-tight">{title}</h3>
          <p className="text-xs sm:text-sm font-medium opacity-90">{subtitle}</p>
        </div>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

/* ---------------- 1. MATRIX PLAYGROUND ---------------- */
function rref(mat: number[][]): { echelon: number[][]; rank: number } {
  const m = mat.length
  const n = mat[0].length
  const A = mat.map((r) => [...r])
  let lead = 0
  const eps = 1e-9
  for (let r = 0; r < m && lead < n; r++) {
    let i = r
    while (Math.abs(A[i][lead]) < eps) {
      i++
      if (i === m) {
        i = r
        lead++
        if (lead === n) break
      }
    }
    if (lead === n) break
    ;[A[i], A[r]] = [A[r], A[i]]
    const lv = A[r][lead]
    if (Math.abs(lv) > eps) {
      for (let c = 0; c < n; c++) A[r][c] /= lv
    }
    for (let i2 = r + 1; i2 < m; i2++) {
      const f = A[i2][lead]
      for (let c = 0; c < n; c++) A[i2][c] -= f * A[r][c]
    }
    lead++
  }
  let rank = 0
  for (let r = 0; r < m; r++) {
    if (A[r].some((v) => Math.abs(v) > eps)) rank++
  }
  return {
    echelon: A.map((r) => r.map((v) => (Math.abs(v) < 1e-7 ? 0 : Number(v.toFixed(2))))),
    rank,
  }
}

function det3(m: number[][]): number {
  const [[a, b, c], [d, e, f], [g, h, i]] = m
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
}

function MatrixPlayground() {
  const [size, setSize] = useState<2 | 3>(3)
  const [m2, setM2] = useState<number[][]>([[4, 1], [2, 3]])
  const [m3, setM3] = useState<number[][]>([[1, 2, 3], [2, 4, 5], [3, 6, 8]])

  const mat = size === 2 ? m2 : m3
  const setCell = (r: number, c: number, val: string) => {
    const num = Number(val)
    const safe = Number.isFinite(num) ? num : 0
    if (size === 2) {
      setM2((p) => p.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? safe : v))))
    } else {
      setM3((p) => p.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? safe : v))))
    }
  }

  const { echelon, rank } = useMemo(() => rref(mat), [mat])
  const det = size === 2 ? mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0] : det3(mat)
  const trace = size === 2 ? mat[0][0] + mat[1][1] : mat[0][0] + mat[1][1] + mat[2][2]

  const eigen2 = useMemo(() => {
    if (size !== 2) return null
    const disc = trace * trace - 4 * det
    if (disc >= 0) {
      const l1 = (trace + Math.sqrt(disc)) / 2
      const l2 = (trace - Math.sqrt(disc)) / 2
      return `λ₁ = ${l1.toFixed(2)},  λ₂ = ${l2.toFixed(2)}`
    }
    const re = trace / 2
    const im = Math.sqrt(-disc) / 2
    return `λ = ${re.toFixed(2)} ± ${im.toFixed(2)}i`
  }, [size, trace, det])

  const loadPreset = (name: string) => {
    sfx.pop()
    if (name === 'rank2') { setSize(3); setM3([[1, 2, 3], [2, 4, 5], [3, 6, 8]]) }
    if (name === 'rank1') { setSize(3); setM3([[1, 2, 3], [2, 4, 6], [-1, -2, -3]]) }
    if (name === 'full') { setSize(3); setM3([[2, 1, 0], [1, 3, 1], [0, 1, 2]]) }
    if (name === 'eig') { setSize(2); setM2([[4, 1], [2, 3]]) }
  }

  return (
    <Shell
      title="Matrix Rank & Eigen Cruncher"
      tag="INTERACTIVE LAB · MATH-I"
      accent="#FFD426"
      subtitle="Type numbers into A and watch row-echelon elimination and rank update immediately."
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <button type="button" onClick={() => { sfx.click(); setSize(2) }} className={`zine-btn px-3 py-1 rounded text-xs ${size === 2 ? 'bg-[#141414] text-white' : 'bg-[var(--bg-subtle)]'}`}>2×2</button>
        <button type="button" onClick={() => { sfx.click(); setSize(3) }} className={`zine-btn px-3 py-1 rounded text-xs ${size === 3 ? 'bg-[#141414] text-white' : 'bg-[var(--bg-subtle)]'}`}>3×3</button>
        <span className="text-xs font-mono-zine self-center ml-2 text-[var(--ink-soft)]">Presets:</span>
        <button type="button" onClick={() => loadPreset('rank2')} className="zine-btn px-2.5 py-1 rounded text-xs bg-[var(--bg-paper)]">Rank 2 (TSO 1a)</button>
        <button type="button" onClick={() => loadPreset('rank1')} className="zine-btn px-2.5 py-1 rounded text-xs bg-[var(--bg-paper)]">Rank 1</button>
        <button type="button" onClick={() => loadPreset('full')} className="zine-btn px-2.5 py-1 rounded text-xs bg-[var(--bg-paper)]">Full Rank 3</button>
        <button type="button" onClick={() => loadPreset('eig')} className="zine-btn px-2.5 py-1 rounded text-xs bg-[var(--bg-paper)]">2×2 Clean Eigen</button>
      </div>

      <div className="grid md:grid-cols-2 gap-5 items-center">
        <div>
          <p className="font-mono-zine text-xs font-bold mb-2">INPUT MATRIX A</p>
          <div className="inline-grid gap-2 p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)]" style={{ gridTemplateColumns: `repeat(${size}, 4.2rem)` }}>
            {mat.map((row, ri) =>
              row.map((val, ci) => (
                <input
                  key={`${ri}-${ci}`}
                  type="number"
                  value={val}
                  onChange={(e) => setCell(ri, ci, e.target.value)}
                  className="w-full h-11 text-center font-mono-zine font-bold text-base rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-paper)] text-[var(--ink)]"
                  aria-label={`Row ${ri + 1} Column ${ci + 1}`}
                />
              ))
            )}
          </div>
        </div>

        <div>
          <p className="font-mono-zine text-xs font-bold mb-2">ROW-ECHELON FORM U</p>
          <div className="inline-grid gap-2 p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[#EFFCC9] text-[#141414]" style={{ gridTemplateColumns: `repeat(${size}, 4.4rem)` }}>
            {echelon.map((row, ri) =>
              row.map((val, ci) => (
                <div
                  key={`${ri}-${ci}`}
                  className={`h-11 flex items-center justify-center font-mono-zine font-bold text-sm rounded-lg border-2 border-[#141414] ${val === 0 ? 'bg-white/60 text-neutral-400' : 'bg-white text-[#141414]'}`}
                >
                  {val}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        <Stat label="Rank ρ(A)" value={`${rank}`} color="#B8F229" />
        <Stat label="Nullity (n−r)" value={`${size - rank}`} color="#38BDF8" />
        <Stat label="det(A)" value={`${Number(det.toFixed(2))}`} color={Math.abs(det) < 1e-9 ? '#FF85B3' : '#FFD426'} />
        <Stat label="Trace" value={`${Number(trace.toFixed(2))}`} color="#FFA94D" />
      </div>
      {eigen2 && (
        <div className="mt-3 p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] font-mono-zine text-sm font-bold text-center">
          Characteristic Eq: λ² − ({trace})λ + ({det}) = 0 &nbsp;⇒&nbsp; {eigen2}
        </div>
      )}
      {Math.abs(det) < 1e-9 && (
        <p className="mt-2 text-xs font-scribble text-lg font-bold text-[#c91868]">
          Note: det(A) = 0 → Singular matrix! Rows are linearly dependent & A⁻¹ does not exist.
        </p>
      )}
    </Shell>
  )
}

/* ---------------- 2. CURVATURE PLAYGROUND ---------------- */
const CURVES = {
  sin: { label: 'y = sin(x)', f: (x: number) => Math.sin(x), df: (x: number) => Math.cos(x), d2f: (x: number) => -Math.sin(x) },
  quad: { label: 'y = 0.5x²', f: (x: number) => 0.5 * x * x - 1.2, df: (x: number) => x, d2f: () => 1 },
  cubic: { label: 'y = 0.18x³', f: (x: number) => 0.18 * x * x * x, df: (x: number) => 0.54 * x * x, d2f: (x: number) => 1.08 * x },
}

function CurvaturePlayground() {
  const [curveKey, setCurveKey] = useState<keyof typeof CURVES>('quad')
  const [x0, setX0] = useState(0.8)
  const c = CURVES[curveKey]
  const y0 = c.f(x0)
  const y1 = c.df(x0)
  const y2 = c.d2f(x0)
  const denom = Math.abs(y2)
  const rho = denom < 0.03 ? Infinity : Math.pow(1 + y1 * y1, 1.5) / denom
  const kappa = rho === Infinity ? 0 : 1 / rho
  const cx = denom < 0.03 ? 0 : x0 - (y1 * (1 + y1 * y1)) / y2
  const cy = denom < 0.03 ? 0 : y0 + (1 + y1 * y1) / y2

  const W = 480, H = 220, scale = 55
  const sx = (x: number) => W / 2 + x * scale
  const sy = (y: number) => H / 2 - y * scale

  const path = useMemo(() => {
    const pts: string[] = []
    for (let x = -4; x <= 4; x += 0.08) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(c.f(x)).toFixed(1)}`)
    }
    return pts.join(' ')
  }, [c])

  const dx = 1.6 / Math.sqrt(1 + y1 * y1)
  const dy = y1 * dx

  return (
    <Shell
      title="Tangent & Osculating Curvature Explorer"
      tag="INTERACTIVE LAB · MATH-I"
      accent="#FFD426"
      subtitle="Drag x to inspect how tightly the kissing circle hugs the curve (ρ = (1 + y'²)^(3/2) / |y''|)."
    >
      <div className="flex flex-wrap gap-2 mb-3">
        {(Object.keys(CURVES) as (keyof typeof CURVES)[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => { sfx.click(); setCurveKey(k); setX0(k === 'cubic' ? 1.1 : 0.7) }}
            className={`zine-btn px-3 py-1 rounded text-xs ${curveKey === k ? 'bg-[#141414] text-white' : 'bg-[var(--bg-subtle)]'}`}
          >
            {CURVES[k].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[#fffdf7] overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1={W / 2} y1="0" x2={W / 2} y2={H} stroke="#cbd5e1" strokeWidth="1.5" />
          {rho !== Infinity && rho < 8 && (
            <>
              <circle cx={sx(cx)} cy={sy(cy)} r={rho * scale} fill="#38BDF8" fillOpacity="0.18" stroke="#0284c7" strokeWidth="2" strokeDasharray="5 4" />
              <line x1={sx(x0)} y1={sy(y0)} x2={sx(cx)} y2={sy(cy)} stroke="#0284c7" strokeWidth="1.8" />
              <circle cx={sx(cx)} cy={sy(cy)} r="3.5" fill="#0284c7" />
            </>
          )}
          <path d={path} fill="none" stroke="#141414" strokeWidth="3" />
          <line x1={sx(x0 - dx)} y1={sy(y0 - dy)} x2={sx(x0 + dx)} y2={sy(y0 + dy)} stroke="#FF4D9D" strokeWidth="2.8" />
          <circle cx={sx(x0)} cy={sy(y0)} r="6" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
        </svg>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <label className="font-mono-zine text-xs font-bold whitespace-nowrap" htmlFor="curv-x">
          x = {x0.toFixed(2)}
        </label>
        <input
          id="curv-x"
          type="range"
          min={-2.5}
          max={2.5}
          step={0.05}
          value={x0}
          onChange={(e) => setX0(Number(e.target.value))}
          className="w-full accent-[#FF4D9D]"
        />
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3">
        <Stat label="Slope f'(x)" value={y1.toFixed(2)} color="#FF85B3" />
        <Stat label="Radius ρ" value={rho === Infinity ? '∞ (flat!)' : rho.toFixed(2)} color="#38BDF8" />
        <Stat label="Curvature κ" value={kappa.toFixed(3)} color="#B8F229" />
      </div>
    </Shell>
  )
}

/* ---------------- 3. OPTICAL FIBER TIR PLAYGROUND ---------------- */
function FiberOpticsPlayground() {
  const [n1, setN1] = useState(1.50)
  const [n2, setN2] = useState(1.44)
  const [angleDeg, setAngleDeg] = useState(18)

  const valid = n1 > n2
  const na = valid ? Math.sqrt(n1 * n1 - n2 * n2) : 0
  const thetaC = valid ? (Math.asin(n2 / n1) * 180) / Math.PI : 90
  const thetaA = valid ? (Math.asin(Math.min(1, na)) * 180) / Math.PI : 0

  const sinR = Math.sin((angleDeg * Math.PI) / 180) / n1
  const rRad = Math.asin(Math.min(0.99, sinR))
  const coreIncidentDeg = 90 - (rRad * 180) / Math.PI
  const isTIR = valid && coreIncidentDeg > thetaC

  // Build ray polyline inside fiber x in [120, 480], core y in [74, 146]
  const pts: string[] = []
  const topY = 74, botY = 146, midY = 110, startX = 120, endX = 485
  const inX = startX - 80 * Math.cos((angleDeg * Math.PI) / 180)
  const inY = midY - 80 * Math.sin((angleDeg * Math.PI) / 180)
  pts.push(`${inX.toFixed(1)},${inY.toFixed(1)}`, `${startX},${midY}`)

  let cx = startX, cy = midY, dirY = 1
  const slope = Math.tan(Math.max(0.03, rRad))
  for (let bounce = 0; bounce < 8 && cx < endX; bounce++) {
    const targetY = dirY > 0 ? botY : topY
    const dx = Math.abs(targetY - cy) / slope
    if (cx + dx >= endX) {
      pts.push(`${endX},${(cy + dirY * (endX - cx) * slope).toFixed(1)}`)
      break
    }
    cx += dx
    cy = targetY
    pts.push(`${cx.toFixed(1)},${cy.toFixed(1)}`)
    if (!isTIR) {
      // Leak into cladding!
      pts.push(`${(cx + 42).toFixed(1)},${(cy + dirY * 52).toFixed(1)}`)
      break
    }
    dirY *= -1
  }

  return (
    <Shell
      title="Optical Fiber TIR & Acceptance Cone Lab"
      tag="INTERACTIVE LAB · PHYSICS"
      accent="#FF4D9D"
      subtitle="Launch a laser inside the acceptance cone (θi < θa) to trap it via Total Internal Reflection."
    >
      <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[#14141a] overflow-hidden relative">
        <div
          className={`absolute top-2.5 right-2.5 zine-pill px-2.5 py-0.5 rounded text-[11px] text-[#141414] ${isTIR ? 'bg-[#4ADE80]' : 'bg-[#ff6b6b]'}`}
        >
          {isTIR ? '✓ TIR LOCKED IN!' : '✗ LEAKED INTO CLADDING!'}
        </div>
        <svg viewBox="0 0 500 220" className="w-full h-auto block">
          {/* Cladding */}
          <rect x={startX} y="36" width={endX - startX} height="148" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="2" />
          {/* Core */}
          <rect x={startX} y={topY} width={endX - startX} height={botY - topY} fill="#0f172a" stroke="#fff" strokeWidth="2" />
          <line x1="20" y1={midY} x2={endX} y2={midY} stroke="#475569" strokeWidth="1" strokeDasharray="5 5" />
          {/* Acceptance cone */}
          {valid && (
            <polygon
              points={`${startX},${midY} 28,${midY - 92 * Math.tan((Math.min(55, thetaA) * Math.PI) / 180)} 28,${midY + 92 * Math.tan((Math.min(55, thetaA) * Math.PI) / 180)}`}
              fill="#FFD426"
              opacity="0.2"
            />
          )}
          <polyline points={pts.join(' ')} fill="none" stroke={isTIR ? '#FF4D9D' : '#ff9f43'} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <text x="132" y="56" fill="#bfdbfe" fontFamily="Space Mono" fontSize="10">Cladding n₂ = {n2.toFixed(2)}</text>
          <text x="132" y="92" fill="#e2e8f0" fontFamily="Space Mono" fontSize="10">Core n₁ = {n1.toFixed(2)}</text>
        </svg>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mt-4 text-xs font-mono-zine font-bold">
        <label className="block">
          Launch angle θᵢ = {angleDeg}°
          <input type="range" min={1} max={50} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-[#FF4D9D] mt-1" />
        </label>
        <label className="block">
          Core n₁ = {n1.toFixed(2)}
          <input type="range" min={1.35} max={1.65} step={0.01} value={n1} onChange={(e) => setN1(Number(e.target.value))} className="w-full accent-[#38BDF8] mt-1" />
        </label>
        <label className="block">
          Cladding n₂ = {n2.toFixed(2)}
          <input type="range" min={1.25} max={1.55} step={0.01} value={n2} onChange={(e) => setN2(Number(e.target.value))} className="w-full accent-[#FFD426] mt-1" />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3">
        <Stat label="Numerical Aperture" value={valid ? na.toFixed(3) : 'n₁ ≤ n₂!'} color="#FFD426" />
        <Stat label="Acceptance θₐ" value={valid ? `${thetaA.toFixed(1)}°` : '—'} color="#B8F229" />
        <Stat label="Critical Angle θc" value={valid ? `${thetaC.toFixed(1)}°` : '—'} color="#38BDF8" />
      </div>
    </Shell>
  )
}

/* ---------------- 4. QUANTUM PARTICLE IN A BOX ---------------- */
function QuantumBoxPlayground() {
  const [n, setN] = useState(1)
  const [showProb, setShowProb] = useState(true)
  const [phase, setPhase] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setPhase((p) => p + dt * (1.8 + n * 0.7))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing, n])

  const pickN = (val: number) => {
    setN(val)
    // Play a pleasant harmonic-ish pitch jump
    const freqs = [220, 293.66, 392, 523.25, 659.25]
    sfx.note(freqs[val - 1] ?? 440, 0.25)
  }

  const W = 480, H = 200, left = 48, right = 432, mid = 108, amp = 56
  const psiPts: string[] = []
  const probPts: string[] = [`M ${left} ${mid + 52}`]
  const osc = Math.cos(phase)
  for (let i = 0; i <= 120; i++) {
    const u = i / 120
    const x = left + u * (right - left)
    const s = Math.sin(n * Math.PI * u)
    psiPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(mid - s * osc * amp).toFixed(1)}`)
    probPts.push(`L ${x.toFixed(1)} ${(mid + 52 - s * s * 104).toFixed(1)}`)
  }
  probPts.push(`L ${right} ${mid + 52} Z`)

  return (
    <Shell
      title="1-D Infinite Potential Well (Particle in a Box)"
      tag="INTERACTIVE LAB · PHYSICS"
      accent="#FF4D9D"
      subtitle="Pick a quantum state n to see ψₙ(x) standing waves, nodes (n−1), and probability density |ψₙ(x)|²."
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        {[1, 2, 3, 4, 5].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => pickN(k)}
            className={`zine-btn px-3.5 py-1.5 rounded-lg text-xs ${n === k ? 'bg-[#FFD426] text-[#141414]' : 'bg-[var(--bg-subtle)]'}`}
          >
            n = {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => { sfx.toggle(!showProb); setShowProb((s) => !s) }}
          className="zine-btn px-3 py-1.5 rounded-lg text-xs bg-[var(--bg-paper)] ml-auto"
        >
          {showProb ? 'Hide |ψ|²' : 'Show |ψ|²'}
        </button>
        <button
          type="button"
          onClick={() => { sfx.click(); setPlaying((p) => !p) }}
          className="zine-btn px-2.5 py-1.5 rounded-lg text-xs bg-[var(--bg-paper)]"
          aria-label={playing ? 'Pause wave' : 'Play wave'}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[#14141a] overflow-hidden">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          {/* Infinite walls */}
          <rect x="0" y="0" width={left} height={H} fill="#334155" />
          <rect x={right} y="0" width={W - right} height={H} fill="#334155" />
          <line x1={left} y1="0" x2={left} y2={H} stroke="#FFD426" strokeWidth="4" />
          <line x1={right} y1="0" x2={right} y2={H} stroke="#FFD426" strokeWidth="4" />
          <text x="24" y="102" textAnchor="middle" fill="#FFD426" fontFamily="Space Mono" fontSize="11" fontWeight="700" transform="rotate(-90 24 102)">V = ∞</text>
          <text x={W - 24} y="102" textAnchor="middle" fill="#FFD426" fontFamily="Space Mono" fontSize="11" fontWeight="700" transform="rotate(90 456 102)">V = ∞</text>
          <line x1={left} y1={mid} x2={right} y2={mid} stroke="#475569" strokeDasharray="4 4" />
          {showProb && <path d={probPts.join(' ')} fill="#38BDF8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="2" />}
          <path d={psiPts.join(' ')} fill="none" stroke="#FF4D9D" strokeWidth="3.5" />
          <text x={left + 8} y="186" fill="#cbd5e1" fontFamily="Space Mono" fontSize="10">x = 0</text>
          <text x={right - 38} y="186" fill="#cbd5e1" fontFamily="Space Mono" fontSize="10">x = L</text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3">
        <Stat label="Energy Eₙ" value={`${n * n} E₁`} color="#FFD426" />
        <Stat label="Interior Nodes" value={`${n - 1}`} color="#38BDF8" />
        <Stat label="Wavelength λₙ" value={`2L / ${n}`} color="#B8F229" />
      </div>
    </Shell>
  )
}

/* ---------------- 5. AC PHASOR & RLC PLAYGROUND ---------------- */
function ACPhasorPlayground() {
  const [R, setR] = useState(30)
  const [XL, setXL] = useState(60)
  const [XC, setXC] = useState(20)
  const [t, setT] = useState(0)
  const [run, setRun] = useState(true)

  useEffect(() => {
    if (!run) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setT((p) => p + dt * 2.2)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [run])

  const X = XL - XC
  const Z = Math.max(0.1, Math.hypot(R, X))
  const phiRad = Math.atan2(X, R)
  const phiDeg = (phiRad * 180) / Math.PI
  const pf = R / Z
  const nature = Math.abs(X) < 1 ? 'RESONANCE (Unity!)' : X > 0 ? 'INDUCTIVE (Lagging)' : 'CAPACITIVE (Leading)'

  const vPts: string[] = []
  const iPts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const x = 195 + (i / 90) * 280
    const ang = t + (i / 90) * Math.PI * 3
    vPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(100 - Math.sin(ang) * 58).toFixed(1)}`)
    iPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(100 - Math.sin(ang - phiRad) * 44).toFixed(1)}`)
  }

  return (
    <Shell
      title="AC Series RLC Phasor & Power Factor Lab"
      tag="INTERACTIVE LAB · BEEE"
      accent="#FF6B2B"
      subtitle="Match X_L = X_C to hit resonance (φ = 0°, cosφ = 1). Watch current I lag or lead voltage V."
    >
      <div className="rounded-xl border-2 border-[var(--border-ink)] bg-[#fffdf7] overflow-hidden relative">
        <button
          type="button"
          onClick={() => { sfx.click(); setRun((r) => !r) }}
          className="absolute top-2 right-2 zine-btn px-2 py-1 rounded text-xs bg-[#FFD426] text-[#141414]"
          aria-label={run ? 'Pause phasors' : 'Play phasors'}
        >
          {run ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <svg viewBox="0 0 490 200" className="w-full h-auto block">
          {/* Phasor circle */}
          <circle cx="95" cy="100" r="64" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="25" y1="100" x2="165" y2="100" stroke="#e2e8f0" />
          <line x1="95" y1="30" x2="95" y2="170" stroke="#e2e8f0" />
          <line x1="95" y1="100" x2={95 + Math.cos(t) * 60} y2={100 - Math.sin(t) * 60} stroke="#FF4D9D" strokeWidth="4" strokeLinecap="round" />
          <line x1="95" y1="100" x2={95 + Math.cos(t - phiRad) * 46} y2={100 - Math.sin(t - phiRad) * 46} stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="95" cy="100" r="4" fill="#141414" />
          <text x="95" y="186" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">V (pink) · I (blue)</text>
          {/* Waves */}
          <line x1="190" y1="100" x2="480" y2="100" stroke="#cbd5e1" />
          <path d={vPts.join(' ')} fill="none" stroke="#FF4D9D" strokeWidth="3" />
          <path d={iPts.join(' ')} fill="none" stroke="#0284c7" strokeWidth="3" />
        </svg>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 mt-4 text-xs font-mono-zine font-bold">
        <label>R = {R} Ω<input type="range" min={5} max={100} value={R} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-[#141414] mt-1" /></label>
        <label>X_L = {XL} Ω<input type="range" min={0} max={100} value={XL} onChange={(e) => setXL(Number(e.target.value))} className="w-full accent-[#FF6B2B] mt-1" /></label>
        <label>X_C = {XC} Ω<input type="range" min={0} max={100} value={XC} onChange={(e) => setXC(Number(e.target.value))} className="w-full accent-[#0284c7] mt-1" /></label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
        <Stat label="Impedance |Z|" value={`${Z.toFixed(1)} Ω`} color="#FFD426" />
        <Stat label="Phase φ" value={`${phiDeg.toFixed(1)}°`} color="#38BDF8" />
        <Stat label="Power Factor" value={pf.toFixed(2)} color="#B8F229" />
        <Stat label="Circuit Nature" value={nature.split(' ')[0]} color={Math.abs(X) < 1 ? '#4ADE80' : '#FF85B3'} />
      </div>
    </Shell>
  )
}

/* ---------------- 6. DIGITAL SANDBOX (BASE + GATES + 7-SEG) ---------------- */
const SEG_MAP: Record<number, number[]> = {
  // a, b, c, d, e, f, g
  0: [1, 1, 1, 1, 1, 1, 0],
  1: [0, 1, 1, 0, 0, 0, 0],
  2: [1, 1, 0, 1, 1, 0, 1],
  3: [1, 1, 1, 1, 0, 0, 1],
  4: [0, 1, 1, 0, 0, 1, 1],
  5: [1, 0, 1, 1, 0, 1, 1],
  6: [1, 0, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 0, 0, 0, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1],
}

function DigitalSandboxPlayground() {
  const [tab, setTab] = useState<'base' | 'gates' | 'seg'>('base')
  const [dec, setDec] = useState(42)
  const [a, setA] = useState(1)
  const [b, setB] = useState(0)
  const [digit, setDigit] = useState(5)

  const clamped = Math.max(-128, Math.min(255, Math.trunc(Number.isFinite(dec) ? dec : 0)))
  const mag = Math.abs(clamped)
  const bin8 = (mag & 0xff).toString(2).padStart(8, '0')
  const ones = bin8.split('').map((ch) => (ch === '0' ? '1' : '0')).join('')
  const twos = ((parseInt(ones, 2) + 1) & 0xff).toString(2).padStart(8, '0')
  const segs = SEG_MAP[digit] ?? SEG_MAP[0]

  const gates = [
    { name: 'AND', expr: 'A·B', out: a & b },
    { name: 'OR', expr: 'A+B', out: a | b },
    { name: 'NOT A', expr: 'Ā', out: a ^ 1 },
    { name: 'NAND', expr: '(A·B)\'', out: (a & b) ^ 1 },
    { name: 'NOR', expr: '(A+B)\'', out: (a | b) ^ 1 },
    { name: 'XOR', expr: 'A⊕B', out: a ^ b },
    { name: 'XNOR', expr: 'A⊙B', out: (a ^ b) ^ 1 },
  ]

  return (
    <Shell
      title="Number Systems, Logic Gates & 7-Segment Sandbox"
      tag="INTERACTIVE LAB · CFET / BEEE"
      accent="#B8F229"
      subtitle="Check your binary homework, test 1’s/2’s complements, and poke digital logic in real time."
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {([['base', 'Base & Complements'], ['gates', 'Logic Gates'], ['seg', '7-Segment Display']] as const).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => { sfx.click(); setTab(k) }}
            className={`zine-btn px-3 py-1.5 rounded-lg text-xs ${tab === k ? 'bg-[#141414] text-white' : 'bg-[var(--bg-subtle)]'}`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'base' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="font-mono-zine text-xs font-bold" htmlFor="dec-in">Decimal (−128 to 255):</label>
            <input
              id="dec-in"
              type="number"
              min={-128}
              max={255}
              value={dec}
              onChange={(e) => setDec(Number(e.target.value))}
              className="w-28 px-3 py-1.5 font-mono-zine font-bold rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-paper)]"
            />
            <button type="button" onClick={() => { sfx.tick(); setDec(42) }} className="zine-btn p-1.5 rounded-lg bg-[var(--bg-subtle)]" title="Reset">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <Stat label={`Binary (${clamped < 0 ? 'signed −' : ''}|n|)`} value={mag.toString(2)} color="#FFD426" />
            <Stat label="Octal (Base 8)" value={mag.toString(8)} color="#38BDF8" />
            <Stat label="Hexadecimal (Base 16)" value={`0x${mag.toString(16).toUpperCase()}`} color="#FF85B3" />
          </div>
          <div className="p-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-subtle)] font-mono-zine text-xs sm:text-sm space-y-1">
            <div><span className="text-[var(--ink-soft)]">8-bit |{mag}|:</span> <strong>{bin8.slice(0, 4)} {bin8.slice(4)}</strong></div>
            <div><span className="text-[var(--ink-soft)]">1’s complement (flip):</span> <strong>{ones.slice(0, 4)} {ones.slice(4)}</strong></div>
            <div><span className="text-[var(--ink-soft)]">2’s complement (+1):</span> <strong className="text-[#0a7a4b] dark:text-[#4ade80]">{twos.slice(0, 4)} {twos.slice(4)}</strong> <span className="text-xs text-[var(--ink-soft)]">(represents −{mag} in signed 8-bit)</span></div>
          </div>
        </div>
      )}

      {tab === 'gates' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => { sfx.toggle(a === 0); setA((v) => v ^ 1) }} className={`zine-btn px-5 py-2.5 rounded-xl text-sm ${a ? 'bg-[#4ADE80] text-[#141414]' : 'bg-[var(--bg-subtle)]'}`}>
              Input A = {a}
            </button>
            <button type="button" onClick={() => { sfx.toggle(b === 0); setB((v) => v ^ 1) }} className={`zine-btn px-5 py-2.5 rounded-xl text-sm ${b ? 'bg-[#4ADE80] text-[#141414]' : 'bg-[var(--bg-subtle)]'}`}>
              Input B = {b}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {gates.map((g) => (
              <motion.div
                key={g.name}
                animate={{ scale: g.out ? [1, 1.04, 1] : 1 }}
                className={`p-3 rounded-xl border-2 border-[var(--border-ink)] text-center ${g.out ? 'bg-[#FFD426] text-[#141414]' : 'bg-[var(--bg-subtle)]'}`}
              >
                <div className="font-mono-zine text-xs font-bold">{g.name} ({g.expr})</div>
                <div className="font-poster text-3xl mt-1">{g.out}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {tab === 'seg' && (
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="p-4 rounded-xl border-2 border-[var(--border-ink)] bg-[#14141a]">
            <svg viewBox="0 0 110 180" className="w-28 h-44">
              {/* a */}<rect x="22" y="10" width="66" height="14" rx="5" fill={segs[0] ? '#ff3b5c' : '#2a2a35'} />
              {/* b */}<rect x="86" y="22" width="14" height="62" rx="5" fill={segs[1] ? '#ff3b5c' : '#2a2a35'} />
              {/* c */}<rect x="86" y="96" width="14" height="62" rx="5" fill={segs[2] ? '#ff3b5c' : '#2a2a35'} />
              {/* d */}<rect x="22" y="156" width="66" height="14" rx="5" fill={segs[3] ? '#ff3b5c' : '#2a2a35'} />
              {/* e */}<rect x="10" y="96" width="14" height="62" rx="5" fill={segs[4] ? '#ff3b5c' : '#2a2a35'} />
              {/* f */}<rect x="10" y="22" width="14" height="62" rx="5" fill={segs[5] ? '#ff3b5c' : '#2a2a35'} />
              {/* g */}<rect x="22" y="83" width="66" height="14" rx="5" fill={segs[6] ? '#ff3b5c' : '#2a2a35'} />
            </svg>
          </div>
          <div className="space-y-3 flex-1">
            <p className="font-mono-zine text-xs font-bold">PICK DIGIT (Common Cathode, 1 = ON):</p>
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => { sfx.tick(); setDigit(d) }}
                  className={`zine-btn w-10 h-10 rounded-lg text-sm ${digit === d ? 'bg-[#FFD426] text-[#141414]' : 'bg-[var(--bg-paper)]'}`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5 max-w-sm text-center font-mono-zine text-xs font-bold">
              {['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((lbl, i) => (
                <div key={lbl} className={`py-1.5 rounded border-2 border-[var(--border-ink)] ${segs[i] ? 'bg-[#4ADE80] text-[#141414]' : 'bg-[var(--bg-subtle)]'}`}>
                  <div>{lbl}</div>
                  <div className="text-sm">{segs[i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Shell>
  )
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl border-2 border-[var(--border-ink)] p-2.5 text-center bg-[var(--bg-paper)]">
      <div className="text-[10px] font-mono-zine font-bold uppercase text-[var(--ink-soft)] truncate">{label}</div>
      <div className="inline-block mt-1 px-2 py-0.5 rounded font-mono-zine font-bold text-sm text-[#141414] border border-[#141414]" style={{ backgroundColor: color }}>
        {value}
      </div>
    </div>
  )
}
