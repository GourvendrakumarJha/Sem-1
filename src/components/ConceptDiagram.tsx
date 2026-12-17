import type { DiagramId } from '../data/types'

function Frame({
  title,
  accent,
  viewBox = '0 0 520 190',
  children,
}: {
  title: string
  accent: string
  viewBox?: string
  children: React.ReactNode
}) {
  return (
    <figure className="zine-card-sm my-3 overflow-hidden bg-[#fffdf7] text-[#18122b]">
      <figcaption
        className="px-3 py-1 text-[11px] font-mono-zine font-bold uppercase tracking-wider border-b-2 border-[#141414] text-[#141414]"
        style={{ backgroundColor: accent }}
      >
        FIG · {title}
      </figcaption>
      <div className="p-2 flex justify-center">
        <svg viewBox={viewBox} className="w-full max-w-[520px] h-auto" role="img" aria-label={title}>
          {children}
        </svg>
      </div>
    </figure>
  )
}

export function ConceptDiagram({ id, accent }: { id: DiagramId; accent: string }) {
  switch (id) {
    case 'matrix-echelon':
      return (
        <Frame title="Row-Echelon Staircase vs Normal Form" accent={accent}>
          <rect x="24" y="26" width="180" height="128" rx="8" fill="#FFF6CC" stroke="#141414" strokeWidth="2.5" />
          <text x="114" y="48" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">ECHELON FORM</text>
          <path d="M44 64 H82 V88 H120 V112 H184" fill="none" stroke="#FF4D9D" strokeWidth="3.5" strokeDasharray="5 3" />
          <g fontFamily="Space Mono" fontSize="16" fontWeight="700" textAnchor="middle">
            <text x="64" y="80" fill="#141414">1*</text><text x="102" y="80">2</text><text x="140" y="80">5</text><text x="172" y="80">3</text>
            <text x="64" y="106" fill="#888">0</text><text x="102" y="106" fill="#141414">1*</text><text x="140" y="106">-1</text><text x="172" y="106">4</text>
            <text x="64" y="132" fill="#888">0</text><text x="102" y="132" fill="#888">0</text><text x="140" y="132" fill="#888">0</text><text x="172" y="132" fill="#888">0</text>
          </g>
          <text x="114" y="172" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">2 non-zero rows ⇒ Rank r = 2</text>

          <path d="M222 90 H290" stroke="#141414" strokeWidth="3" />
          <polygon points="290,83 304,90 290,97" fill="#141414" />
          <text x="260" y="78" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">Row + Col</text>

          <rect x="316" y="26" width="180" height="128" rx="8" fill="#EFFCC9" stroke="#141414" strokeWidth="2.5" />
          <text x="406" y="48" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">NORMAL FORM [Ir | 0]</text>
          <rect x="338" y="60" width="76" height="52" fill="#FFD426" stroke="#141414" strokeWidth="2" rx="4" />
          <g fontFamily="Space Mono" fontSize="16" fontWeight="700" textAnchor="middle">
            <text x="358" y="82">1</text><text x="394" y="82">0</text><text x="434" y="82" fill="#888">0</text><text x="468" y="82" fill="#888">0</text>
            <text x="358" y="106">0</text><text x="394" y="106">1</text><text x="434" y="106" fill="#888">0</text><text x="468" y="106" fill="#888">0</text>
            <text x="358" y="132" fill="#888">0</text><text x="394" y="132" fill="#888">0</text><text x="434" y="132" fill="#888">0</text><text x="468" y="132" fill="#888">0</text>
          </g>
          <text x="406" y="172" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Identity block I₂ ⇒ Rank r = 2</text>
        </Frame>
      )

    case 'mvt-tangent':
      return (
        <Frame title="Lagrange's Mean Value Theorem (Parallel Tangent)" accent={accent}>
          <line x1="40" y1="152" x2="480" y2="152" stroke="#141414" strokeWidth="2" />
          <line x1="64" y1="168" x2="64" y2="20" stroke="#141414" strokeWidth="2" />
          <path d="M105 130 C180 18, 320 22, 415 78" fill="none" stroke="#141414" strokeWidth="3.5" />
          {/* Secant */}
          <line x1="88" y1="133" x2="438" y2="74" stroke="#38BDF8" strokeWidth="2.8" strokeDasharray="6 4" />
          {/* Parallel tangent */}
          <line x1="120" y1="73" x2="395" y2="27" stroke="#FF4D9D" strokeWidth="3" />
          <circle cx="105" cy="130" r="5.5" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <circle cx="415" cy="78" r="5.5" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <circle cx="255" cy="50" r="6" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
          <line x1="105" y1="130" x2="105" y2="152" stroke="#141414" strokeDasharray="3 3" />
          <line x1="255" y1="50" x2="255" y2="152" stroke="#FF4D9D" strokeDasharray="3 3" />
          <line x1="415" y1="78" x2="415" y2="152" stroke="#141414" strokeDasharray="3 3" />
          <text x="105" y="169" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700">a</text>
          <text x="255" y="169" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700" fill="#c91868">c</text>
          <text x="415" y="169" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700">b</text>
          <text x="255" y="26" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700" fill="#c91868">Tangent slope f'(c) = Secant slope</text>
          <text x="332" y="114" fontFamily="DM Sans" fontSize="11" fontWeight="700" fill="#0369a1">Secant AB</text>
        </Frame>
      )

    case 'coord-systems':
      return (
        <Frame title="Cylindrical (ρ, φ, z) & Spherical (r, θ, φ) Jacobians" accent={accent}>
          <rect x="20" y="18" width="225" height="154" rx="8" fill="#FFF6CC" stroke="#141414" strokeWidth="2" />
          <text x="132" y="38" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">CYLINDRICAL (ρ, φ, z)</text>
          <line x1="120" y1="125" x2="120" y2="52" stroke="#141414" strokeWidth="2" />
          <line x1="120" y1="125" x2="195" y2="125" stroke="#141414" strokeWidth="2" />
          <line x1="120" y1="125" x2="72" y2="152" stroke="#141414" strokeWidth="2" />
          <ellipse cx="120" cy="72" rx="44" ry="12" fill="none" stroke="#FF6B2B" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="120" y1="125" x2="158" y2="136" stroke="#141414" strokeWidth="2.5" />
          <line x1="158" y1="136" x2="158" y2="78" stroke="#FF4D9D" strokeWidth="2.5" />
          <circle cx="158" cy="78" r="4.5" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
          <text x="167" y="108" fontFamily="Space Mono" fontSize="11" fontWeight="700">z</text>
          <text x="139" y="143" fontFamily="Space Mono" fontSize="11" fontWeight="700">ρ</text>
          <text x="132" y="164" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">dV = ρ dρ dφ dz</text>

          <rect x="275" y="18" width="225" height="154" rx="8" fill="#DCF4FF" stroke="#141414" strokeWidth="2" />
          <text x="387" y="38" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">SPHERICAL (r, θ, φ)</text>
          <circle cx="385" cy="108" r="42" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="385" y1="115" x2="385" y2="52" stroke="#141414" strokeWidth="2" />
          <line x1="385" y1="115" x2="455" y2="115" stroke="#141414" strokeWidth="2" />
          <line x1="385" y1="115" x2="420" y2="76" stroke="#FF4D9D" strokeWidth="3" />
          <line x1="420" y1="76" x2="420" y2="132" stroke="#141414" strokeDasharray="3 3" />
          <circle cx="420" cy="76" r="4.5" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          <text x="394" y="88" fontFamily="Space Mono" fontSize="11" fontWeight="700">θ</text>
          <text x="411" y="99" fontFamily="Space Mono" fontSize="11" fontWeight="700">r</text>
          <text x="387" y="164" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">dV = r² sinθ dr dθ dφ</text>
        </Frame>
      )

    case 'vector-ops':
      return (
        <Frame title="Physical Meaning: Gradient, Divergence & Curl" accent={accent}>
          {/* Gradient */}
          <rect x="16" y="20" width="150" height="150" rx="8" fill="#FFF6CC" stroke="#141414" strokeWidth="2" />
          <circle cx="91" cy="96" r="38" fill="none" stroke="#141414" strokeWidth="1.5" />
          <circle cx="91" cy="96" r="24" fill="none" stroke="#141414" strokeWidth="1.5" />
          <circle cx="91" cy="96" r="10" fill="#FF6B2B" stroke="#141414" strokeWidth="1.5" />
          <line x1="120" y1="118" x2="99" y2="102" stroke="#FF4D9D" strokeWidth="3.5" />
          <text x="91" y="42" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">∇φ (GRADIENT)</text>
          <text x="91" y="156" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700">Steepest uphill</text>
          {/* Divergence */}
          <rect x="185" y="20" width="150" height="150" rx="8" fill="#EFFCC9" stroke="#141414" strokeWidth="2" />
          <circle cx="260" cy="96" r="6" fill="#141414" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180
            return (
              <line
                key={a}
                x1={260 + Math.cos(rad) * 12}
                y1={96 + Math.sin(rad) * 12}
                x2={260 + Math.cos(rad) * 34}
                y2={96 + Math.sin(rad) * 34}
                stroke="#0a7a4b"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )
          })}
          <text x="260" y="42" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">∇·F (DIVERGENCE)</text>
          <text x="260" y="156" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700">Outflow (0 = solenoidal)</text>
          {/* Curl */}
          <rect x="354" y="20" width="150" height="150" rx="8" fill="#FFE3F0" stroke="#141414" strokeWidth="2" />
          <path d="M429 64 A32 32 0 1 1 399 106" fill="none" stroke="#FF4D9D" strokeWidth="4" strokeLinecap="round" />
          <polygon points="393,103 402,95 406,108" fill="#FF4D9D" />
          <circle cx="429" cy="96" r="5" fill="#141414" />
          <text x="429" y="42" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">∇×F (CURL)</text>
          <text x="429" y="156" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700">Spin (0 = irrotational)</text>
        </Frame>
      )

    case 'newtons-rings':
      return (
        <Frame title="Newton's Rings Setup & Concentric Fringe Pattern" accent={accent}>
          {/* Setup */}
          <rect x="34" y="140" width="210" height="18" fill="#93c5fd" stroke="#141414" strokeWidth="2.5" />
          <path d="M46 108 H232 Q139 148 46 108 Z" fill="#e0f2fe" stroke="#141414" strokeWidth="2.5" />
          <line x1="115" y1="68" x2="165" y2="28" stroke="#141414" strokeWidth="3" />
          <line x1="20" y1="48" x2="138" y2="48" stroke="#FFD426" strokeWidth="4" />
          <line x1="138" y1="48" x2="138" y2="140" stroke="#FFD426" strokeWidth="3" strokeDasharray="5 3" />
          <text x="38" y="40" fontFamily="Space Mono" fontSize="10" fontWeight="700">Sodium (λ)</text>
          <text x="172" y="40" fontFamily="Space Mono" fontSize="10" fontWeight="700">45° Glass G</text>
          <text x="139" y="102" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700">Plano-convex lens (R)</text>
          <text x="139" y="174" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700">Air film (t = 0 at center)</text>
          {/* Rings */}
          <rect x="315" y="18" width="160" height="154" rx="10" fill="#141414" />
          {[62, 50, 38, 26, 14].map((r, i) => (
            <circle key={r} cx="395" cy="95" r={r} fill="none" stroke={i % 2 === 0 ? '#FFD426' : '#141414'} strokeWidth="5" />
          ))}
          <circle cx="395" cy="95" r="7" fill="#000" stroke="#FFD426" strokeWidth="1.5" />
          <text x="395" y="165" textAnchor="middle" fontFamily="Space Mono" fontSize="9.5" fill="#FFD426" fontWeight="700">DARK CENTER (π shift)</text>
        </Frame>
      )

    case 'laser-cavity':
      return (
        <Frame title="Optical Resonator Cavity & Stimulated Emission" accent={accent}>
          <rect x="52" y="34" width="18" height="114" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <rect x="376" y="34" width="18" height="114" fill="#bae6fd" stroke="#141414" strokeWidth="2.5" strokeDasharray="5 3" />
          <rect x="108" y="48" width="230" height="86" rx="10" fill="#FFE3F0" stroke="#141414" strokeWidth="2.5" />
          <line x1="70" y1="78" x2="376" y2="78" stroke="#FF4D9D" strokeWidth="3.5" />
          <line x1="70" y1="92" x2="495" y2="92" stroke="#e11d48" strokeWidth="5" />
          <line x1="70" y1="106" x2="376" y2="106" stroke="#FF4D9D" strokeWidth="3.5" />
          <text x="61" y="166" textAnchor="middle" fontFamily="Space Mono" fontSize="9.5" fontWeight="700">100% Mirror</text>
          <text x="385" y="166" textAnchor="middle" fontFamily="Space Mono" fontSize="9.5" fontWeight="700">~95% Partial</text>
          <text x="223" y="68" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Active Medium (N₂ &gt; N₁)</text>
          <text x="223" y="124" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">hν → 2hν → 4hν ...</text>
          <text x="454" y="80" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700" fill="#be123c">LASER BEAM</text>
        </Frame>
      )

    case 'optical-fiber':
      return (
        <Frame title="Step-Index Optical Fiber & Acceptance Cone" accent={accent}>
          <rect x="148" y="34" width="340" height="122" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <rect x="148" y="62" width="340" height="66" fill="#FFFDF7" stroke="#141414" strokeWidth="2.5" />
          <line x1="20" y1="95" x2="490" y2="95" stroke="#141414" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Cone */}
          <polygon points="148,95 62,48 62,142" fill="#FFD426" opacity="0.45" />
          <line x1="72" y1="60" x2="148" y2="95" stroke="#FF4D9D" strokeWidth="3.5" />
          <polyline points="148,95 224,62 308,128 392,62 476,128" fill="none" stroke="#FF4D9D" strokeWidth="3.5" />
          <text x="90" y="100" fontFamily="Space Mono" fontSize="11" fontWeight="700">θa</text>
          <text x="224" y="80" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">θ &gt; θc (TIR)</text>
          <text x="430" y="52" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">Cladding (n₂)</text>
          <text x="430" y="100" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">Core (n₁ &gt; n₂)</text>
          <text x="260" y="175" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">NA = sin(θa) = √(n₁² − n₂²)</text>
        </Frame>
      )

    case 'em-wave':
      return (
        <Frame title="Transverse Electromagnetic Wave (E ⊥ B ⊥ S)" accent={accent}>
          <line x1="40" y1="96" x2="480" y2="96" stroke="#141414" strokeWidth="2.5" />
          <polygon points="480,90 494,96 480,102" fill="#141414" />
          <path d="M50 96 Q105 16 160 96 T270 96 T380 96 T465 96" fill="none" stroke="#FF4D9D" strokeWidth="3.8" />
          <path d="M50 96 Q105 138 160 96 T270 96 T380 96 T465 96" fill="none" stroke="#38BDF8" strokeWidth="3.2" strokeDasharray="6 3" />
          {[105, 215, 325].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="96" x2={x} y2={i % 2 === 0 ? 58 : 134} stroke="#FF4D9D" strokeWidth="2.5" />
              <line x1={x} y1="96" x2={x + (i % 2 === 0 ? -18 : 18)} y2={i % 2 === 0 ? 114 : 78} stroke="#38BDF8" strokeWidth="2.5" />
            </g>
          ))}
          <text x="105" y="34" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700" fill="#be123c">E (y-axis)</text>
          <text x="105" y="156" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700" fill="#0369a1">B (z-axis)</text>
          <text x="458" y="82" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">S = E×H (c)</text>
        </Frame>
      )

    case 'tunneling':
      return (
        <Frame title="Quantum Tunneling Through a Potential Barrier (E < V₀)" accent={accent}>
          <rect x="210" y="34" width="96" height="122" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
          <line x1="20" y1="156" x2="500" y2="156" stroke="#141414" strokeWidth="2.5" />
          <line x1="20" y1="92" x2="500" y2="92" stroke="#141414" strokeWidth="1.5" strokeDasharray="5 4" />
          {/* Incident wave */}
          <path d="M26 92 Q48 48 70 92 T114 92 T158 92 T202 92 L210 76" fill="none" stroke="#FF4D9D" strokeWidth="3.5" />
          {/* Exponential decay */}
          <path d="M210 76 Q246 88 306 89" fill="none" stroke="#141414" strokeWidth="3.5" strokeDasharray="4 2" />
          {/* Transmitted wave */}
          <path d="M306 92 Q328 76 350 92 T394 92 T438 92 T482 92" fill="none" stroke="#0a7a4b" strokeWidth="3.5" />
          <text x="115" y="36" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">Region I: ψ inc</text>
          <text x="258" y="56" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">Barrier V₀</text>
          <text x="258" y="132" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">e^(−αx)</text>
          <text x="405" y="36" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700" fill="#0a7a4b">Region III: Tunneled!</text>
          <text x="46" y="84" fontFamily="Space Mono" fontSize="10" fontWeight="700">E &lt; V₀</text>
        </Frame>
      )

    case 'energy-bands':
      return (
        <Frame title="Energy Band Diagrams: Metal vs Semiconductor vs Insulator" accent={accent}>
          {/* Metal */}
          <rect x="44" y="42" width="106" height="58" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <rect x="44" y="82" width="106" height="58" fill="#FFD426" stroke="#141414" strokeWidth="2.5" opacity="0.88" />
          <text x="97" y="68" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">CB</text>
          <text x="97" y="118" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">VB</text>
          <text x="97" y="164" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Metal (Eg = 0)</text>
          {/* Semiconductor */}
          <rect x="207" y="34" width="106" height="44" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <rect x="207" y="102" width="106" height="44" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
          <text x="260" y="60" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">CB</text>
          <text x="260" y="94" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700" fill="#be123c">Eg ≈ 1 eV</text>
          <text x="260" y="128" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">VB</text>
          <text x="260" y="168" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Semiconductor</text>
          {/* Insulator */}
          <rect x="370" y="20" width="106" height="34" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <rect x="370" y="116" width="106" height="34" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
          <text x="423" y="42" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">CB</text>
          <text x="423" y="88" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700" fill="#be123c">Eg &gt; 5 eV</text>
          <text x="423" y="138" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">VB</text>
          <text x="423" y="168" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Insulator</text>
        </Frame>
      )

    case 'star-delta':
      return (
        <Frame title="Star (Y) ↔ Delta (Δ) Resistance Transformation" accent={accent}>
          {/* Star */}
          <line x1="126" y1="38" x2="126" y2="96" stroke="#141414" strokeWidth="3" />
          <line x1="126" y1="96" x2="66" y2="146" stroke="#141414" strokeWidth="3" />
          <line x1="126" y1="96" x2="186" y2="146" stroke="#141414" strokeWidth="3" />
          <rect x="116" y="54" width="20" height="28" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          <circle cx="126" cy="36" r="5" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
          <circle cx="64" cy="148" r="5" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
          <circle cx="188" cy="148" r="5" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
          <text x="126" y="24" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">1</text>
          <text x="50" y="154" fontFamily="Space Mono" fontSize="11" fontWeight="700">2</text>
          <text x="196" y="154" fontFamily="Space Mono" fontSize="11" fontWeight="700">3</text>
          <text x="148" y="72" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₁</text>
          <text x="74" y="118" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₂</text>
          <text x="160" y="118" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₃</text>
          <text x="126" y="175" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">STAR (Y)</text>

          <text x="260" y="102" textAnchor="middle" fontFamily="Archivo Black" fontSize="24">⇄</text>

          {/* Delta */}
          <polygon points="394,38 330,146 458,146" fill="#FFE6D9" stroke="#141414" strokeWidth="3" />
          <circle cx="394" cy="38" r="5" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <circle cx="330" cy="146" r="5" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <circle cx="458" cy="146" r="5" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <text x="394" y="24" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">1</text>
          <text x="314" y="152" fontFamily="Space Mono" fontSize="11" fontWeight="700">2</text>
          <text x="466" y="152" fontFamily="Space Mono" fontSize="11" fontWeight="700">3</text>
          <text x="342" y="92" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₁₂</text>
          <text x="424" y="92" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₃₁</text>
          <text x="394" y="138" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">R₂₃</text>
          <text x="394" y="175" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">DELTA (Δ)</text>
        </Frame>
      )

    case 'power-triangle':
      return (
        <Frame title="AC Power Triangle (Active P, Reactive Q, Apparent S)" accent={accent}>
          <polygon points="105,148 375,148 375,38" fill="#FFF6CC" stroke="#141414" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="357" y="130" width="18" height="18" fill="none" stroke="#141414" strokeWidth="2.5" />
          <path d="M152 148 A47 47 0 0 0 148 130" fill="none" stroke="#FF4D9D" strokeWidth="3" />
          <text x="166" y="139" fontFamily="Space Mono" fontSize="13" fontWeight="700" fill="#be123c">φ</text>
          <text x="240" y="170" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700">Active Power P = VI cosφ (W)</text>
          <text x="444" y="96" textAnchor="middle" fontFamily="Space Mono" fontSize="11.5" fontWeight="700">Q = VI sinφ</text>
          <text x="444" y="112" textAnchor="middle" fontFamily="Space Mono" fontSize="10">(VAR)</text>
          <text x="218" y="80" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700" transform="rotate(-22 218 80)">Apparent S = VI (VA)</text>
        </Frame>
      )

    case 'transformer':
      return (
        <Frame title="Single-Phase Core-Type Transformer (Mutual Induction)" accent={accent}>
          <rect x="132" y="28" width="256" height="128" rx="6" fill="#d1d5db" stroke="#141414" strokeWidth="3" />
          <rect x="182" y="64" width="156" height="56" rx="4" fill="#fffdf7" stroke="#141414" strokeWidth="2.5" />
          <rect x="157" y="46" width="206" height="92" rx="4" fill="none" stroke="#FF6B2B" strokeWidth="3" strokeDasharray="8 4" />
          {[58, 76, 94, 112].map((y) => (
            <rect key={y} x="112" y={y} width="44" height="11" rx="4" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          ))}
          {[52, 66, 80, 94, 108, 122].map((y) => (
            <rect key={y} x="364" y={y} width="44" height="10" rx="4" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          ))}
          <text x="64" y="96" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">V₁, N₁</text>
          <text x="456" y="96" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">V₂, N₂</text>
          <text x="260" y="96" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700" fill="#c2410c">Flux Φm</text>
          <text x="260" y="176" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">Laminated silicon steel core (cuts eddy-current loss)</text>
        </Frame>
      )

    case 'pn-diode-iv':
      return (
        <Frame title="P-N Junction Diode V-I Characteristics (Silicon)" accent={accent}>
          <line x1="36" y1="108" x2="484" y2="108" stroke="#141414" strokeWidth="2" />
          <line x1="270" y1="18" x2="270" y2="176" stroke="#141414" strokeWidth="2" />
          {/* Forward */}
          <path d="M270 108 L344 106 Q368 102 384 26" fill="none" stroke="#0a7a4b" strokeWidth="3.8" />
          {/* Reverse */}
          <path d="M270 108 L130 112 L118 168" fill="none" stroke="#e11d48" strokeWidth="3.8" />
          <circle cx="348" cy="106" r="4.5" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          <text x="352" y="126" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">0.7 V (Knee)</text>
          <text x="128" y="98" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700" fill="#be123c">VBR (Breakdown)</text>
          <text x="434" y="54" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700" fill="#0a7a4b">Forward (mA)</text>
          <text x="196" y="142" textAnchor="middle" fontFamily="DM Sans" fontSize="11" fontWeight="700" fill="#be123c">Reverse (μA)</text>
        </Frame>
      )

    case 'power-grid':
      return (
        <Frame title="Electric Power System: Generation → Transmission → Distribution" accent={accent}>
          {[
            { x: 14, w: 98, label: 'GENERATION', sub: '11 kV AC', bg: '#FFD426' },
            { x: 138, w: 98, label: 'STEP-UP TX', sub: '132–400 kV', bg: '#FF6B2B' },
            { x: 262, w: 108, label: 'SUBSTATION', sub: '33 / 11 kV', bg: '#38BDF8' },
            { x: 396, w: 108, label: 'CONSUMERS', sub: '415V / 230V', bg: '#4ADE80' },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y="56" width={b.w} height="72" rx="8" fill={b.bg} stroke="#141414" strokeWidth="2.5" />
              <text x={b.x + b.w / 2} y="88" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">{b.label}</text>
              <text x={b.x + b.w / 2} y="108" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700">{b.sub}</text>
              {i < 3 && <text x={b.x + b.w + 13} y="98" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">→</text>}
            </g>
          ))}
          <text x="260" y="158" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700">High transmission voltage ⇒ Low current ⇒ Minimal I²R copper loss!</text>
        </Frame>
      )

    case 'von-neumann':
      return (
        <Frame title="Von Neumann Stored-Program Architecture" accent={accent}>
          <rect x="20" y="66" width="90" height="58" rx="8" fill="#38BDF8" stroke="#141414" strokeWidth="2.5" />
          <text x="65" y="100" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">INPUT</text>

          <rect x="148" y="20" width="224" height="106" rx="10" fill="#EFFCC9" stroke="#141414" strokeWidth="2.5" />
          <text x="260" y="40" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">CPU</text>
          <rect x="166" y="50" width="88" height="60" rx="6" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          <text x="210" y="78" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">Control</text>
          <text x="210" y="94" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">Unit (CU)</text>
          <rect x="268" y="50" width="88" height="60" rx="6" fill="#FF6B2B" stroke="#141414" strokeWidth="2" />
          <text x="312" y="78" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">ALU +</text>
          <text x="312" y="94" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">Registers</text>

          <rect x="166" y="140" width="188" height="36" rx="6" fill="#FF4D9D" stroke="#141414" strokeWidth="2.5" />
          <text x="260" y="163" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">MAIN MEMORY (Data+Code)</text>

          <rect x="410" y="66" width="90" height="58" rx="8" fill="#4ADE80" stroke="#141414" strokeWidth="2.5" />
          <text x="455" y="100" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">OUTPUT</text>

          <text x="129" y="100" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">→</text>
          <text x="391" y="100" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">→</text>
          <text x="260" y="137" textAnchor="middle" fontFamily="Archivo Black" fontSize="14">↕</text>
        </Frame>
      )

    case 'memory-hierarchy':
      return (
        <Frame title="Memory Hierarchy Pyramid (Speed ↑ · Size ↓ · Cost/Bit ↑)" accent={accent}>
          {[
            { y: 18, w: 120, label: 'Registers (~ns)', bg: '#FF4D9D' },
            { y: 50, w: 190, label: 'Cache L1/L2/L3 (SRAM)', bg: '#FF6B2B' },
            { y: 82, w: 266, label: 'Main Memory (DRAM)', bg: '#FFD426' },
            { y: 114, w: 342, label: 'Secondary (SSD / HDD)', bg: '#B8F229' },
            { y: 146, w: 416, label: 'Tertiary / Cloud Archive (TB–PB)', bg: '#38BDF8' },
          ].map((l) => (
            <g key={l.label}>
              <rect x={260 - l.w / 2} y={l.y} width={l.w} height="28" rx="4" fill={l.bg} stroke="#141414" strokeWidth="2" />
              <text x="260" y={l.y + 18} textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">{l.label}</text>
            </g>
          ))}
        </Frame>
      )

    case 'network-topologies':
      return (
        <Frame title="Four Classic Network Topologies" accent={accent}>
          {/* Star */}
          <g transform="translate(68,90)">
            {[0, 72, 144, 216, 288].map((a) => {
              const r = (a * Math.PI) / 180
              return (
                <g key={a}>
                  <line x1="0" y1="0" x2={Math.cos(r) * 38} y2={Math.sin(r) * 38} stroke="#141414" strokeWidth="2.5" />
                  <circle cx={Math.cos(r) * 38} cy={Math.sin(r) * 38} r="7" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
                </g>
              )
            })}
            <circle cx="0" cy="0" r="10" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
            <text y="68" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">STAR</text>
          </g>
          {/* Bus */}
          <g transform="translate(194,90)">
            <line x1="-46" y1="0" x2="46" y2="0" stroke="#141414" strokeWidth="5" />
            {[-30, 0, 30].map((x, i) => (
              <g key={x}>
                <line x1={x} y1="0" x2={x} y2={i % 2 === 0 ? -28 : 28} stroke="#141414" strokeWidth="2.5" />
                <circle cx={x} cy={i % 2 === 0 ? -28 : 28} r="7" fill="#B8F229" stroke="#141414" strokeWidth="2" />
              </g>
            ))}
            <text y="68" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">BUS</text>
          </g>
          {/* Ring */}
          <g transform="translate(324,90)">
            <circle cx="0" cy="0" r="32" fill="none" stroke="#141414" strokeWidth="3" />
            {[0, 90, 180, 270].map((a) => {
              const r = (a * Math.PI) / 180
              return <circle key={a} cx={Math.cos(r) * 32} cy={Math.sin(r) * 32} r="7" fill="#FF6B2B" stroke="#141414" strokeWidth="2" />
            })}
            <text y="68" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">RING</text>
          </g>
          {/* Mesh */}
          <g transform="translate(450,90)">
            {[[-26, -24], [26, -24], [26, 24], [-26, 24]].map(([x1, y1], i, arr) =>
              arr.slice(i + 1).map(([x2, y2], j) => (
                <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#141414" strokeWidth="2" />
              ))
            )}
            {[[-26, -24], [26, -24], [26, 24], [-26, 24]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="7.5" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
            ))}
            <text y="68" textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">MESH</text>
          </g>
        </Frame>
      )

    case 'cia-triad':
      return (
        <Frame title="Cybersecurity CIA Triad" accent={accent}>
          <polygon points="260,30 140,152 380,152" fill="#EFFCC9" stroke="#141414" strokeWidth="3.5" strokeLinejoin="round" />
          <text x="260" y="116" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">INFO SEC</text>
          <rect x="172" y="12" width="176" height="30" rx="6" fill="#FFD426" stroke="#141414" strokeWidth="2" />
          <text x="260" y="32" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">CONFIDENTIALITY</text>
          <rect x="44" y="140" width="150" height="30" rx="6" fill="#38BDF8" stroke="#141414" strokeWidth="2" />
          <text x="119" y="160" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">INTEGRITY</text>
          <rect x="326" y="140" width="150" height="30" rx="6" fill="#FF4D9D" stroke="#141414" strokeWidth="2" />
          <text x="401" y="160" textAnchor="middle" fontFamily="Space Mono" fontSize="10.5" fontWeight="700">AVAILABILITY</text>
        </Frame>
      )

    case 'blockchain-chain':
      return (
        <Frame title="Blockchain: Cryptographically Linked Blocks" accent={accent}>
          {[
            { x: 18, n: 'BLOCK #0 (Genesis)', prev: '0000', hash: '9a4f' },
            { x: 188, n: 'BLOCK #1', prev: '9a4f', hash: '3c8e' },
            { x: 358, n: 'BLOCK #2', prev: '3c8e', hash: '7b1d' },
          ].map((b, i) => (
            <g key={b.n}>
              <rect x={b.x} y="34" width="142" height="114" rx="8" fill={i === 0 ? '#FFD426' : '#FFFDF7'} stroke="#141414" strokeWidth="2.5" />
              <text x={b.x + 71} y="56" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700">{b.n}</text>
              <line x1={b.x} y1="66" x2={b.x + 142} y2="66" stroke="#141414" strokeWidth="2" />
              <text x={b.x + 10} y="86" fontFamily="Space Mono" fontSize="10">Data: Txns + Time</text>
              <text x={b.x + 10} y="106" fontFamily="Space Mono" fontSize="10" fill="#be123c" fontWeight="700">Prev: {b.prev}...</text>
              <text x={b.x + 10} y="128" fontFamily="Space Mono" fontSize="10" fill="#0a7a4b" fontWeight="700">Hash: {b.hash}...</text>
              {i < 2 && <text x={b.x + 156} y="98" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">←</text>}
            </g>
          ))}
          <text x="260" y="172" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700">Tamper with Block #1 ⇒ Hash 3c8e breaks ⇒ Block #2 instantly rejects it!</text>
        </Frame>
      )

    case 'self-body':
      return (
        <Frame title="Human Being = Co-existence of Self (I) & Body" accent={accent}>
          <rect x="26" y="30" width="194" height="122" rx="12" fill="#2CE6B8" stroke="#141414" strokeWidth="2.5" />
          <text x="123" y="56" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700">SELF ('I') — Sentient</text>
          <text x="123" y="80" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700">Need: Happiness (Continuous)</text>
          <text x="123" y="100" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5">Desire · Thought · Expectation</text>
          <text x="123" y="122" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5">Seer · Doer · Enjoyer</text>

          <text x="260" y="88" textAnchor="middle" fontFamily="Archivo Black" fontSize="22">⇄</text>
          <text x="260" y="108" textAnchor="middle" fontFamily="Space Mono" fontSize="9.5" fontWeight="700">Info only</text>

          <rect x="300" y="30" width="194" height="122" rx="12" fill="#FFD426" stroke="#141414" strokeWidth="2.5" />
          <text x="397" y="56" textAnchor="middle" fontFamily="Space Mono" fontSize="12" fontWeight="700">BODY — Material</text>
          <text x="397" y="80" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700">Need: Physico-chemical</text>
          <text x="397" y="100" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5">Temporary & Quantitative</text>
          <text x="397" y="122" textAnchor="middle" fontFamily="DM Sans" fontSize="11.5">Instrument of 'I'</text>
        </Frame>
      )

    case 'four-orders':
      return (
        <Frame title="The Four Orders of Nature (Mutual Fulfilment)" accent={accent}>
          {[
            { x: 24, y: 24, title: '1. MATERIAL', sub: 'Soil, Air, Water, Metals', bg: '#FFD426' },
            { x: 280, y: 24, title: '2. PRANIC (PLANT)', sub: 'Trees, Herbs, Bio-order', bg: '#B8F229' },
            { x: 24, y: 112, title: '3. ANIMAL', sub: 'Body + Self (will to live)', bg: '#38BDF8' },
            { x: 280, y: 112, title: '4. HUMAN', sub: 'Needs Right Understanding!', bg: '#FF85B3' },
          ].map((o) => (
            <g key={o.title}>
              <rect x={o.x} y={o.y} width="216" height="58" rx="8" fill={o.bg} stroke="#141414" strokeWidth="2.5" />
              <text x={o.x + 108} y={o.y + 24} textAnchor="middle" fontFamily="Space Mono" fontSize="11" fontWeight="700">{o.title}</text>
              <text x={o.x + 108} y={o.y + 44} textAnchor="middle" fontFamily="DM Sans" fontSize="11.5" fontWeight="700">{o.sub}</text>
            </g>
          ))}
          <text x="260" y="60" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">⇄</text>
          <text x="132" y="102" textAnchor="middle" fontFamily="Archivo Black" fontSize="18">↕</text>
          <text x="388" y="102" textAnchor="middle" fontFamily="Space Mono" fontSize="10" fontWeight="700" fill="#be123c">← missing?</text>
        </Frame>
      )
  }
}
