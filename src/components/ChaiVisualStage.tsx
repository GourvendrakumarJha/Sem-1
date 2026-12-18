import { motion } from 'framer-motion'
import type { VisualSceneId } from '../lib/chaiLesson'

/**
 * 20 crisp, animated 8-bit chalkboard SVG mini-scenes so EVERY topic across
 * Math-I, Physics, BEEE, CFET, UHV & Labs gets a tailored visual explanation.
 */
export function ChaiVisualStage({
  scene,
  accent,
  step = 0,
}: {
  scene: VisualSceneId
  accent: string
  step?: number
}) {
  const chalk = '#f8f5e6'
  const cyan = '#47d1ff'
  const pink = '#ff5ca8'
  const mint = '#4dff88'
  const gold = '#ffe14d'

  return (
    <div className="relative overflow-hidden border-[2.5px] border-[#ffe14d]/40 bg-[#102b22]/85 p-2 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]">
      <svg
        viewBox="0 0 360 155"
        className="w-full h-auto max-h-[168px] mx-auto block"
        role="img"
        aria-label={`Animated visual for ${scene}`}
      >
        {/* Subtle chalk grid */}
        <defs>
          <pattern id={`cg-${scene}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="155" fill={`url(#cg-${scene})`} />

        {scene === 'eigen-stretch' && (
          <g>
            <line x1="40" y1="125" x2="320" y2="125" stroke={chalk} strokeOpacity="0.4" strokeWidth="1.5" />
            <line x1="180" y1="18" x2="180" y2="142" stroke={chalk} strokeOpacity="0.4" strokeWidth="1.5" />
            {/* Rotating non-eigenvector */}
            <motion.line
              x1="180" y1="125" x2="125" y2="70"
              stroke={pink} strokeWidth="2.5" strokeDasharray="4 3"
              animate={{ x2: [125, 102, 125], y2: [70, 96, 70] }}
              transition={{ repeat: Infinity, duration: 2.8 }}
            />
            <text x="64" y="68" fill={pink} fontSize="10" fontFamily="Space Mono">tilts (not eigen)</text>
            {/* Scaling eigenvector along same line */}
            <line x1="180" y1="125" x2="300" y2="45" stroke={gold} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.line
              x1="180" y1="125" x2="235" y2="88"
              stroke={mint} strokeWidth="4"
              animate={{ x2: [225, 290, 225], y2: [95, 52, 95] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
            />
            <circle cx="180" cy="125" r="4" fill={chalk} />
            <text x="215" y="42" fill={mint} fontSize="12" fontFamily="Space Mono" fontWeight="700">Av = λv</text>
            <text x="210" y="57" fill={chalk} fontSize="9.5" fontFamily="Space Mono">same direction, only scales!</text>
          </g>
        )}

        {scene === 'linear-system' && (
          <g fontFamily="Space Mono" fontSize="9.5" textAnchor="middle">
            {/* Unique */}
            <g transform="translate(16,18)">
              <rect width="98" height="96" fill="none" stroke={mint} strokeWidth="2" />
              <line x1="14" y1="78" x2="84" y2="20" stroke={cyan} strokeWidth="2.5" />
              <line x1="14" y1="24" x2="84" y2="76" stroke={pink} strokeWidth="2.5" />
              <motion.circle cx="49" cy="49" r="5" fill={gold} animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} />
              <text x="49" y="114" fill={mint} fontWeight="700">UNIQUE</text>
              <text x="49" y="126" fill={chalk}>r(A) = r(A|B) = n</text>
            </g>
            {/* Infinite */}
            <g transform="translate(131,18)">
              <rect width="98" height="96" fill="none" stroke={gold} strokeWidth="2" />
              <line x1="16" y1="78" x2="82" y2="22" stroke={cyan} strokeWidth="5" />
              <line x1="16" y1="78" x2="82" y2="22" stroke={pink} strokeWidth="2" strokeDasharray="5 4" />
              <text x="49" y="114" fill={gold} fontWeight="700">INFINITE</text>
              <text x="49" y="126" fill={chalk}>r(A) = r(A|B) &lt; n</text>
            </g>
            {/* None */}
            <g transform="translate(246,18)">
              <rect width="98" height="96" fill="none" stroke={pink} strokeWidth="2" />
              <line x1="14" y1="68" x2="84" y2="18" stroke={cyan} strokeWidth="2.5" />
              <line x1="14" y1="88" x2="84" y2="38" stroke={pink} strokeWidth="2.5" />
              <text x="49" y="114" fill={pink} fontWeight="700">NO SOLN</text>
              <text x="49" y="126" fill={chalk}>r(A) ≠ r(A|B)</text>
            </g>
          </g>
        )}

        {scene === 'calculus-slope' && (
          <g>
            <line x1="32" y1="128" x2="332" y2="128" stroke={chalk} strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="56" y1="18" x2="56" y2="140" stroke={chalk} strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M 65 118 Q 145 10 215 84 T 320 34" fill="none" stroke={cyan} strokeWidth="3.5" />
            <motion.g
              animate={{ x: [0, 72, 148, 72, 0], y: [0, -34, -2, -34, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            >
              <line x1="78" y1="100" x2="152" y2="54" stroke={pink} strokeWidth="2.5" strokeDasharray="5 3" />
              <circle cx="115" cy="77" r="5.5" fill={gold} stroke="#102b22" strokeWidth="2" />
            </motion.g>
            <text x="200" y="28" fill={gold} fontFamily="Space Mono" fontSize="11" fontWeight="700">slope = dy/dx</text>
            <text x="200" y="43" fill={chalk} fontFamily="Space Mono" fontSize="9.5">tangent tracks rate of change</text>
            <text x="148" y="118" fill={mint} fontFamily="Space Mono" fontSize="9.5">local max / min → f′(x) = 0</text>
          </g>
        )}

        {scene === 'integral-slices' && (
          <g>
            <line x1="34" y1="126" x2="328" y2="126" stroke={chalk} strokeOpacity="0.5" strokeWidth="1.5" />
            <line x1="56" y1="18" x2="56" y2="138" stroke={chalk} strokeOpacity="0.5" strokeWidth="1.5" />
            {[42, 66, 86, 92, 82, 68, 74, 90, 96, 80, 58].map((h, i) => (
              <motion.rect
                key={i}
                x={74 + i * 20}
                y={126 - h}
                width="17"
                height={h}
                fill={i % 2 === 0 ? accent : cyan}
                fillOpacity="0.45"
                stroke={chalk}
                strokeWidth="1"
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: [0.15, 1, 1] }}
                transition={{ repeat: Infinity, repeatDelay: 2.2, duration: 0.6, delay: i * 0.08 }}
                style={{ transformOrigin: `${82 + i * 20}px 126px` }}
              />
            ))}
            <path d="M 70 84 Q 140 16 196 58 T 296 66" fill="none" stroke={gold} strokeWidth="3" />
            <text x="180" y="146" textAnchor="middle" fill={chalk} fontFamily="Space Mono" fontSize="10" fontWeight="700">
              ∫ f(x) dx = sum of ultra-thin slices (Δx → 0)
            </text>
          </g>
        )}

        {scene === 'diffraction-slit' && (
          <g>
            {/* Incoming plane waves */}
            {[26, 48, 70, 92].map((x) => (
              <motion.line
                key={x} x1={x} y1="26" x2={x} y2="128"
                stroke={cyan} strokeWidth="2.5"
                animate={{ x: [0, 14, 0] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
              />
            ))}
            {/* Barrier with slit */}
            <rect x="116" y="16" width="8" height="48" fill={chalk} />
            <rect x="116" y="90" width="8" height="48" fill={chalk} />
            <text x="120" y="148" textAnchor="middle" fill={gold} fontSize="9.5" fontFamily="Space Mono">slit a</text>
            {/* Curved diffracted arcs */}
            {[28, 56, 84, 112].map((r, i) => (
              <motion.path
                key={r}
                d={`M 124 ${77 - r * 0.55} Q ${124 + r * 0.7} 77 124 ${77 + r * 0.55}`}
                fill="none" stroke={mint} strokeWidth="2"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.2 }}
              />
            ))}
            {/* Intensity screen */}
            <line x1="258" y1="16" x2="258" y2="138" stroke={chalk} strokeWidth="2" />
            <path
              d="M 258 24 C 266 28, 266 36, 258 40 C 276 46, 276 54, 258 60 C 334 68, 334 86, 258 94 C 276 100, 276 108, 258 114 C 266 118, 266 126, 258 130"
              fill={gold} fillOpacity="0.45" stroke={gold} strokeWidth="2.5"
            />
            <text x="308" y="80" textAnchor="middle" fill={chalk} fontSize="9" fontFamily="Space Mono">I₀ peak</text>
          </g>
        )}

        {scene === 'polarizer' && (
          <g>
            <line x1="22" y1="78" x2="338" y2="78" stroke={chalk} strokeOpacity="0.35" strokeDasharray="4 4" />
            {/* Unpolarized vertical + horizontal arrows */}
            <g stroke={pink} strokeWidth="2.5">
              <line x1="68" y1="40" x2="68" y2="116" />
              <line x1="40" y1="62" x2="96" y2="94" stroke={cyan} />
              <line x1="40" y1="94" x2="96" y2="62" stroke={gold} />
            </g>
            <text x="68" y="138" textAnchor="middle" fill={chalk} fontSize="9.5" fontFamily="Space Mono">unpolarized</text>
            {/* Vertical slit polarizer */}
            <rect x="164" y="24" width="26" height="108" fill="#1e4437" stroke={chalk} strokeWidth="2.5" />
            {[170, 177, 184].map((x) => (
              <line key={x} x1={x} y1="30" x2={x} y2="126" stroke={gold} strokeWidth="2" />
            ))}
            <text x="177" y="146" textAnchor="middle" fill={gold} fontSize="9.5" fontFamily="Space Mono">polarizer</text>
            {/* Plane-polarized sine wave */}
            <motion.path
              d="M 196 78 Q 216 32 236 78 T 276 78 T 316 78 T 340 78"
              fill="none" stroke={mint} strokeWidth="3.5"
              animate={{ x: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
            />
            <text x="276" y="138" textAnchor="middle" fill={mint} fontSize="9.5" fontFamily="Space Mono">I = I₀ cos²θ</text>
          </g>
        )}

        {scene === 'laser-levels' && (
          <g fontFamily="Space Mono" fontSize="9.5">
            <line x1="44" y1="126" x2="220" y2="126" stroke={chalk} strokeWidth="3" />
            <line x1="44" y1="68" x2="220" y2="68" stroke={gold} strokeWidth="3" />
            <line x1="44" y1="26" x2="220" y2="26" stroke={cyan} strokeWidth="3" />
            <text x="22" y="130" fill={chalk}>E₁</text>
            <text x="22" y="72" fill={gold}>E₂</text>
            <text x="22" y="30" fill={cyan}>E₃</text>
            {/* Pump up */}
            <line x1="78" y1="122" x2="78" y2="32" stroke={cyan} strokeWidth="2.5" />
            <polygon points="73,36 78,26 83,36" fill={cyan} />
            <text x="86" y="102" fill={cyan}>pump</text>
            {/* Fast decay */}
            <line x1="132" y1="30" x2="152" y2="62" stroke={chalk} strokeDasharray="3 3" strokeWidth="2" />
            {/* Laser drop + twin photons */}
            <line x1="186" y1="72" x2="186" y2="120" stroke={pink} strokeWidth="3" />
            <polygon points="181,115 186,125 191,115" fill={pink} />
            <motion.g animate={{ x: [0, 34, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
              <path d="M 212 90 Q 222 82 232 90 T 252 90 T 272 90" fill="none" stroke={pink} strokeWidth="2.5" />
              <path d="M 212 104 Q 222 96 232 104 T 252 104 T 272 104" fill="none" stroke={pink} strokeWidth="2.5" />
            </motion.g>
            <text x="278" y="82" fill={pink} fontWeight="700">2hν</text>
            <text x="278" y="96" fill={chalk}>coherent!</text>
            <text x="230" y="64" fill={gold}>metastable</text>
          </g>
        )}

        {scene === 'maxwell-field' && (
          <g>
            {/* Plus charge radial E lines */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180
              return (
                <line
                  key={deg}
                  x1={105 + Math.cos(rad) * 18} y1={76 + Math.sin(rad) * 18}
                  x2={105 + Math.cos(rad) * 52} y2={76 + Math.sin(rad) * 52}
                  stroke={cyan} strokeWidth="2"
                />
              )
            })}
            <circle cx="105" cy="76" r="14" fill={pink} stroke={chalk} strokeWidth="2" />
            <text x="105" y="81" textAnchor="middle" fill="#102b22" fontSize="15" fontWeight="900">+</text>
            <text x="105" y="144" textAnchor="middle" fill={cyan} fontFamily="Space Mono" fontSize="9.5">∇·E = ρ/ε₀</text>
            {/* Wire & circulating B */}
            <motion.ellipse
              cx="258" cy="76" rx="46" ry="22"
              fill="none" stroke={gold} strokeWidth="2.5" strokeDasharray="7 4"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              style={{ transformOrigin: '258px 76px' }}
            />
            <line x1="258" y1="22" x2="258" y2="128" stroke={mint} strokeWidth="4" />
            <polygon points="252,30 258,18 264,30" fill={mint} />
            <text x="270" y="34" fill={mint} fontFamily="Space Mono" fontSize="10" fontWeight="700">I / B</text>
            <text x="258" y="144" textAnchor="middle" fill={gold} fontFamily="Space Mono" fontSize="9.5">∇×B = μ₀J + μ₀ε₀∂E/∂t</text>
          </g>
        )}

        {scene === 'quantum-wave' && (
          <g>
            {/* Infinite potential well walls */}
            <rect x="64" y="18" width="10" height="108" fill={chalk} />
            <rect x="286" y="18" width="10" height="108" fill={chalk} />
            <line x1="64" y1="126" x2="296" y2="126" stroke={chalk} strokeWidth="3" />
            <line x1="74" y1="74" x2="286" y2="74" stroke={chalk} strokeOpacity="0.25" strokeDasharray="4 4" />
            <motion.path
              d="M 74 74 Q 180 12 286 74"
              fill="none" stroke={cyan} strokeWidth="3.5"
              animate={{ d: ['M 74 74 Q 180 12 286 74', 'M 74 74 Q 180 132 286 74', 'M 74 74 Q 180 12 286 74'] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            />
            <path d="M 74 126 Q 127 88 180 126 Q 233 88 286 126" fill={gold} fillOpacity="0.3" stroke={gold} strokeWidth="2" />
            <text x="36" y="70" fill={chalk} fontFamily="Space Mono" fontSize="10">V=∞</text>
            <text x="304" y="70" fill={chalk} fontFamily="Space Mono" fontSize="10">V=∞</text>
            <text x="180" y="145" textAnchor="middle" fill={gold} fontFamily="Space Mono" fontSize="9.5">
              n=1,2,3… quantized standing waves ψₙ(x)
            </text>
          </g>
        )}

        {scene === 'hall-effect' && (
          <g fontFamily="Space Mono" fontSize="9.5">
            <rect x="78" y="42" width="204" height="68" fill="#1b4d3e" stroke={chalk} strokeWidth="2.5" />
            <text x="180" y="34" textAnchor="middle" fill={pink} fontWeight="700">- - - - - (e⁻ pushed up)</text>
            <text x="180" y="126" textAnchor="middle" fill={mint} fontWeight="700">+ + + + +</text>
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i} cx={100 + i * 60} cy="76" r="5" fill={cyan}
                animate={{ cy: [76, 52, 76], cx: [100 + i * 40, 140 + i * 40, 100 + i * 40] }}
                transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.3 }}
              />
            ))}
            <text x="34" y="80" fill={gold} fontWeight="700">I →</text>
            <circle cx="318" cy="76" r="10" fill="none" stroke={gold} strokeWidth="2" />
            <text x="318" y="80" textAnchor="middle" fill={gold}>×</text>
            <text x="318" y="98" textAnchor="middle" fill={gold}>B in</text>
            <text x="180" y="144" textAnchor="middle" fill={chalk}>Hall Voltage V_H reveals carrier sign &amp; n</text>
          </g>
        )}

        {scene === 'nano-scale' && (
          <g fontFamily="Space Mono" fontSize="9.5" textAnchor="middle">
            {/* 0D dot */}
            <motion.circle cx="54" cy="72" r="11" fill={gold} stroke={chalk} strokeWidth="2" animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} />
            <text x="54" y="114" fill={gold} fontWeight="700">0D</text>
            <text x="54" y="128" fill={chalk}>Q-Dot</text>
            {/* 1D wire */}
            <rect x="114" y="64" width="60" height="14" rx="7" fill={cyan} stroke={chalk} strokeWidth="2" />
            <text x="144" y="114" fill={cyan} fontWeight="700">1D</text>
            <text x="144" y="128" fill={chalk}>Nanowire</text>
            {/* 2D sheet */}
            <polygon points="204,84 226,56 276,56 254,84" fill={mint} fillOpacity="0.8" stroke={chalk} strokeWidth="2" />
            <text x="240" y="114" fill={mint} fontWeight="700">2D</text>
            <text x="240" y="128" fill={chalk}>Graphene</text>
            {/* 3D bulk */}
            <g transform="translate(298,48)">
              <rect x="0" y="14" width="32" height="30" fill={pink} stroke={chalk} strokeWidth="2" />
              <polygon points="0,14 14,2 46,2 32,14" fill="#ff8ec2" stroke={chalk} strokeWidth="2" />
              <polygon points="32,14 46,2 46,32 32,44" fill="#c92a76" stroke={chalk} strokeWidth="2" />
            </g>
            <text x="320" y="114" fill={pink} fontWeight="700">3D</text>
            <text x="320" y="128" fill={chalk}>Bulk</text>
          </g>
        )}

        {scene === 'circuit-loop' && (
          <g fontFamily="Space Mono" fontSize="10">
            <rect x="76" y="34" width="208" height="84" fill="none" stroke={chalk} strokeWidth="3" />
            {/* Battery on left */}
            <rect x="66" y="60" width="20" height="32" fill="#102b22" />
            <line x1="60" y1="68" x2="92" y2="68" stroke={gold} strokeWidth="3.5" />
            <line x1="68" y1="82" x2="84" y2="82" stroke={gold} strokeWidth="2.5" />
            <text x="42" y="79" fill={gold} fontWeight="700">V</text>
            {/* Resistor zigzag top */}
            <rect x="148" y="24" width="64" height="20" fill="#102b22" />
            <polyline points="148,34 156,24 166,44 176,24 186,44 196,24 204,44 212,34" fill="none" stroke={cyan} strokeWidth="3" />
            <text x="180" y="19" textAnchor="middle" fill={cyan} fontWeight="700">R</text>
            {/* Moving current dot */}
            <motion.circle
              r="5.5" fill={mint}
              animate={{ cx: [76, 284, 284, 76, 76], cy: [34, 34, 118, 118, 34] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
            />
            <text x="180" y="82" textAnchor="middle" fill={chalk} fontWeight="700">V = I·R</text>
            <text x="180" y="142" textAnchor="middle" fill={mint}>∑I = 0 (KCL) · ∑V = 0 (KVL)</text>
          </g>
        )}

        {scene === 'ac-sine' && (
          <g fontFamily="Space Mono" fontSize="9.5">
            <line x1="26" y1="78" x2="334" y2="78" stroke={chalk} strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="26" y1="44" x2="334" y2="44" stroke={gold} strokeOpacity="0.4" strokeDasharray="4 4" />
            <text x="312" y="40" fill={gold}>V_rms</text>
            <motion.path
              d="M 26 78 Q 64 12 102 78 T 178 78 T 254 78 T 330 78"
              fill="none" stroke={cyan} strokeWidth="3.5"
              animate={{ x: [0, -16, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 52 78 Q 90 28 128 78 T 204 78 T 280 78 T 346 78"
              fill="none" stroke={pink} strokeWidth="2.5" strokeDasharray="6 3"
              animate={{ x: [0, -16, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            />
            <text x="86" y="142" fill={cyan} fontWeight="700">── v(t) = Vₘ sin ωt</text>
            <text x="220" y="142" fill={pink} fontWeight="700">--- i(t) (phase φ)</text>
          </g>
        )}

        {scene === 'motor-coil' && (
          <g fontFamily="Space Mono" fontSize="12" fontWeight="700">
            <rect x="40" y="34" width="52" height="86" fill="#c92a2a" stroke={chalk} strokeWidth="2.5" />
            <text x="66" y="83" textAnchor="middle" fill={chalk}>N</text>
            <rect x="268" y="34" width="52" height="86" fill="#1d4ed8" stroke={chalk} strokeWidth="2.5" />
            <text x="294" y="83" textAnchor="middle" fill={chalk}>S</text>
            {[50, 77, 104].map((y) => (
              <line key={y} x1="96" y1={y} x2="264" y2={y} stroke={cyan} strokeOpacity="0.4" strokeDasharray="5 4" strokeWidth="1.5" />
            ))}
            <motion.g
              style={{ transformOrigin: '180px 77px' }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3.4, ease: 'linear' }}
            >
              <circle cx="180" cy="77" r="34" fill="#1b4d3e" stroke={gold} strokeWidth="3.5" />
              <line x1="152" y1="77" x2="208" y2="77" stroke={pink} strokeWidth="4" />
              <circle cx="152" cy="77" r="5" fill={mint} />
              <circle cx="208" cy="77" r="5" fill={gold} />
            </motion.g>
            <text x="180" y="142" textAnchor="middle" fill={gold} fontSize="9.5">flux B + coil current → torque (e = −dΦ/dt)</text>
          </g>
        )}

        {scene === 'bjt-switch' && (
          <g fontFamily="Space Mono" fontSize="10">
            <circle cx="180" cy="76" r="36" fill="#1b4d3e" stroke={chalk} strokeWidth="2.5" />
            <line x1="168" y1="54" x2="168" y2="98" stroke={gold} strokeWidth="4" />
            <line x1="100" y1="76" x2="168" y2="76" stroke={cyan} strokeWidth="3" />
            <line x1="168" y1="64" x2="220" y2="30" stroke={mint} strokeWidth="3.5" />
            <line x1="168" y1="88" x2="220" y2="122" stroke={pink} strokeWidth="3.5" />
            <motion.circle r="4" fill={cyan} animate={{ cx: [102, 162] }} transition={{ repeat: Infinity, duration: 1.1 }} cy="76" />
            <motion.circle r="6.5" fill={mint} animate={{ cx: [220, 174], cy: [30, 60] }} transition={{ repeat: Infinity, duration: 0.9 }} />
            <text x="64" y="70" fill={cyan} fontWeight="700">tiny I_B</text>
            <text x="232" y="38" fill={mint} fontWeight="700">HUGE I_C = β·I_B</text>
            <text x="232" y="124" fill={pink} fontWeight="700">I_E = I_B + I_C</text>
          </g>
        )}

        {scene === 'logic-gates' && (
          <g fontFamily="Space Mono" fontSize="11" fontWeight="700">
            <rect x="44" y="38" width="34" height="28" fill={step % 2 === 0 ? mint : '#1f3d33'} stroke={chalk} strokeWidth="2" />
            <text x="61" y="56" textAnchor="middle" fill={step % 2 === 0 ? '#102b22' : chalk}>1</text>
            <rect x="44" y="88" width="34" height="28" fill={gold} stroke={chalk} strokeWidth="2" />
            <text x="61" y="106" textAnchor="middle" fill="#102b22">1</text>
            <line x1="78" y1="52" x2="144" y2="52" stroke={cyan} strokeWidth="3" />
            <line x1="78" y1="102" x2="144" y2="102" stroke={cyan} strokeWidth="3" />
            <path d="M 144 36 H 184 A 40 40 0 0 1 184 116 H 144 Z" fill="#1b4d3e" stroke={gold} strokeWidth="3" />
            <text x="176" y="81" textAnchor="middle" fill={chalk} fontSize="12">AND</text>
            <line x1="224" y1="76" x2="278" y2="76" stroke={mint} strokeWidth="3.5" />
            <motion.circle
              cx="298" cy="76" r="16" fill={mint} stroke={chalk} strokeWidth="2.5"
              animate={{ opacity: [0.55, 1, 0.55], scale: [0.95, 1.08, 0.95] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
            <text x="298" y="80" textAnchor="middle" fill="#102b22">1</text>
            <text x="180" y="142" textAnchor="middle" fill={chalk} fontSize="9.5">bits (0 / 1) → gates &amp; binary logic</text>
          </g>
        )}

        {scene === 'cpu-cycle' && (
          <g fontFamily="Space Mono" fontSize="10" fontWeight="700" textAnchor="middle">
            {[
              { x: 24, y: 52, lbl: '1. FETCH', col: cyan },
              { x: 108, y: 52, lbl: '2. DECODE', col: gold },
              { x: 192, y: 52, lbl: '3. EXEC', col: pink },
              { x: 276, y: 52, lbl: '4. STORE', col: mint },
            ].map((b, i) => (
              <g key={b.lbl}>
                <motion.rect
                  x={b.x} y={b.y} width="66" height="44" fill="#1b4d3e" stroke={b.col} strokeWidth="2.5"
                  animate={{ y: [b.y, b.y - 6, b.y] }}
                  transition={{ repeat: Infinity, duration: 2.0, delay: i * 0.45 }}
                />
                <text x={b.x + 33} y={b.y + 26} fill={b.col} fontSize="9">{b.lbl}</text>
                {i < 3 && <text x={b.x + 75} y="78" fill={chalk} fontSize="14">→</text>}
              </g>
            ))}
            <path d="M 309 102 V 122 H 57 V 102" fill="none" stroke={chalk} strokeOpacity="0.5" strokeDasharray="4 3" strokeWidth="2" />
            <text x="180" y="140" fill={chalk} fontSize="9.5">repeat billions of times per second!</text>
          </g>
        )}

        {scene === 'network-packet' && (
          <g fontFamily="Space Mono" fontSize="9.5" fontWeight="700" textAnchor="middle">
            <rect x="24" y="54" width="60" height="44" fill="#1b4d3e" stroke={cyan} strokeWidth="2.5" />
            <text x="54" y="80" fill={cyan}>SENDER</text>
            <rect x="148" y="46" width="64" height="60" rx="8" fill="#1b4d3e" stroke={gold} strokeWidth="2.5" />
            <text x="180" y="74" fill={gold}>ROUTER</text>
            <text x="180" y="88" fill={chalk} fontSize="8">IP / TCP</text>
            <rect x="276" y="54" width="60" height="44" fill="#1b4d3e" stroke={mint} strokeWidth="2.5" />
            <text x="306" y="80" fill={mint}>RECEIVER</text>
            <line x1="84" y1="76" x2="148" y2="76" stroke={chalk} strokeDasharray="5 3" strokeWidth="2" />
            <line x1="212" y1="76" x2="276" y2="76" stroke={chalk} strokeDasharray="5 3" strokeWidth="2" />
            <motion.rect
              y="68" width="16" height="16" fill={pink} stroke={chalk} strokeWidth="1.5"
              animate={{ x: [88, 256] }}
              transition={{ repeat: Infinity, duration: 2.0, ease: 'easeInOut' }}
            />
            <text x="180" y="138" fill={chalk}>message split into packets → routed → reassembled</text>
          </g>
        )}

        {scene === 'uhv-harmony' && (
          <g fontFamily="Space Mono" fontSize="9" fontWeight="700" textAnchor="middle">
            {[
              { r: 62, col: cyan, lbl: 'NATURE / EXISTENCE', ly: 26 },
              { r: 44, col: mint, lbl: 'SOCIETY', ly: 43 },
              { r: 28, col: gold, lbl: 'FAMILY', ly: 60 },
              { r: 14, col: pink, lbl: 'I', ly: 82 },
            ].map((ring, i) => (
              <g key={ring.lbl}>
                <motion.circle
                  cx="180" cy="79" r={ring.r}
                  fill={ring.col} fillOpacity="0.16" stroke={ring.col} strokeWidth="2"
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 2.6, delay: i * 0.25 }}
                  style={{ transformOrigin: '180px 79px' }}
                />
                <text x="180" y={ring.ly} fill={ring.col}>{ring.lbl}</text>
              </g>
            ))}
          </g>
        )}

        {scene === 'lab-bench' && (
          <g fontFamily="Space Mono" fontSize="9.5" fontWeight="700" textAnchor="middle">
            <line x1="24" y1="120" x2="336" y2="120" stroke={chalk} strokeWidth="3" />
            {/* Oscilloscope / Monitor */}
            <rect x="48" y="34" width="110" height="72" fill="#1b4d3e" stroke={cyan} strokeWidth="2.5" />
            <motion.path
              d="M 58 70 Q 74 42 90 70 T 122 70 T 148 70"
              fill="none" stroke={mint} strokeWidth="2.5"
              animate={{ x: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            <text x="103" y="96" fill={cyan} fontSize="8.5">MEASURE / RUN</text>
            {/* Flask / Code block */}
            <polygon points="222,106 238,56 238,38 258,38 258,56 274,106" fill={gold} fillOpacity="0.35" stroke={gold} strokeWidth="2.5" />
            <motion.circle cx="246" cy="86" r="4" fill={pink} animate={{ cy: [96, 68, 96] }} transition={{ repeat: Infinity, duration: 1.6 }} />
            <motion.circle cx="256" cy="78" r="3" fill={mint} animate={{ cy: [94, 62, 94] }} transition={{ repeat: Infinity, duration: 1.3, delay: 0.3 }} />
            <text x="180" y="140" fill={chalk}>setup → observe → verify → crush viva!</text>
          </g>
        )}
      </svg>
    </div>
  )
}
