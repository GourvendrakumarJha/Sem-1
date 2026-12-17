export interface CheatGroup {
  code: string
  subject: string
  accent: string
  items: { label: string; expr?: string; note: string }[]
}

export const CHEATSHEET_GROUPS: CheatGroup[] = [
  {
    code: '100102',
    subject: 'Engineering Mathematics–I',
    accent: '#FFD426',
    items: [
      { label: 'Inverse & Rank', expr: String.raw`A^{-1} = \frac{\operatorname{adj} A}{|A|}, \quad \rho(A) = \text{\# non-zero echelon rows}`, note: 'Singular iff |A| = 0.' },
      { label: 'Eigenvalues', expr: String.raw`|A - \lambda I| = 0, \quad \sum\lambda_i = \operatorname{tr}(A), \quad \prod\lambda_i = |A|`, note: 'Cayley–Hamilton: A satisfies its own char. poly!' },
      { label: 'Consistency', note: 'AX = B: ρ(A)=ρ(A|B)=n → unique; < n → ∞ solutions; ρ(A)≠ρ(A|B) → none.' },
      { label: 'Rolle / Lagrange / Cauchy', expr: String.raw`f'(c)=\frac{f(b)-f(a)}{b-a}, \quad \frac{f'(c)}{g'(c)}=\frac{f(b)-f(a)}{g(b)-g(a)}`, note: 'L’Hôpital works ONLY on 0/0 or ∞/∞!' },
      { label: 'Maclaurin Gems', expr: String.raw`e^x=\sum\frac{x^n}{n!},\; \sin x = x-\frac{x^3}{3!}+\cdots,\; \cos x = 1-\frac{x^2}{2!}+\cdots`, note: 'Taylor expands around x = a instead of 0.' },
      { label: 'Radius of Curvature', expr: String.raw`\rho = \frac{(1 + y_1^2)^{3/2}}{y_2}`, note: 'Polar: (r² + r₁²)^(3/2) / (r² + 2r₁² − rr₂).' },
      { label: 'Euler’s Homogeneous Thm', expr: String.raw`x u_x + y u_y = n u`, note: '2nd order: x²u_xx + 2xy u_xy + y²u_yy = n(n−1)u.' },
      { label: '2D Extrema (rt − s²)', expr: String.raw`D = f_{xx}f_{yy} - f_{xy}^2`, note: 'D>0, r<0 → max; D>0, r>0 → min; D<0 → saddle.' },
      { label: 'Jacobian (Polar / Sph.)', expr: String.raw`dx\,dy = r\,dr\,d\theta, \quad dV = r^2\sin\theta\,dr\,d\theta\,d\phi`, note: 'Never forget the r!' },
      { label: 'Beta & Gamma', expr: String.raw`\Gamma(n)=(n-1)!,\; \Gamma\!\left(\tfrac12\right)=\sqrt{\pi},\; B(m,n)=\frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}`, note: 'B(m,n) = 2∫₀^(π/2) sin^(2m−1)θ cos^(2n−1)θ dθ.' },
      { label: 'Vector Integral Theorems', expr: String.raw`\oint \mathbf{F}\cdot d\mathbf{r} = \iint (\nabla\times\mathbf{F})\cdot\hat{n}\,dS, \quad \iint\mathbf{F}\cdot\hat{n}\,dS = \iiint \nabla\cdot\mathbf{F}\,dV`, note: 'Green (2D), Stokes (curl), Gauss (div). div(curl F)=0, curl(grad φ)=0.' },
    ],
  },
  {
    code: '100104',
    subject: 'Engineering Physics',
    accent: '#FF4D9D',
    items: [
      { label: 'Thin-Film & Newton’s Rings', expr: String.raw`D_n^2 = 4 n \lambda R, \quad \lambda = \frac{D_{n+p}^2 - D_n^2}{4 p R}`, note: 'Reflected center is DARK (π phase shift).' },
      { label: 'Grating & Rayleigh RP', expr: String.raw`(e+d)\sin\theta = n\lambda, \quad \text{RP} = nN, \quad \theta_{\min} = \frac{1.22\lambda}{D}`, note: 'Brewster’s law: μ = tan i_p (i_p + r = 90°). Malus: I = I₀ cos²θ.' },
      { label: 'Optical Fiber', expr: String.raw`\text{NA} = \sqrt{n_1^2 - n_2^2} = \sin\theta_a, \quad V = \frac{2\pi a}{\lambda}\text{NA}`, note: 'Single-mode if V < 2.405. Δ = (n₁−n₂)/n₁.' },
      { label: 'Maxwell (Vacuum)', expr: String.raw`\nabla\cdot\mathbf{E}=0,\; \nabla\cdot\mathbf{B}=0,\; \nabla\times\mathbf{E}=-\partial_t\mathbf{B},\; \nabla\times\mathbf{B}=\mu_0\varepsilon_0\partial_t\mathbf{E}`, note: 'c = 1/√(μ₀ε₀). Poynting vector: S = E × H.' },
      { label: 'de Broglie & Compton', expr: String.raw`\lambda = \frac{h}{p} = \frac{12.27}{\sqrt{V}}\;\text{\AA}, \quad \Delta\lambda = \frac{h}{m_0 c}(1-\cos\phi)`, note: 'h/(m₀c) = 0.02426 Å. Uncertainty: Δx·Δp ≥ ħ/2.' },
      { label: '1D Particle in a Box', expr: String.raw`E_n = \frac{n^2 h^2}{8 m L^2}, \quad \psi_n(x) = \sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)`, note: 'n = 1, 2, 3… (n=0 forbidden!).' },
      { label: 'Semiconductors & Hall', expr: String.raw`n p = n_i^2, \quad R_H = \frac{V_H t}{I B} = \frac{1}{q n}`, note: 'R_H < 0 → n-type; R_H > 0 → p-type. Si E_g=1.1 eV, Ge=0.7 eV.' },
      { label: 'Nano Dimensionality', note: '0D = Quantum dots (3 confined), 1D = Nanowires/CNTs (2), 2D = Graphene (1). Blue-shift as size shrinks!' },
    ],
  },
  {
    code: '100111',
    subject: 'BEEE',
    accent: '#FF6B2B',
    items: [
      { label: 'Dividers & Δ↔Y', expr: String.raw`V_1 = V\frac{R_1}{R_1+R_2}, \quad I_1 = I\frac{R_2}{R_1+R_2}, \quad R_Y = \frac{R_\Delta}{3}`, note: 'R_1 = R_a R_b / (R_a+R_b+R_c).' },
      { label: 'AC RMS & Factors', expr: String.raw`V_{\text{rms}} = \frac{V_m}{\sqrt{2}}, \quad \text{FF} = 1.11, \quad \text{CF} = 1.414`, note: 'X_L = ωL (leads V), X_C = 1/(ωC) (leads I).' },
      { label: 'Power Triangle', expr: String.raw`P = VI\cos\phi,\; Q = VI\sin\phi,\; S = VI = \sqrt{P^2+Q^2}`, note: 'Series RLC resonance: f_r = 1/(2π√(LC)).' },
      { label: '3-Phase Star & Delta', expr: String.raw`\text{Star: } V_L=\sqrt{3}V_{ph},\; I_L=I_{ph} \quad|\quad \text{Delta: } V_L=V_{ph},\; I_L=\sqrt{3}I_{ph}`, note: 'Both: P = √3 V_L I_L cos φ!' },
      { label: 'Transformer & IM', expr: String.raw`E = 4.44 f N \Phi_m, \quad \frac{V_2}{V_1}=\frac{N_2}{N_1}=\frac{I_1}{I_2}, \quad N_s = \frac{120 f}{P}`, note: 'Slip s = (N_s − N_r)/N_s. Max η when P_i = P_cu.' },
      { label: 'Rectifiers & BJT', expr: String.raw`\eta_{\text{HWR}}=40.6\%,\; \eta_{\text{FWR}}=81.2\%, \quad I_E = I_B + I_C, \quad \beta = \frac{\alpha}{1-\alpha}`, note: 'Si V_γ=0.7 V, Ge=0.3 V. Zener = reverse-bias regulator.' },
      { label: 'De Morgan & Universal Gates', expr: String.raw`\overline{A+B} = \bar{A}\cdot\bar{B}, \qquad \overline{A\cdot B} = \bar{A}+\bar{B}`, note: 'XOR = 4 NANDs or 5 NORs. IC 7400 (NAND), 7402 (NOR).' },
      { label: 'Safety & Earthing', note: 'MCB/Fuse/Switch ALWAYS on LIVE (red/brown)! Earth = green (< 5 Ω). RCCB trips at 30 mA!' },
    ],
  },
  {
    code: '100108',
    subject: 'CFET',
    accent: '#B8F229',
    items: [
      { label: '5 Computer Generations', note: '1: Vacuum tubes · 2: Transistors · 3: ICs · 4: Microprocessors (VLSI) · 5: AI/ULSI.' },
      { label: '2’s Complement', expr: String.raw`-N = \text{(1's complement of } N\text{)} + 1`, note: 'A − B = A + (−B). Drop final carry-out; keep fixed bit width!' },
      { label: 'Binary Prefixes', note: '1 B = 8 b · KB = 1024 B · MB = 1024² · GB = 1024³ · TB = 1024⁴. (1 nibble = 4 bits.)' },
      { label: 'Memory Hierarchy', note: 'Registers < L1/L2/L3 Cache < RAM (SRAM/DRAM) < SSD/HDD < Optical/Tape (fast/small/pricey → slow/huge/cheap).' },
      { label: 'OSI 7 Layers (1→7)', note: 'PDNTSPA: Physical · Data Link · Network · Transport · Session · Presentation · Application.' },
      { label: 'Key Ports & Models', note: 'HTTP 80 · HTTPS 443 · DNS 53 · SMTP 25 · SSH 22 · FTP 21. Cloud: IaaS / PaaS / SaaS.' },
      { label: 'Cybersecurity CIA Triad', note: 'Confidentiality (encryption) · Integrity (hashes) · Availability (backups/uptime).' },
      { label: 'Blockchain & Emerging Tech', note: 'Blocks linked by cryptographic hashes → decentralized, immutable. AR overlays; VR immerses; IoT senses→acts; Web3 = decentralized.' },
    ],
  },
  {
    code: '100109',
    subject: 'Universal Human Values',
    accent: '#2CE6B8',
    items: [
      { label: '2 Pillars of Self-Exploration', note: '(1) Natural Acceptance (innate, invariant, universal) + (2) Experiential Validation (live it & verify!).' },
      { label: 'Correct Priority Order', note: '1. Right Understanding (in Self) → 2. Relationship (with humans) → 3. Physical Facility (with nature). SVDD vs SSDD vs SSSS!' },
      { label: 'Self (I) vs Body', note: 'Self = consciousness, continuous qualitative needs (trust/respect), knowing/assuming. Body = material, temporary quantitative needs (food/clothes).' },
      { label: 'Sanyam & Swasthya', note: 'Sanyam = feeling of responsibility in I for nurturing/protecting Body → leads to Swasthya (health).' },
      { label: '9 Family Feelings', note: 'Foundation = Trust (Vishwas)! Complete = Love (Prema)! Plus Respect, Affection, Care, Guidance, Reverence, Glory, Gratitude.' },
      { label: 'Trust Formula', note: 'Intention (what one naturally wants) vs Competence (current ability). Doubt intention → opposition; doubt competence → help!' },
      { label: '4 Orders of Nature', note: 'Material (soil/metals) · Pranic (plants) · Animal (body + I with will to live) · Human (body + I with will to live with continuous happiness).' },
      { label: 'Co-existence (Sah-astitva)', note: 'Units submerged in Space (Shunya) — self-organized, mutually fulfilling, energized in equilibrium.' },
    ],
  },
]
