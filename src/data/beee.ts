import type { TheoryCourse } from './types'

export const BEEE_COURSE: TheoryCourse = {
  kind: 'theory',
  code: '100111',
  shortName: 'BEEE',
  title: 'Basics of Electrical & Electronics Engineering',
  ltpc: '3-0-0-3',
  credits: 3,
  totalHours: 42,
  accent: '#FF6B2B',
  accentSoft: '#FFE6D9',
  doodle: 'beee',
  tagline: 'Kirchhoff, phasors, transformers, diodes & why you must never lick a live wire.',
  intro:
    'The gloriously practical subject that explains everything from your phone charger (rectifier + 7805 regulator!) to your hostel MCB tripping the second two irons turn on. Keep KVL signs consistent, double-check RMS vs peak, and you’re golden.',
  cos: [
    { id: 'CO1', statement: 'Apply fundamental electrical laws to analyse DC circuits.' },
    { id: 'CO2', statement: 'Analyse the performance of AC circuits.' },
    { id: 'CO3', statement: 'Interpret the applications of basic electrical machines.' },
    { id: 'CO4', statement: 'Analyse the characteristics of semiconductor devices such as diodes and transistors for its use in rectifiers, voltage regulators and amplifiers.' },
    { id: 'CO5', statement: 'Explain and apply the fundamentals of digital and analog electronics, electrical measurement, sensors and transducers, power systems, and electrical safety practices including protective devices and earthing.' },
  ],
  references: [
    { title: 'Basic Electrical Engineering', authors: 'D. P. Kothari, I. J. Nagrath', publisher: 'McGraw-Hill Education, 2019. ISBN: 978-9353165727' },
    { title: 'Electronic Device & Circuit Theory', authors: 'Robert L. Boylestad & Louis Nashelsky', publisher: 'Pearson, 2013. ISBN: 978-1292025636' },
    { title: 'Digital Logic and Computer Design', authors: 'M. Morris Mano', publisher: 'Pearson India, 2017. ISBN: 978-9332586048' },
    { title: 'Electrical Machinery', authors: 'P. S. Bimbhra', publisher: 'Khanna Publishers, 2024. ISBN: 978-9389139105' },
    { title: 'A Course in Electrical and Electronic Measurements and Instrumentation', authors: 'A. K. Sawhney', publisher: 'Dhanpat Rai & Co., 19th Ed. ISBN: 978-8177001006' },
    { title: 'Electrical Safety of Low Voltage Systems', authors: 'Massimo Mitolo', publisher: 'McGraw-Hill, 1st Ed., 2009. ISBN: 978-0071508186' },
    { title: 'Fundamentals of Electric Circuits', authors: 'Charles K. Alexander & Matthew N. O. Sadiku', publisher: 'McGraw-Hill, 7th Ed. ISBN: 978-9355320162' },
  ],
  units: [
    /* ==================== UNIT 1 ==================== */
    {
      number: 1,
      code: 'Unit 1.0',
      title: 'Basic Electrical Circuits',
      hours: 8,
      mappedCO: 'CO1',
      vibe: 'Ohm, Kirchhoff, Mesh, Nodal & untangling stubborn Star–Delta triangles.',
      concepts: [
        {
          code: '1.1',
          title: 'Active & Passive Elements ($R, L, C$)',
          tag: 'MUST KNOW',
          summary:
            'Every circuit splits into **active elements** (can *supply* net power indefinitely: batteries, generators, transistors, op-amps) and **passive elements** (only *absorb, dissipate, or temporarily store* energy: **$R, L, C$**).',
          points: [
            '**Resistor ($R$, $\\Omega$):** Dissipates energy as heat ($P = I^2 R = V^2/R$). $v = iR$.',
            '**Inductor ($L$, Henry):** Stores energy in a **magnetic field** ($E = \\frac{1}{2}LI^2$). $v = L\\frac{di}{dt}$. Opposes sudden change in **current** (acts as **short circuit** to steady DC!).',
            '**Capacitor ($C$, Farad):** Stores energy in an **electric field** ($E = \\frac{1}{2}CV^2$). $i = C\\frac{dv}{dt}$. Opposes sudden change in **voltage** (acts as **open circuit** to steady DC!).',
            '**Note on syllabus wording:** Standard RLC components are **passive**; only energy sources/amplifiers are active (a charged $L$ or $C$ releases stored energy temporarily, *not* indefinitely).',
          ],
          analogy: 'Resistor = friction brake (burns heat); Inductor = heavy flywheel (hates sudden speed/current changes); Capacitor = water tank (hates sudden level/voltage changes).',
        },
        {
          code: '1.2',
          title: 'Unilateral/Bilateral & Linear/Nonlinear Elements',
          tag: 'CONCEPT',
          summary:
            'Two quick $V$-$I$ curve tests classify any component instantly:',
          points: [
            '**Bilateral:** Same $V$-$I$ relation regardless of current direction (symmetric in 1st & 3rd quadrants): **$R, L, C$**.',
            '**Unilateral:** Behavior changes if current reverses (one-way street!): **p-n diode, Zener, BJT, SCR**.',
            '**Linear:** Obeys **superposition & homogeneity** ($V$-$I$ graph is a straight line through the origin): **$R, L, C$** (ideal, constant values).',
            '**Nonlinear:** $V$-$I$ graph is NOT a straight line through origin (e.g. exponential **diode**, BJT, filament lamp, thermistor).',
          ],
          analogy: 'A resistor is a two-way street (bilateral); a diode is a turnstile that only spins one way (unilateral & nonlinear)!',
        },
        {
          code: '1.3',
          title: 'Ohm’s Law & Kirchhoff’s Laws (KCL, KVL)',
          tag: 'MUST KNOW',
          summary:
            'The three laws that solve 99% of DC problems—valid for all lumped networks.',
          points: [
            '**Ohm’s Law:** At constant temperature & physical conditions, **$V = IR$** (does *not* hold for diodes/nonlinear devices!).',
            '**KCL (Current Law — Conservation of Charge):** Algebraic sum of currents meeting at any node is zero: **$\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$**.',
            '**KVL (Voltage Law — Conservation of Energy):** Algebraic sum of voltages around any closed loop is zero: **$\\sum V = 0$** (rise = drop).',
          ],
          analogy: 'KCL = traffic roundabout (cars entering must equal cars leaving—no cars vanish!). KVL = hiking a mountain loop (climbing up + going down brings you back to elevation zero!).',
        },
        {
          code: '1.4',
          title: 'Series/Parallel, Practical Sources & Source Transformation',
          tag: 'EXAM FAV',
          summary:
            'Simplify networks fast by combining resistors and flipping between practical voltage & current sources!',
          points: [
            '**Series:** Same current; $R_{\\text{eq}} = R_1 + R_2 + \\dots$ (voltages add). **Parallel:** Same voltage; $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$ (for two: $R_1 R_2 / (R_1 + R_2)$).',
            '**Ideal vs Practical Sources:** Ideal voltage source has $R_s = 0$ (series); ideal current source has $R_p = \\infty$ (parallel).',
            '**Source Transformation:** A voltage source $V_s$ **in series** with $R$ converts into a current source **$I_s = V_s / R$ in parallel** with the **exact same $R$** (and vice versa: $V_s = I_s R$)! Arrow points toward the $+$ terminal.',
          ],
          analogy: 'Source transformation is swapping one ₹100 note for five ₹20 notes—identical value to the rest of the circuit, sometimes way easier to combine in parallel!',
        },
        {
          code: '1.5',
          title: 'Mesh Analysis & Nodal Analysis',
          tag: 'MUST KNOW',
          summary:
            '**Mesh analysis** applies **KVL** around each independent window (mesh) to find mesh currents $I_1, I_2, \\dots$. **Nodal analysis** applies **KCL** at each non-reference node to find node voltages $V_1, V_2, \\dots$ (with one node grounded at $0\\text{ V}$).',
          points: [
            '**Number of equations:** Mesh = $b - n + 1$ (only planar circuits). Nodal = $n - 1$ (works on *all* circuits!). Pick whichever gives fewer equations!',
            '**Mesh inspection shortcut:** `(sum of all R in mesh 1) I₁ − (shared R₁₂) I₂ = net voltage rise in mesh 1` (assuming both mesh currents are drawn clockwise!).',
            '**Nodal trick:** Assume all branch currents *leave* the node: $\\frac{V_1 - V_s}{R_1} + \\frac{V_1}{R_2} + \\frac{V_1 - V_2}{R_3} = 0$.',
          ],
          trap: 'Always draw all mesh currents **clockwise** so the shared-resistor term is reliably **negative** ($-R_{12} I_2$)!',
          analogy: 'Mesh solves by chasing loops; Nodal solves by chasing junctions. If a circuit has 4 meshes and only 2 nodes, pick Nodal and finish 3× faster!',
        },
        {
          code: '1.6',
          title: 'Voltage/Current Divider Rules & Star–Delta Transformation',
          tag: 'MUST KNOW',
          summary:
            'Two quick shortcuts + the bridge-buster **Star (Y) ↔ Delta ($\\Delta$)** formulas.',
          points: [
            '**Voltage Divider (Series):** $V_1 = V \\cdot \\dfrac{R_1}{R_1 + R_2}$ (*same* resistor on top!).',
            '**Current Divider (2 Parallel):** $I_1 = I \\cdot \\dfrac{R_2}{R_1 + R_2}$ (*OPPOSITE* resistor on top—more current picks the smaller resistor!).',
            '**Balanced shortcut ($R_Y = R$):** $R_\\Delta = 3 R_Y$, and $R_Y = R_\\Delta / 3$!',
          ],
          formulas: [
            { label: 'Delta → Star (Product / Sum)', expr: String.raw`R_1 = \frac{R_{12} R_{31}}{R_{12} + R_{23} + R_{31}}, \qquad R_2 = \frac{R_{12} R_{23}}{\sum R_\Delta}, \qquad R_3 = \frac{R_{23} R_{31}}{\sum R_\Delta}` },
            { label: 'Star → Delta (Sum of Pairs / Opposite)', expr: String.raw`R_{12} = R_1 + R_2 + \frac{R_1 R_2}{R_3} = \frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_3}` },
          ],
          diagram: 'star-delta',
          analogy: 'Current divider = lazy commuters: if lane 1 has huge resistance (jam) and lane 2 is tiny (empty), most traffic pours into lane 2—so put the *opposite* $R$ on top!',
          trap: 'Putting $R_1$ on top in Current Divider instead of $R_2$! Sanity check: the smaller resistor MUST get the larger current.',
        },
      ],
      tsos: [
        {
          id: 'TSO 1a',
          statement: 'Explain classifications of electrical elements and their characteristics.',
          kind: 'COMPARISON',
          conceptHook: 'Classify along all 3 axes (Active/Passive, Linear/Nonlinear, Bilateral/Unilateral) and state the exact $v$-$i$ & energy equations of $R, L, C$.',
          steps: [
            { label: 'Core $R, L, C$ Characteristics (Passive, Linear, Bilateral)', detail: '- **Resistor $R$ ($\\Omega$):** $v = iR$; dissipates power $P = i^2 R$ as heat; no energy storage.\n- **Inductor $L$ (H):** $v = L\\frac{di}{dt}$; stores magnetic energy $E = \\frac{1}{2}Li^2$; steady-DC short circuit.\n- **Capacitor $C$ (F):** $i = C\\frac{dv}{dt}$; stores electric energy $E = \\frac{1}{2}Cv^2$; steady-DC open circuit.' },
          ],
          table: {
            caption: 'Classification of Electrical Circuit Elements',
            headers: ['Category', 'Type A', 'Type B'],
            rows: [
              ['**Energy**', '**Active** (deliver net power: battery, generator, transistor, op-amp)', '**Passive** (absorb/store only: $R, L, C$)'],
              ['**Linearity**', '**Linear** (obey superposition; straight $V$-$I$ line through origin: $R, L, C$)', '**Nonlinear** (curved $V$-$I$: diode, BJT, thermistor, lamp)'],
              ['**Direction**', '**Bilateral** (identical in both directions: $R, L, C$)', '**Unilateral** (conducts differently on reversal: diode, SCR, BJT)'],
            ],
          },
          finalAnswer: 'Electrical elements are classified as Active vs Passive, Linear vs Nonlinear, and Bilateral vs Unilateral (plus Lumped vs Distributed).',
          tldr: '$R, L, C$ = **Passive + Linear + Bilateral**; Diode = **Passive + Nonlinear + Unilateral**; Battery/BJT = **Active**!',
        },
        {
          id: 'TSO 1b',
          statement: 'Apply Ohm’s law and Kirchhoff’s laws in circuit analysis.',
          kind: 'NUMERICAL',
          problemPrompt: 'A $24\\text{ V}$ battery feeds a series resistor $R_1 = 4\\,\\Omega$ connected to a parallel pair $R_2 = 6\\,\\Omega$ and $R_3 = 3\\,\\Omega$. Find total current $I$, voltage across each resistor, and verify KCL & KVL.',
          conceptHook: 'Collapse the parallel branch first, grab $I$ by Ohm’s law, then verify KCL at the junction and KVL around the outer loop.',
          steps: [
            { label: '1. Equivalent Resistance & Total Current (Ohm’s Law)', detail: '$R_{23} = \\dfrac{R_2 R_3}{R_2 + R_3} = \\dfrac{6 \\times 3}{6 + 3} = 2\\,\\Omega$.\n$R_{\\text{eq}} = R_1 + R_{23} = 4 + 2 = 6\\,\\Omega$.\n$$I = \\frac{V}{R_{\\text{eq}}} = \\frac{24}{6} = \\mathbf{4\\text{ A}}$$' },
            { label: '2. Branch Voltages & Currents', detail: '- $V_1 = I R_1 = 4 \\times 4 = \\mathbf{16\\text{ V}}$.\n- $V_{23} = I R_{23} = 4 \\times 2 = \\mathbf{8\\text{ V}}$ (same across $R_2$ and $R_3$!).\n- $I_2 = V_{23}/R_2 = 8/6 = \\mathbf{1.33\\text{ A}}$; $\\;I_3 = V_{23}/R_3 = 8/3 = \\mathbf{2.67\\text{ A}}$.' },
            { label: '3. Verify KCL & KVL', detail: '- **KCL at node A:** $I_2 + I_3 = \\frac{4}{3} + \\frac{8}{3} = \\frac{12}{3} = 4\\text{ A} = I$. ✓\n- **KVL around outer loop:** $+24 - V_1 - V_{23} = 24 - 16 - 8 = 0$. ✓' },
          ],
          finalAnswer: '$I = 4\\text{ A}$, $I_2 = 1.33\\text{ A}$, $I_3 = 2.67\\text{ A}$, $V_1 = 16\\text{ V}$, $V_2 = V_3 = 8\\text{ V}$.',
          tldr: 'Always finish by checking **power supplied = power absorbed**: $24(4) = 96\\text{ W} = 4^2(4) + 8^2/6 + 8^2/3$!',
        },
        {
          id: 'TSO 1c',
          statement: 'Analyse circuits using mesh and nodal methods.',
          kind: 'NUMERICAL',
          problemPrompt: 'A two-mesh DC circuit has $V_1 = 16\\text{ V}$ in series with $R_1 = 2\\,\\Omega$ (left), shared central resistor $R_3 = 4\\,\\Omega$ to ground, and $R_2 = 4\\,\\Omega$ in series with $V_2 = 8\\text{ V}$ (right, $+$ at top). Find the downward current $I_3$ in $R_3$ using **both Mesh and Nodal analysis**!',
          conceptHook: 'Let’s verify both methods produce the exact same clean answer $I_3 = 2.5\\text{ A}$!',
          steps: [
            { label: 'Method 1: Mesh Analysis (KVL)', detail: 'Let clockwise currents be $I_1$ (left) and $I_2$ (right):\n- **Mesh 1:** $16 - 2I_1 - 4(I_1 - I_2) = 0 \\implies 6I_1 - 4I_2 = 16 \\implies 3I_1 - 2I_2 = 8$.\n- **Mesh 2:** $-4(I_2 - I_1) - 4I_2 - 8 = 0 \\implies -4I_1 + 8I_2 = -8 \\implies -I_1 + 2I_2 = -2$.\nAdd both: $2I_1 = 6 \\implies \\mathbf{I_1 = 3\\text{ A}}$, hence $2I_2 = 3 - 2 = 1 \\implies \\mathbf{I_2 = 0.5\\text{ A}}$.\nDownward current in $R_3$: $I_3 = I_1 - I_2 = 3 - 0.5 = \\mathbf{2.5\\text{ A}}$!' },
            { label: 'Method 2: Nodal Analysis (KCL)', detail: 'Let top central node be $V_A$ (bottom = $0\\text{ V}$). Apply KCL (currents leaving):\n$$\\frac{V_A - 16}{2} + \\frac{V_A}{4} + \\frac{V_A - 8}{4} = 0$$\nMultiply by 4: $2(V_A - 16) + V_A + (V_A - 8) = 0 \\implies 4V_A = 40 \\implies \\mathbf{V_A = 10\\text{ V}}$!\nThus $I_3 = \\dfrac{V_A}{4} = \\dfrac{10}{4} = \\mathbf{2.5\\text{ A}}$! *(Way faster—only 1 equation!)*' },
          ],
          finalAnswer: '$I_1 = 3\\text{ A}$, $I_2 = 0.5\\text{ A}$, $V_A = 10\\text{ V}$, and shared-branch current **$I_3 = 2.5\\text{ A}$** (downward).',
          tldr: 'Spot a single top node? Nodal crushes it in 1 equation! Always label $+$ and $-$ polarities first.',
        },
        {
          id: 'TSO 1d',
          statement: 'Apply divider rules and star-delta transformation in circuits.',
          kind: 'NUMERICAL',
          problemPrompt: '**(a)** Using VDR, find $V_2$ across $R_2 = 8\\,\\Omega$ in series with $R_1 = 4\\,\\Omega$ on a $24\\text{ V}$ supply. **(b)** Using CDR, split $I = 12\\text{ A}$ across parallel $R_1 = 4\\,\\Omega$ and $R_2 = 8\\,\\Omega$. **(c)** Convert a Delta network of $R_{12} = 3\\,\\Omega,\\; R_{23} = 6\\,\\Omega,\\; R_{31} = 9\\,\\Omega$ into its equivalent Star (Y) network.',
          conceptHook: 'Three quick, super-clean exam staples in one shot!',
          steps: [
            { label: '(a) Voltage Divider Rule', detail: '$$V_2 = V \\cdot \\frac{R_2}{R_1 + R_2} = 24 \\times \\frac{8}{4 + 8} = \\mathbf{16\\text{ V}} \\quad (V_1 = 8\\text{ V})$$' },
            { label: '(b) Current Divider Rule', detail: 'Put the **opposite** resistor on top:\n$$I_1 = 12 \\times \\frac{8}{4 + 8} = \\mathbf{8\\text{ A}}, \\qquad I_2 = 12 \\times \\frac{4}{4 + 8} = \\mathbf{4\\text{ A}}$$\n*(Check: $8 + 4 = 12\\text{ A}$, and smaller $4\\,\\Omega$ takes double the current! ✓)*' },
            { label: '(c) Delta → Star Transformation', detail: 'Sum of Delta arms $= 3 + 6 + 9 = 18\\,\\Omega$. For each star arm, take **product of adjacent $\\Delta$ arms / sum**:\n- $R_1 = \\dfrac{R_{12} R_{31}}{18} = \\dfrac{3 \\times 9}{18} = \\mathbf{1.5\\,\\Omega}$\n- $R_2 = \\dfrac{R_{12} R_{23}}{18} = \\dfrac{3 \\times 6}{18} = \\mathbf{1.0\\,\\Omega}$\n- $R_3 = \\dfrac{R_{23} R_{31}}{18} = \\dfrac{6 \\times 9}{18} = \\mathbf{3.0\\,\\Omega}$' },
          ],
          finalAnswer: '**(a)** $V_2 = 16\\text{ V}$; **(b)** $I_1 = 8\\text{ A},\\; I_2 = 4\\text{ A}$; **(c)** Star: $R_1 = 1.5\\,\\Omega,\\; R_2 = 1\\,\\Omega,\\; R_3 = 3\\,\\Omega$.',
          tldr: '$\\Delta \\to Y$: **adjacent product / total sum**. $Y \\to \\Delta$: **sum of pairwise products / opposite arm**.',
        },
      ],
      flashcards: [
        { front: 'How do an ideal **inductor** and **capacitor** behave in steady-state DC?', back: 'Inductor = **short circuit** ($f=0 \\implies X_L=0$). Capacitor = **open circuit** ($X_C = \\infty$).' },
        { front: 'If three equal $9\\,\\Omega$ resistors form a Delta ($\\Delta$), what is each resistor in the equivalent Star ($Y$)?', back: '$R_Y = R_\\Delta / 3 = \\mathbf{3\\,\\Omega}$!' },
        { front: 'Which conservation laws underlie KCL and KVL?', back: 'KCL = conservation of **charge**; KVL = conservation of **energy**.' },
      ],
      quiz: [
        {
          q: 'A current of $10\\text{ A}$ splits between parallel resistors $2\\,\\Omega$ and $8\\,\\Omega$. Current in the $2\\,\\Omega$ resistor is:',
          options: ['$2\\text{ A}$', '$5\\text{ A}$', '$8\\text{ A}$', '$10\\text{ A}$'],
          correct: 2,
          explain: 'CDR: $I_{2\\Omega} = 10 \\times \\frac{8}{2+8} = 8\\text{ A}$.',
          roast: 'Opposite resistor goes on top! More current loves the $2\\,\\Omega$ shortcut.',
        },
        {
          q: 'Converting a $12\\text{ V}$ source in series with $4\\,\\Omega$ gives a current source of:',
          options: ['$3\\text{ A}$ in parallel with $4\\,\\Omega$', '$3\\text{ A}$ in series with $4\\,\\Omega$', '$48\\text{ A}$ in parallel with $4\\,\\Omega$', '$4\\text{ A}$ in parallel with $12\\,\\Omega$'],
          correct: 0,
          explain: '$I_s = V_s / R = 12/4 = 3\\text{ A}$, connected in **parallel** with the same $4\\,\\Omega$.',
          roast: 'Series becomes parallel, $R$ stays identical, $I = V/R = 3\\text{ A}$!',
        },
      ],
    },

    /* ==================== UNIT 2 ==================== */
    {
      number: 2,
      code: 'Unit 2.0',
      title: 'A.C. Circuits',
      hours: 8,
      mappedCO: 'CO2',
      vibe: 'Ride the 50 Hz sine wave, spin phasors & respect the power triangle.',
      playground: 'ac-phasor',
      concepts: [
        {
          code: '2.1',
          title: 'Signals & Waveforms',
          tag: 'CONCEPT',
          summary:
            'An **alternating quantity** periodically reverses direction and magnitude. Common waveforms: **Sinusoidal** (standard AC power—smooth, harmonics-free, preserves shape under differentiation/integration!), **Square** (digital clocks), **Triangular**, and **Sawtooth** (CRO sweep).',
          points: [
            '**Cycle:** One complete $+$ and $-$ alternation. **Time period $T$ (s):** time for 1 cycle. **Frequency $f = 1/T$ (Hz):** cycles/sec (India mains = **$50\\text{ Hz}$** → $T = 20\\text{ ms}$, $\\omega = 2\\pi f = 100\\pi\\approx 314.16\\text{ rad/s}$).',
            '**Amplitude ($V_m$ or $I_m$):** Peak value from zero. **Peak-to-peak ($V_{pp}$):** $2V_m$.',
          ],
          analogy: 'DC is a steady garden hose; AC is a push-pull saw doing work on both the forward and backward strokes 50 times every second.',
        },
        {
          code: '2.2',
          title: 'Instantaneous, Peak, Average & RMS Values',
          tag: 'MUST KNOW',
          summary:
            'For a sinusoid $v(t) = V_m \\sin(\\omega t)$, the **full-cycle average is zero**! So we define average over a **half cycle**, and **RMS (Root Mean Square)** as the equivalent DC value producing the **exact same heat** in a resistor.',
          points: [
            '**Peak:** $V_m$. **Average (half-cycle):** **$V_{\\text{avg}} = \\dfrac{2V_m}{\\pi} \\approx 0.637\\,V_m$**.',
            '**RMS (Effective):** **$V_{\\text{rms}} = \\dfrac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m$**. *(Your Indian wall socket says "$230\\text{ V}$"—that’s **RMS**! Its peak is $230\\sqrt{2} \\approx 325\\text{ V}$!)*',
            '**Note:** Multimeters and AC voltmeters ALWAYS display **RMS** values.',
          ],
          formulas: [
            { label: 'Sinusoidal Avg & RMS', expr: String.raw`V_{\text{avg}} = \frac{2V_m}{\pi} = 0.637 V_m, \qquad V_{\text{rms}} = \frac{V_m}{\sqrt{2}} = 0.707 V_m` },
          ],
          analogy: 'RMS is the "batting average for heat"—how big a steady DC battery you’d need to boil your hostel kettle just as fast as AC.',
        },
        {
          code: '2.3',
          title: 'Form Factor & Peak (Crest) Factor',
          tag: 'EXAM FAV',
          summary:
            'Two dimensionless shape metrics for any pure sinusoidal wave:',
          points: [
            '**Form Factor ($K_f$):** $\\dfrac{\\text{RMS}}{\\text{Average}} = \\dfrac{0.707 V_m}{0.637 V_m} = \\dfrac{\\pi}{2\\sqrt{2}} = \\mathbf{1.11}$ *(gives the famous $4 \\times 1.11 = 4.44$ in transformer EMF!)*.',
            '**Peak / Crest Factor ($K_p$):** $\\dfrac{\\text{Peak}}{\\text{RMS}} = \\dfrac{V_m}{V_m/\\sqrt{2}} = \\sqrt{2} = \\mathbf{1.414}$ *(tells engineers what peak insulation stress to design for!)*.',
          ],
          analogy: 'Form factor = **1.11** (remember three 1s!); Peak factor = **1.414** ($\\sqrt{2}$). Easy guaranteed 2-mark MCQ!',
        },
        {
          code: '2.4',
          title: 'Phase, Lagging/Leading & Phasors (Rectangular & Polar)',
          tag: 'MUST KNOW',
          summary:
            'A **phasor** freezes a spinning sinusoid into a complex number (usually using **RMS** magnitude and phase angle $\\phi$) so trigonometry turns into simple complex algebra! *(Electrical engineers write **$j = \\sqrt{-1}$** so it doesn’t clash with current $i$!)*',
          points: [
            '**Pure $R$:** $V$ and $I$ **in phase** ($\\phi = 0^\\circ$). **Pure $L$:** $I$ **lags** $V$ by $90^\\circ$. **Pure $C$:** $I$ **leads** $V$ by $90^\\circ$. *(Mnemonic: **CIVIL** — in **C**, **I** leads **V**; in **L**, **V** leads **I**!)*',
            '**Rectangular:** $Z = R + jX$ *(best for **adding/subtracting**!)*.',
            '**Polar:** $Z = |Z|\\angle\\phi$, where $|Z| = \\sqrt{R^2 + X^2}$, $\\phi = \\tan^{-1}(X/R)$, and $R = |Z|\\cos\\phi,\\; X = |Z|\\sin\\phi$ *(best for **multiplying/dividing**!)*.',
          ],
          analogy: 'Use **Rectangular** to add/subtract, **Polar** to multiply/divide (multiply magnitudes, add angles!).',
        },
        {
          code: '2.5',
          title: 'Impedance, Admittance, Power Factor & Power Triangle',
          tag: 'MUST KNOW',
          summary:
            'In AC, opposition to current is **Impedance** $Z = R + j(X_L - X_C)$, where **$X_L = \\omega L = 2\\pi f L$** and **$X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}$**.',
          points: [
            '**Admittance ($Y$, Siemens $\\text{S}$ or $\\mho$):** Reciprocal of impedance: $Y = 1/Z = G + jB$ ($G$ = conductance, $B$ = susceptance).',
            '**Power Factor (PF):** $\\cos\\phi = \\dfrac{R}{|Z|} = \\dfrac{P}{S}$ (0 to 1; *lagging* for inductive loads like motors, *leading* for capacitive, *unity = 1* at resonance $X_L = X_C$).',
            '**Power Triangle:** Active/True **$P = VI\\cos\\phi$ (W)**, Reactive **$Q = VI\\sin\\phi$ (VAR)**, Apparent **$S = VI = \\sqrt{P^2 + Q^2}$ (VA)**.',
            '**Series Resonance:** $X_L = X_C \\implies f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$, $Z_{\\min} = R$, $I_{\\max}$, PF $= 1$.',
          ],
          diagram: 'power-triangle',
          analogy: 'Classic frothy-coffee glass analogy: the whole glass is **Apparent Power $S$ (VA)**, the actual coffee you drink is **Active Power $P$ (W)**, and the foam you still had to pay for is **Reactive Power $Q$ (VAR)**!',
        },
        {
          code: '2.6',
          title: 'Three-Phase Systems (Balanced & Unbalanced)',
          tag: 'EXAM FAV',
          summary:
            'Three sinusoidal voltages of equal magnitude & frequency shifted by **$120^\\circ$** apart (**R, Y, B** — standard positive phase sequence `R → Y → B`).',
          points: [
            '**Necessity & Advantages over 1-phase:** **Constant** (non-pulsating) total instantaneous power; **less conductor copper** for the same power; generates a **self-starting rotating magnetic field** for 3-phase motors; delivers two voltages (415 V line-to-line & 230 V line-to-neutral in 3-phase 4-wire Star!).',
            '**Balanced Star (Y):** $I_L = I_{ph}$, **$V_L = \\sqrt{3}\\,V_{ph}$** (neutral current $I_N = 0$).',
            '**Balanced Delta ($\\Delta$):** $V_L = V_{ph}$, **$I_L = \\sqrt{3}\\,I_{ph}$**.',
            '**Total Balanced 3-phase Power (BOTH Y & $\\Delta$!):** **$P = \\sqrt{3}\\,V_L I_L \\cos\\phi$**.',
            '**Balanced vs Unbalanced:** Balanced = equal magnitudes, exact $120^\\circ$ spacing, identical impedances $Z_R = Z_Y = Z_B$ ($I_N = 0$). Unbalanced = unequal loads/voltages → non-zero neutral current $I_N$ flows!',
          ],
          analogy: '3-phase power is pedaling a bike with 3 friends spaced $120^\\circ$ apart instead of 1—silky-smooth continuous torque with zero dead spots!',
        },
      ],
      tsos: [
        {
          id: 'TSO 2.a',
          statement: 'Explain common signals, waveforms, and AC quantities.',
          kind: 'NUMERICAL',
          problemPrompt: 'An AC voltage is given by $v(t) = 325\\sin(314.16t)\\text{ V}$. Find its **peak, peak-to-peak, RMS, average, frequency, time period, form factor, and peak factor**.',
          conceptHook: 'Match against the template $v(t) = V_m \\sin(2\\pi f t)$ and read off every single AC parameter!',
          steps: [
            { label: '1. Match Template', detail: 'Compare with $v(t) = V_m\\sin(\\omega t)$: $V_m = 325\\text{ V}$, $\\omega = 314.16\\text{ rad/s}$.' },
            { label: '2. Compute All 8 Quantities', detail: '- **Peak:** $V_m = \\mathbf{325\\text{ V}}$; **Peak-to-peak:** $V_{pp} = 2V_m = \\mathbf{650\\text{ V}}$.\n- **RMS:** $V_{\\text{rms}} = \\frac{325}{\\sqrt{2}} \\approx \\mathbf{229.8 \\approx 230\\text{ V}}$ *(standard Indian mains!)*. \n- **Average (half-cycle):** $V_{\\text{avg}} = \\frac{2(325)}{\\pi} \\approx \\mathbf{206.9\\text{ V}}$.\n- **Frequency:** $f = \\frac{\\omega}{2\\pi} = \\frac{314.16}{6.2832} = \\mathbf{50\\text{ Hz}}$.\n- **Time Period:** $T = \\frac{1}{50} = \\mathbf{0.02\\text{ s} = 20\\text{ ms}}$.\n- **Form Factor:** $K_f = 229.8/206.9 = \\mathbf{1.11}$; **Peak Factor:** $K_p = 325/229.8 = \\mathbf{1.414}$.' },
          ],
          finalAnswer: '$V_m = 325\\text{ V}$, $V_{\\text{rms}} = 230\\text{ V}$, $V_{\\text{avg}} = 206.9\\text{ V}$, $f = 50\\text{ Hz}$, $T = 20\\text{ ms}$, $K_f = 1.11$, $K_p = 1.414$.',
          tldr: 'Also remember: $314.16 = 100\\pi \\implies f = 50\\text{ Hz}$ immediately! Mention sine, square, triangular & sawtooth waveforms too.',
        },
        {
          id: 'TSO 2.b',
          statement: 'Apply phasor representation to analyse phase relationships in AC circuits.',
          kind: 'NUMERICAL',
          problemPrompt: 'Given $v(t) = 100\\sin(\\omega t + 30^\\circ)\\text{ V}$ and $i(t) = 10\\sin(\\omega t - 15^\\circ)\\text{ A}$, express both as RMS **polar & rectangular phasors**, find the phase difference, state which leads, and compute $Z = V/I$.',
          conceptHook: 'Convert peak → RMS ($/\\sqrt{2}$), inspect the angles, and divide in polar form!',
          steps: [
            { label: '1. Polar & Rectangular Phasors (RMS)', detail: '- $\\mathbf{V} = \\frac{100}{\\sqrt{2}}\\angle 30^\\circ = \\mathbf{70.71\\angle 30^\\circ\\text{ V}} = 61.24 + j35.36\\text{ V}$.\n- $\\mathbf{I} = \\frac{10}{\\sqrt{2}}\\angle -15^\\circ = \\mathbf{7.07\\angle -15^\\circ\\text{ A}} = 6.83 - j1.83\\text{ A}$.' },
            { label: '2. Phase Relationship', detail: '$\\phi = \\theta_v - \\theta_i = 30^\\circ - (-15^\\circ) = \\mathbf{45^\\circ}$.\nSince $\\theta_v > \\theta_i$, **current $I$ lags voltage $V$ by $45^\\circ$** (meaning the load is **inductive / R-L**!).' },
            { label: '3. Impedance via Polar Division', detail: '$$\\mathbf{Z} = \\frac{\\mathbf{V}}{\\mathbf{I}} = \\frac{70.71\\angle 30^\\circ}{7.07\\angle -15^\\circ} = 10\\angle 45^\\circ\\,\\Omega = 7.07 + j7.07\\,\\Omega$$\n*(i.e. $R = 7.07\\,\\Omega$ in series with $X_L = 7.07\\,\\Omega$!)*' },
          ],
          finalAnswer: '$I$ lags $V$ by **$45^\\circ$** (inductive load); $\\mathbf{Z} = 10\\angle 45^\\circ\\,\\Omega = 7.07 + j7.07\\,\\Omega$.',
          tldr: 'Positive angle in $\\mathbf{Z}$ = inductive (lagging); negative angle = capacitive (leading); **CIVIL** checks your sign!',
        },
        {
          id: 'TSO 2.c',
          statement: 'Analyse impedance, admittance, power factor, and power triangle in AC circuits.',
          kind: 'NUMERICAL',
          problemPrompt: 'A series RLC circuit has $R = 6\\,\\Omega$, $X_L = 14\\,\\Omega$, and $X_C = 6\\,\\Omega$, connected across a $200\\text{ V}$ (RMS) AC supply. Find **impedance $Z$, admittance $Y$, current $I$, power factor, and $P, Q, S$**.',
          conceptHook: 'Notice the clean 6–8–10 right triangle! Net reactance $X = X_L - X_C = +8\\,\\Omega$ (inductive).',
          steps: [
            { label: '1. Impedance $Z$ & Admittance $Y$', detail: '- $Z = R + j(X_L - X_C) = 6 + j(14 - 6) = \\mathbf{6 + j8\\,\\Omega}$.\n- $|Z| = \\sqrt{6^2 + 8^2} = \\mathbf{10\\,\\Omega}$; $\\;\\phi = \\tan^{-1}(8/6) = \\mathbf{+53.13^\\circ}$.\n- $Y = \\dfrac{1}{Z} = \\dfrac{1}{10\\angle 53.13^\\circ} = \\mathbf{0.1\\angle -53.13^\\circ\\text{ S}} = \\mathbf{0.06 - j0.08\\text{ S}}$.' },
            { label: '2. Current & Power Factor', detail: '- $I = \\dfrac{V}{|Z|} = \\dfrac{200}{10} = \\mathbf{20\\text{ A}}$ (lagging $V$ by $53.13^\\circ$).\n- $\\text{PF} = \\cos\\phi = \\dfrac{R}{|Z|} = \\dfrac{6}{10} = \\mathbf{0.6\\text{ lagging}}$ (since $X_L > X_C$).' },
            { label: '3. Power Triangle ($S, P, Q$)', detail: '- **Apparent Power:** $S = VI = 200 \\times 20 = \\mathbf{4000\\text{ VA} = 4\\text{ kVA}}$.\n- **Active Power:** $P = VI\\cos\\phi = 4000 \\times 0.6 = \\mathbf{2400\\text{ W} = 2.4\\text{ kW}}$ *(check: $I^2 R = 400\\times 6 = 2400\\text{ W}$ ✓)*. \n- **Reactive Power:** $Q = VI\\sin\\phi = 4000 \\times 0.8 = \\mathbf{3200\\text{ VAR} = 3.2\\text{ kVAR}}$ *(check: $\\sqrt{2.4^2 + 3.2^2} = 4\\text{ kVA}$ ✓)*.' },
          ],
          finalAnswer: '$Z = 6+j8 = 10\\angle 53.13^\\circ\\,\\Omega$, $Y = 0.06-j0.08\\text{ S}$, $I = 20\\text{ A}$, PF $= 0.6$ lag, $P = 2.4\\text{ kW}$, $Q = 3.2\\text{ kVAR}$, $S = 4\\text{ kVA}$.',
          tldr: 'Always write the **units** (W, VAR, VA) AND write **lagging/leading** beside power factor!',
        },
        {
          id: 'TSO 2.d',
          statement: 'Explain the concepts and advantages of three-phase balanced and unbalanced systems.',
          kind: 'THEORY',
          conceptHook: 'Define 3-phase generation ($120^\\circ$), phase sequence (`RYB`), Star vs Delta relations, balanced vs unbalanced loads, and list 5 sharp advantages over 1-phase.',
          steps: [
            { label: '1. Concept & Phase Sequence', detail: 'Three identical coils displaced by $120^\\circ$ generate $v_R = V_m\\sin\\omega t$, $v_Y = V_m\\sin(\\omega t - 120^\\circ)$, $v_B = V_m\\sin(\\omega t - 240^\\circ)$. The order in which phases hit peak is the **phase sequence** (standard: **R-Y-B**; swapping any two wires reverses a 3-phase motor!).' },
            { label: '2. Star (Y) vs Delta ($\\Delta$) Formulas (Balanced)', detail: '- **Star:** $V_L = \\sqrt{3} V_{ph}$, $I_L = I_{ph}$ (e.g. $400/\\sqrt{3} \\approx 230\\text{ V}$). Has neutral wire for 1-phase loads!\n- **Delta:** $V_L = V_{ph}$, $I_L = \\sqrt{3} I_{ph}$ (3-wire, high-power motors).\n- **Power (both):** $P = \\sqrt{3} V_L I_L \\cos\\phi$.' },
            { label: '3. Balanced vs Unbalanced Systems', detail: '- **Balanced:** Equal phase voltages ($120^\\circ$ apart) + equal load impedances ($Z_R = Z_Y = Z_B$) → equal line currents, **$I_N = 0$**, steady torque, lowest line loss.\n- **Unbalanced:** Unequal voltages or unequal loads (e.g. different houses on R, Y, B phases) → unequal currents, **non-zero neutral current $I_N$**, neutral voltage shift if neutral breaks, extra heating/losses.' },
            { label: '4. Five Advantages over Single-Phase', detail: '1. **Constant instantaneous power** (no vibration).\n2. **~25% less copper** conductor material for the same power & distance.\n3. **Self-starting** rotating magnetic field in 3-phase induction motors.\n4. **Higher power output** (~1.5×) for the same machine frame size.\n5. **Dual-voltage availability** (415 V & 230 V from one 4-wire Star line).' },
          ],
          finalAnswer: '3-phase balanced systems deliver constant power with less copper, self-starting motors, and $P = \\sqrt{3}V_L I_L\\cos\\phi$; unbalanced loads force compensating current through the neutral wire.',
          tldr: 'Star: $V_L = \\sqrt{3}V_{ph},\\; I_L = I_{ph}$. Delta: $V_L = V_{ph},\\; I_L = \\sqrt{3}I_{ph}$. **Never** drop the $\\sqrt{3}$!',
        },
      ],
      flashcards: [
        { front: 'State the Form Factor and Peak Factor of a pure sine wave.', back: 'Form Factor $= \\mathbf{1.11}$; Peak Factor $= \\mathbf{1.414}$ ($\\sqrt{2}$).' },
        { front: 'Decode the mnemonic **CIVIL** for AC phase.', back: 'In **C** (capacitor), **I** leads **V** by $90^\\circ$. In **L** (inductor), **V** leads **I** by $90^\\circ$.' },
        { front: 'Units of Active ($P$), Reactive ($Q$), and Apparent ($S$) power?', back: '$P$: **Watt (W)** · $Q$: **VAR** · $S$: **VA**.' },
      ],
      quiz: [
        {
          q: 'If a pure AC supply is rated at $230\\text{ V}$, its **peak** voltage $V_m$ is approximately:',
          options: ['$163\\text{ V}$', '$230\\text{ V}$', '$325\\text{ V}$', '$460\\text{ V}$'],
          correct: 2,
          explain: '$230\\text{ V}$ is RMS; $V_m = 230\\sqrt{2} \\approx 325.3\\text{ V}$.',
          roast: 'Wall-socket rating is RMS—multiply by $\\sqrt{2}$ to get peak!',
        },
        {
          q: 'In a balanced 3-phase **Star** connection, the relation between line and phase voltage is:',
          options: ['$V_L = V_{ph}$', '$V_L = \\sqrt{3}\\,V_{ph}$', '$V_L = 3 V_{ph}$', '$V_L = V_{ph}/\\sqrt{3}$'],
          correct: 1,
          explain: 'In Star: $V_L = \\sqrt{3}V_{ph}$ and $I_L = I_{ph}$.',
          roast: 'Remember $230 \\times \\sqrt{3} \\approx 400\\text{ V}$!',
        },
      ],
    },

    /* ==================== UNIT 3 ==================== */
    {
      number: 3,
      code: 'Unit 3.0',
      title: 'Basic Electrical Machines',
      hours: 8,
      mappedCO: 'CO3',
      vibe: 'DC machines, transformers (zero moving parts!) & spinning induction motors.',
      concepts: [
        {
          code: '3.1',
          title: 'Electromagnetic Laws, Self & Mutual Inductance',
          tag: 'MUST KNOW',
          summary:
            'Every generator, motor, and transformer runs on two simple facts: **changing flux induces EMF** (Faraday) and **current-carrying wires in a $\\mathbf{B}$-field feel force** ($F = BIL\\sin\\theta$).',
          points: [
            '**Faraday’s Laws:** (1) Changing magnetic flux linked with a coil induces EMF. (2) $e = -N\\dfrac{d\\Phi}{dt}$ (minus sign = **Lenz’s Law**: induced effect opposes the cause producing it!).',
            '**Fleming’s Rules:** **Right-Hand Rule = Generator** (finds induced current). **Left-Hand Rule = Motor** (finds force/motion). *(Thumb = Motion, Forefinger = Field, Middle = Current!)*',
            '**Self-Inductance ($L$):** Coil induces EMF in *itself*: $e = -L\\frac{di}{dt}$; $L = \\frac{N\\Phi}{I} = \\frac{\\mu_0\\mu_r N^2 A}{l}$.',
            '**Mutual Inductance ($M$):** Changing current in coil 1 induces EMF in nearby coil 2: $e_2 = -M\\frac{di_1}{dt}$; **$M = k\\sqrt{L_1 L_2}$** ($0 \\le k \\le 1$ = coupling coefficient).',
          ],
          analogy: 'Self-inductance is pushing yourself back when you try to change speed; mutual inductance is a wireless charger nudging your phone coil without touching!',
        },
        {
          code: '3.2',
          title: 'DC Machines (Construction, Operation & Types)',
          tag: 'EXAM FAV',
          summary:
            'The **exact same** DC machine can run as a **Generator** (mechanical → DC electrical) or a **Motor** (DC electrical → mechanical)!',
          points: [
            '**Main parts:** **Yoke** (outer frame + flux path), **Poles & Field winding** (create steady flux), **Armature core** (slotted laminated silicon steel + winding), **Commutator** (split copper ring — converts AC ↔ DC mechanically!), **Carbon brushes** (collect/feed current smoothly).',
            '**EMF eq:** $E = \\dfrac{\\Phi Z N P}{60 A}$ ($A = 2$ wave winding, $A = P$ lap winding). In a motor, $E_b$ is **back EMF** ($V = E_b + I_a R_a$).',
            '**Classification:** Separately excited & Self-excited (**Shunt** — constant speed; **Series** — huge starting torque, NEVER start at no-load!; **Compound** — cumulative/differential).',
          ],
          trap: 'Never forget the **commutator**’s role: in a DC generator it acts as a mechanical **rectifier** (AC → DC); in a DC motor it acts as a mechanical **inverter** (reversing current every half-turn so torque stays unidirectional)!',
          analogy: 'A **DC Series motor** is a monster truck—insane starting torque for cranes & trains, yet if you disconnect its load it revs to infinity and destroys itself!',
        },
        {
          code: '3.3',
          title: 'Single-Phase Transformer: Principle, Construction & EMF Equation',
          tag: 'MUST KNOW',
          summary:
            'A **transformer** is a **static** device (no moving parts → 95–99% efficiency!) that steps AC voltage up or down via **mutual induction** at **constant frequency** and (ideally) **constant power** ($V_1 I_1 = V_2 I_2$). **NEVER works on DC!**',
          points: [
            '**Why not DC?** Steady DC makes constant flux ($d\\Phi/dt = 0$) → no secondary EMF, and no back EMF in low-resistance primary → primary draws massive current and **burns up**!',
            '**Construction:** Laminated CRGO **silicon steel core** (silicon cuts *hysteresis* loss; thin insulated laminations cut *eddy-current* loss!). Types: **Core-type** (windings wrap around core limbs) & **Shell-type** (core surrounds central-limb windings).',
            '**EMF Equation:** $E_1 = 4.44\\,f\\,N_1\\,\\Phi_m$ and $E_2 = 4.44\\,f\\,N_2\\,\\Phi_m$.',
          ],
          formulas: [
            { label: 'Transformer EMF & Turns Ratio', expr: String.raw`E = 4.44\,f\,N\,\Phi_m, \qquad \frac{V_2}{V_1} = \frac{E_2}{E_1} = \frac{N_2}{N_1} = \frac{I_1}{I_2} = K` },
          ],
          diagram: 'transformer',
          analogy: 'Where does **$4.44$** come from? Average EMF $= 4 f N \\Phi_m$, times sinusoidal Form Factor **$1.11$** = **$4.44$**!',
        },
        {
          code: '3.4',
          title: 'Transformer Ratios, Losses & Voltage Regulation',
          tag: 'EXAM FAV',
          summary:
            '**Transformation ratio** $K = N_2/N_1$ ($K > 1$ = step-up; $K < 1$ = step-down). **Voltage regulation** measures how much secondary voltage *sags* from no-load ($V_{20}$) to full-load ($V_2$).',
          points: [
            '**% Voltage Regulation:** $\\%\\text{Reg} = \\dfrac{V_{20} - V_2}{V_{20}} \\times 100\\%$ (smaller is **better**! Ideal = $0\\%$; usually $2\\text{–}5\\%$). Can even be **negative** for leading (capacitive) loads!',
            '**Losses:** **Core/Iron loss $P_i$** (hysteresis + eddy current — *constant* at all loads) + **Copper loss $P_{cu} = I^2 R$** (*varies* with $\\text{load}^2$). Max efficiency occurs when **$P_{cu} = P_i$**!',
          ],
          analogy: 'Voltage regulation is like your hostel shower pressure: if turning on another tap drops pressure 2% (great!) vs 40% (terrible regulation!).',
        },
        {
          code: '3.5',
          title: 'Induction Motors (3-Phase & 1-Phase)',
          tag: 'EXAM FAV',
          summary:
            'The rugged, brushless workhorse of industry! Runs on **electromagnetic induction**—no direct electrical wires needed on the rotor!',
          points: [
            '**3-Phase IM (Self-Starting!):** 3-phase AC in stator produces a **Rotating Magnetic Field (RMF)** spinning at synchronous speed **$N_s = \\dfrac{120 f}{P}$ rpm**. RMF cuts rotor bars → induces rotor current → produces torque dragging rotor at $N_r < N_s$. *(Never reaches $N_s$, else relative speed = 0 → no induced current!)*',
            '**Slip:** $s = \\dfrac{N_s - N_r}{N_s}$ (typically $2\\text{–}5\\%$ at full load).',
            '**Rotor types:** **Squirrel-cage** (robust, shorted bars, cheap) & **Slip-ring / Wound** (external resistance for high starting torque).',
            '**1-Phase IM (NOT Self-Starting!):** Single-phase winding creates a **pulsating** (not rotating!) field (= two equal opposite RMFs canceling at standstill). Needs an **auxiliary/starting winding + phase-shift capacitor** (or shaded pole) to kick it spinning!',
          ],
          formulas: [
            { label: 'Synchronous Speed & Slip', expr: String.raw`N_s = \frac{120 f}{P}\;\text{rpm}, \qquad \%s = \frac{N_s - N_r}{N_s} \times 100\%` },
          ],
          analogy: 'If your ceiling fan’s capacitor dies, it just hums—until you nudge it with a broomstick! That proves 1-phase induction motors aren’t self-starting (the capacitor splits phase!).',
        },
        {
          code: '3.6',
          title: 'Applications of Induction & Fractional-HP Motors',
          tag: 'CONCEPT',
          summary:
            '**Fractional Horsepower (FHP) motors** are small motors rated **$< 1\\text{ HP}$ ($< 746\\text{ W}$)** powering almost every home appliance around you!',
          points: [
            '**3-Phase IM:** Lathes, pumps, compressors, conveyors, lifts/elevators, flour mills, cranes (slip-ring).',
            '**1-Phase IM & FHP:** Ceiling fans & coolers (*permanent split capacitor*), refrigerators & AC compressors (*capacitor-start capacitor-run*), washing machines, **mixers/grinders & vacuum cleaners** (*universal motor — works on AC & DC!*), hair dryers & small table fans (*shaded-pole*), printers & CNC (*stepper motor*).',
          ],
          analogy: 'Count the FHP motors inside one hostel room/kitchen: fan, cooler, exhaust, laptop fan, mixer, fridge, trimmer—easily 7+!',
        },
      ],
      tsos: [
        {
          id: 'TSO 3a',
          statement: 'Explain electromagnetic laws, self-inductance, and mutual inductance.',
          kind: 'THEORY',
          conceptHook: 'State Faraday’s 2 laws, Lenz’s law, Fleming’s two hand rules, and derive/define $L$, $M$, and $M = k\\sqrt{L_1 L_2}$.',
          steps: [
            { label: '1. Faraday’s & Lenz’s Laws', detail: '- **1st Law:** Whenever magnetic flux linked with a conductor/coil changes, an EMF is induced in it.\n- **2nd Law + Lenz’s Law:** $e = -N\\dfrac{d\\Phi}{dt}$ (volts). The minus sign captures **Lenz’s law** (induced current opposes the flux change causing it, upholding energy conservation).\n- **Fleming’s Rules:** Right hand = Generator (direction of induced EMF); Left hand = Motor (direction of force $F = BIL\\sin\\theta$).' },
            { label: '2. Self-Inductance ($L$, Henry)', detail: 'Property of a coil opposing changes in its **own** current: $N\\Phi = LI \\implies L = \\frac{N\\Phi}{I} = \\frac{\\mu_0\\mu_r N^2 A}{l}$, and $e = -L\\frac{di}{dt}$. *1 Henry:* 1 V induced when current changes at 1 A/s.' },
            { label: '3. Mutual Inductance ($M$, Henry)', detail: 'Property whereby changing current $i_1$ in coil 1 induces EMF in neighboring coil 2: $e_2 = -M\\frac{di_1}{dt}$, and **$M = k\\sqrt{L_1 L_2}$**, where $k \\in [0,1]$ is the coefficient of coupling ($k \\approx 1$ in tightly coupled iron-core transformers).' },
          ],
          finalAnswer: 'Faraday–Lenz ($e = -N d\\Phi/dt$), self-inductance $L = N\\Phi/I$, and mutual inductance $M = k\\sqrt{L_1 L_2}$ form the bedrock of all electrical machines.',
          tldr: 'Right hand = Generator; Left hand = Motor; $L$ = solo coil, $M$ = coupled pair ($M = k\\sqrt{L_1 L_2}$)!',
        },
        {
          id: 'TSO 3b',
          statement: 'Describe the construction, operation, and applications of DC machines.',
          kind: 'THEORY',
          conceptHook: 'Cover the 5 major parts, generator vs motor operating principle, EMF equation, and the 3 winding types with signature apps.',
          steps: [
            { label: '1. Construction (5 Key Parts)', detail: '1. **Yoke:** Cast iron/steel outer frame; protects machine & carries half the pole flux.\n2. **Field Poles & Winding:** Laminated steel poles + copper coils producing main flux $\\Phi$.\n3. **Armature Core & Winding:** Slotted cylindrical laminated silicon steel rotor holding conductors (lap $A=P$ for high $I$; wave $A=2$ for high $V$).\n4. **Commutator:** Hard-drawn copper segments insulated by mica; acts as **mechanical rectifier** (generator) or **current reverser** (motor).\n5. **Brushes:** Carbon/graphite blocks transferring current between stationary terminals and rotating commutator.' },
            { label: '2. Principle of Operation', detail: '- **DC Generator:** Prime mover spins armature in magnetic field → cuts flux → AC EMF induced ($E_g = \\frac{\\Phi ZNP}{60A}$) → commutator delivers **unidirectional DC** to load ($V = E_g - I_a R_a$).\n- **DC Motor:** Supply DC to armature → force $F = BIL$ (Fleming’s Left-Hand Rule) spins rotor → spinning armature simultaneously generates **back EMF** $E_b$ limiting current ($V = E_b + I_a R_a$; $T \\propto \\Phi I_a$).' },
            { label: '3. Classification & Applications', detail: '- **DC Shunt** (nearly constant speed): lathes, drills, fans, centrifugal pumps.\n- **DC Series** (very high starting torque, $T \\propto I_a^2$): cranes, hoists, electric trains/traction, car starters *(never run at no-load!)*.\n- **DC Compound** (hybrid): rolling mills, elevators, presses, punching machines.' },
          ],
          finalAnswer: 'A DC machine uses yoke, poles, laminated armature, commutator, and brushes; Shunt = constant speed, Series = huge starting torque, Compound = heavy fluctuating loads.',
          tldr: 'One formula rules both: **$E = \\frac{\\Phi Z N P}{60 A}$**! Generator: $V = E_g - I_a R_a$; Motor: $V = E_b + I_a R_a$.',
        },
        {
          id: 'TSO 3c',
          statement: 'Apply transformer equations to determine ratios and regulation.',
          kind: 'NUMERICAL',
          problemPrompt: 'A $20\\text{ kVA}$, $2000/200\\text{ V}$, $50\\text{ Hz}$ single-phase transformer has $N_1 = 1000$ primary turns. Find **(a)** transformation ratio $K$ & $N_2$, **(b)** max core flux $\\Phi_m$, **(c)** full-load currents $I_1, I_2$, and **(d)** % voltage regulation if full-load secondary voltage drops to $V_2 = 192\\text{ V}$.',
          conceptHook: 'Walk cleanly through the ratio chain, EMF equation $E_1 = 4.44 f N_1 \\Phi_m$, kVA rating, and regulation %.',
          steps: [
            { label: '(a) Transformation Ratio $K$ & Secondary Turns $N_2$', detail: '$$K = \\frac{V_2}{V_1} = \\frac{200}{2000} = \\mathbf{0.1} \\quad (\\text{step-down, since } K < 1)$$\n$$N_2 = K \\cdot N_1 = 0.1 \\times 1000 = \\mathbf{100\\text{ turns}}$$' },
            { label: '(b) Maximum Core Flux $\\Phi_m$', detail: 'From $E_1 \\approx V_1 = 4.44\\,f\\,N_1\\,\\Phi_m$:\n$$\\Phi_m = \\frac{2000}{4.44 \\times 50 \\times 1000} = \\frac{2000}{222000} \\approx \\mathbf{9.01 \\times 10^{-3}\\text{ Wb} = 9.01\\text{ mWb}}$$' },
            { label: '(c) Full-Load Primary & Secondary Currents', detail: 'Given $S = 20\\text{ kVA} = 20,000\\text{ VA}$:\n- $I_1 = \\dfrac{20000}{2000} = \\mathbf{10\\text{ A}}$; $\\quad I_2 = \\dfrac{20000}{200} = \\mathbf{100\\text{ A}}$ *(step-down voltage = step-up current! ✓)*.' },
            { label: '(d) Percentage Voltage Regulation', detail: 'No-load $V_{20} = 200\\text{ V}$, full-load $V_2 = 192\\text{ V}$:\n$$\\%\\text{Reg} = \\frac{V_{20} - V_2}{V_{20}} \\times 100\\% = \\frac{200 - 192}{200} \\times 100\\% = \\mathbf{4\\%}$$' },
          ],
          finalAnswer: '$K = 0.1$, $N_2 = 100$ turns, $\\Phi_m = 9.01\\text{ mWb}$, $I_1 = 10\\text{ A}$, $I_2 = 100\\text{ A}$, Regulation $= 4\\%$.',
          tldr: 'Check $V_1 I_1 = V_2 I_2$ ($2000\\times 10 = 200\\times 100$) — catches inverted turns-ratio mistakes instantly!',
        },
        {
          id: 'TSO 3d',
          statement: 'Explain the working principles and applications of induction and fractional horsepower motors.',
          kind: 'THEORY',
          conceptHook: 'Contrast 3-phase (self-starting RMF!) vs 1-phase (double-revolving field, needs phase split!) and list applications including FHP types.',
          steps: [
            { label: '1. Three-Phase Induction Motor (Self-Starting)', detail: '3-phase stator supply produces a **Rotating Magnetic Field (RMF)** of speed $N_s = 120f/P$ rpm. The rotating flux cuts stationary rotor conductors → induces EMF & current (Faraday) → interaction with RMF creates torque (Lenz/Lorentz) spinning the rotor in the **same direction** at $N_r < N_s$ (slip $s = (N_s - N_r)/N_s$).' },
            { label: '2. Single-Phase Induction Motor (NOT Self-Starting)', detail: 'By **Double-Revolving Field Theory**, a pulsating 1-phase field splits into two half-strength RMFs spinning in **opposite** directions—producing equal & opposite torques at standstill (net starting torque = 0!). To make it self-starting, add a **starting (auxiliary) winding** displaced $90^\\circ$ in space with a **capacitor** (or higher $R$) to shift current phase → creates a rotating field!' },
            { label: '3. Applications (Induction & FHP Motors)', detail: '- **3-Phase IM:** Industrial pumps, compressors, conveyors, lathes, lifts, cranes.\n- **FHP Motors ($< 1\\text{ HP}$):** **Capacitor-run** (ceiling fans, blowers), **Capacitor-start** (fridges, washing machines), **Shaded-pole** (hair dryers, small fans, exhausts), **Universal motor** (mixers, grinders, drills, vacuums — high speed, AC/DC), **Stepper motor** (3D printers, scanners, robotics).' },
          ],
          finalAnswer: '3-phase IMs self-start via a true RMF ($N_s = 120f/P$); 1-phase IMs need phase-splitting (capacitor/auxiliary winding); FHP motors ($< 746\\text{ W}$) run everyday household & office gadgets.',
          tldr: '3-phase = **self-starting** RMF; 1-phase = **needs a capacitor** to start; $N_r$ is **always** slightly below $N_s$!',
        },
      ],
      flashcards: [
        { front: 'Why can’t a transformer run on **DC**?', back: 'DC gives constant flux ($d\\Phi/dt = 0$) → zero secondary EMF & zero primary back EMF → huge primary current burns the winding!' },
        { front: 'How are **eddy-current** and **hysteresis** losses reduced in a transformer core?', back: 'Thin insulated **laminations** cut eddy-current loss; **silicon steel (CRGO)** cuts hysteresis loss.' },
        { front: 'Find synchronous speed $N_s$ of a **4-pole**, $50\\text{ Hz}$ 3-phase induction motor.', back: '$N_s = \\dfrac{120 \\times 50}{4} = \\mathbf{1500\\text{ rpm}}$.' },
      ],
      quiz: [
        {
          q: 'Which DC motor must **NEVER** be started without a mechanical load?',
          options: ['DC Shunt motor', 'DC Series motor', 'Cumulative compound motor', 'Separately excited motor'],
          correct: 1,
          explain: 'In a DC series motor, $\\Phi \\propto I_a$ and $N \\propto 1/\\Phi$; at no-load $I_a \\to 0 \\implies$ dangerously runaway speed!',
          roast: 'DC Series motor goes full rocket-engine and flies apart at no-load!',
        },
        {
          q: 'A transformer changes AC voltage and current while keeping ______ strictly constant.',
          options: ['Resistance', 'Frequency', 'Turns', 'Winding weight'],
          correct: 1,
          explain: 'A transformer is a constant-frequency, (nearly) constant-power device.',
          roast: '50 Hz in = 50 Hz out—transformers never alter frequency!',
        },
      ],
    },

    /* ==================== UNIT 4 ==================== */
    {
      number: 4,
      code: 'Unit 4.0',
      title: 'Semiconductor Devices',
      hours: 8,
      mappedCO: 'CO4',
      vibe: 'Diodes, rectifiers, Zener regulators & the transistor that built the digital age.',
      concepts: [
        {
          code: '4.1',
          title: 'Intrinsic & Extrinsic Semiconductors',
          tag: 'CONCEPT',
          summary:
            '**Intrinsic** = pure Si/Ge ($n = p = n_i$). **Extrinsic** = intentionally doped (~1 atom per $10^6$–$10^8$) to boost conductivity dramatically!',
          points: [
            '**N-type:** Doped with **pentavalent** (Group 15: P, As, Sb — *donors*). Majority = electrons, minority = holes.',
            '**P-type:** Doped with **trivalent** (Group 13: B, Al, Ga, In — *acceptors*). Majority = holes, minority = electrons.',
            '**Both remain electrically neutral** overall (each added donor/acceptor atom brings equal protons & electrons!).',
          ],
          analogy: '**P**entavalent → **N**-type (5 = 4 bonds + 1 extra negative $e^-$). **T**rivalent → **P**-type (3 = 1 missing electron = positive hole).',
        },
        {
          code: '4.2',
          title: 'P–N Junction Diode: Biasing & V–I Characteristics',
          tag: 'MUST KNOW',
          summary:
            'Join P- and N-type crystals: majority carriers diffuse and recombine, leaving an uncovered **depletion region** (immobile ions) and a **barrier potential $V_B$** (**$\\approx 0.7\\text{ V}$ for Si, $0.3\\text{ V}$ for Ge**).',
          points: [
            '**Forward Bias (P to $+$, N to $-$):** External voltage opposes $V_B$ → depletion layer **narrows** → huge current flows (mA) once $V > V_{\\gamma}$ (knee/cut-in voltage)!',
            '**Reverse Bias (P to $-$, N to $+$):** Pulls carriers away → depletion layer **widens** → only tiny **reverse saturation current $I_0$** ($\\mu\\text{A}$ Ge, $\\text{nA}$ Si) due to minority carriers, until **breakdown**!',
          ],
          diagram: 'pn-diode-iv',
          analogy: 'A p-n diode is a spring-loaded one-way door: push forward past $0.7\\text{ N}$ ($0.7\\text{ V}$) and it swings wide open; push backward and it slams shut!',
        },
        {
          code: '4.3',
          title: 'Temperature Effects & Breakdown Mechanisms',
          tag: 'EXAM FAV',
          summary:
            'Heat makes extra minority carriers (breaking covalent bonds!), while high reverse voltage triggers **Zener** or **Avalanche** breakdown.',
          points: [
            '**Temperature effects:** Knee voltage $V_\\gamma$ **drops by $\\sim 2\\text{ mV}/^\\circ\\text{C}$** (shifts forward curve *left*); reverse leakage current $I_0$ **doubles every $10^\\circ\\text{C}$**!',
            '**Zener Breakdown ($< 5\\text{–}6\\text{ V}$, heavily doped):** Ultra-narrow depletion zone → intense $E$-field rips electrons straight out of covalent bonds (**quantum tunneling!**). **Negative** temp. coefficient.',
            '**Avalanche Breakdown ($> 6\\text{–}8\\text{ V}$, lightly doped):** Wide depletion zone → accelerated minority carriers slam into lattice atoms knocking loose more carriers (**impact ionization** chain reaction!). **Positive** temp. coefficient.',
          ],
          analogy: 'Zener is quietly tunneling straight through a thin fence; Avalanche is one snowball knocking loose an entire mountain of electrons!',
        },
        {
          code: '4.4',
          title: 'Rectifiers, Filters & Zener Voltage Regulator',
          tag: 'MUST KNOW',
          summary:
            'How your phone charger turns $230\\text{ V}$ AC into rock-steady $5\\text{ V}$ DC: `Transformer → Rectifier → Filter → Voltage Regulator`!',
          points: [
            '**Half-Wave Rectifier (HWR):** 1 diode; clips off negative half; pulsating DC. Max $\\eta = \\mathbf{40.6\\%}$, ripple factor $r = \\mathbf{1.21}$, output freq $= f$, $\\text{PIV} = V_m$, $V_{dc} = V_m/\\pi$.',
            '**Center-Tap FWR:** 2 diodes + bulky center-tapped transformer; $\\eta = \\mathbf{81.2\\%}$, $r = \\mathbf{0.482}$, freq $= 2f$, $\\text{PIV} = \\mathbf{2V_m}$, $V_{dc} = 2V_m/\\pi$.',
            '**Bridge FWR:** **4 diodes**, *no* center tap needed! $\\eta = \\mathbf{81.2\\%}$, $r = \\mathbf{0.482}$, freq $= 2f$, $\\text{PIV} = \\mathbf{V_m}$, $V_{dc} = 2V_m/\\pi$. *(2 diodes drop $1.4\\text{ V}$ at a time.)*',
            '**Filters:** Shunt capacitor (charges to peak, discharges slowly through $R_L$ — cuts ripple!), series inductor, L-section, and **$\\pi$-filter** (C-L-C — smoothest!).',
            '**Zener Regulator:** Connected in **reverse bias** *in parallel* with load $R_L$, preceded by series current-limiting resistor $R_s$. Inside breakdown, $V_{\\text{out}} = V_Z$ stays **constant** even as $V_{\\text{in}}$ or $R_L$ changes!',
          ],
          analogy: 'The **capacitor filter** is a shock absorber—it absorbs peaks and fills in the bumpy valleys of rectified DC!',
        },
        {
          code: '4.5',
          title: 'BJT Fundamentals (NPN & PNP)',
          tag: 'MUST KNOW',
          summary:
            'A **Bipolar Junction Transistor (BJT)** is a 3-terminal (**Emitter, Base, Collector**), **current-controlled** device using *both* electrons and holes (**bipolar**!).',
          points: [
            '**Doping:** Emitter = **heavily doped** (supplies carriers); Base = **lightly doped & ultra-thin** (minimal recombination!); Collector = **moderately doped & largest area** (dissipates heat!).',
            '**Arrow in symbol:** Always on the **Emitter**, pointing in conventional current direction: **NPN = Not Pointing iN** (points out!); **PNP = Pointing iN Proudly**!',
            '**Current law:** **$I_E = I_B + I_C$** (since $I_B \\sim \\mu\\text{A}$ is tiny, $I_C \\approx I_E$).',
            '**Current gains:** CB gain $\\alpha = I_C/I_E$ ($0.95\\text{–}0.995$); CE gain **$\\beta = I_C/I_B$** ($50\\text{–}300$); linked by **$\\beta = \\dfrac{\\alpha}{1 - \\alpha}$** and $\\alpha = \\dfrac{\\beta}{1 + \\beta}$.',
            '**3 Operating Regions (EBJ / CBJ):** **Active** (FB / RB → *amplifier!*), **Cutoff** (RB / RB → *OPEN switch!*), **Saturation** (FB / FB → *CLOSED switch!*).',
          ],
          analogy: 'A tiny twist of the **Base** faucet ($I_B$ in $\\mu\\text{A}$) controls a roaring waterfall of **Collector** current ($I_C = \\beta I_B$ in mA)!',
        },
        {
          code: '4.6',
          title: 'BJT Applications: CE Amplifier & Transistor as a Switch',
          tag: 'EXAM FAV',
          summary:
            'Two superpowers: park the BJT in the **Active region** to amplify tiny AC signals; slam it between **Cutoff & Saturation** to act as a billion-times-per-second digital switch!',
          points: [
            '**CE Amplifier:** Biased in Active region (typically voltage-divider bias). Offers **high current gain, high voltage gain, highest power gain**, and a **$180^\\circ$ phase inversion** between input ($v_{be}$) and output ($v_{ce} = V_{CC} - I_C R_C$)! Coupling capacitors block DC while passing AC; bypass capacitor $C_E$ prevents AC gain drop.',
            '**Transistor as a Switch:** $V_{\\text{in}} = 0\\text{ V}$ (LOW) → **Cutoff** → $I_B = I_C = 0 \\implies V_{\\text{out}} = V_{CC}$ (**HIGH / OPEN**). High $V_{\\text{in}}$ (HIGH) → **Saturation** → $I_C \\approx V_{CC}/R_C \\implies V_{\\text{out}} = V_{CE(\\text{sat})} \\approx 0.2\\text{ V}$ (**LOW / CLOSED**). Notice it also acts as a **NOT gate (inverter)**!',
          ],
          analogy: 'Every CPU has billions of tiny transistor switches flipping OFF/ON (Cutoff/Saturation) at 4 GHz to turn 0s and 1s into video games.',
        },
      ],
      tsos: [
        {
          id: 'TSO 4a',
          statement: 'Explain intrinsic, extrinsic semiconductors, and diode characteristics.',
          kind: 'THEORY',
          conceptHook: 'Compare intrinsic vs N-type vs P-type (with mass-action law) and explain the three zones of a p-n diode’s $V$-$I$ curve.',
          steps: [
            { label: '1. Intrinsic vs Extrinsic', detail: '- **Intrinsic:** Pure Si/Ge; thermal breaking of covalent bonds keeps $n = p = n_i$. Low conductivity.\n- **Extrinsic (N-type):** Pentavalent donor (P, As, Sb); majority = $e^-$, minority = holes.\n- **Extrinsic (P-type):** Trivalent acceptor (B, Al, Ga, In); majority = holes, minority = $e^-$. *(Still obeys $np = n_i^2$!)*' },
            { label: '2. P–N Junction Diode $V$-$I$ Curve (3 Regions)', detail: '1. **Zero bias ($V = 0$):** Diffusion = drift → net current $I = 0$; depletion layer holds built-in barrier $V_B$ ($0.7\\text{ V}$ Si, $0.3\\text{ V}$ Ge).\n2. **Forward bias ($V > 0$):** Negligible $I$ below knee voltage $V_\\gamma$; above $V_\\gamma$, exponential current rise (mA): $I = I_0(e^{V/\\eta V_T} - 1)$.\n3. **Reverse bias ($V < 0$):** Tiny constant leakage $I_0$ ($\\text{nA}$–$\\mu\\text{A}$) until reverse voltage hits $V_{BR}$, where current shoots sharply downward (breakdown).' },
          ],
          finalAnswer: 'Doping creates N-type ($e^-$ majority) and P-type (hole majority) semiconductors; joining them yields a unidirectional diode conducting strongly above $0.7\\text{ V}$ (Si) / $0.3\\text{ V}$ (Ge).',
          tldr: 'Always mention **$0.7\\text{ V}$ (Si) / $0.3\\text{ V}$ (Ge)** and draw the labeled 1st/3rd-quadrant $V$-$I$ curve!',
        },
        {
          id: 'TSO 4b',
          statement: 'Analyse forward/reverse bias conditions and diode breakdown mechanisms.',
          kind: 'COMPARISON',
          conceptHook: 'Compare forward vs reverse bias, then contrast **Zener vs Avalanche breakdown** side by side!',
          steps: [
            { label: 'Forward vs Reverse Bias', detail: '- **Forward (P→$+$, N→$-$):** Lowers barrier, **narrows** depletion layer, **low** resistance ($\\sim$ few $\\Omega$), **large** majority-carrier current (mA).\n- **Reverse (P→$-$, N→$+$):** Raises barrier, **widens** depletion layer, **very high** resistance ($\\text{M}\\Omega$), **tiny** minority-carrier leakage $I_0$ (doubles per $10^\\circ\\text{C}$!).' },
          ],
          table: {
            caption: 'Zener Breakdown vs Avalanche Breakdown',
            headers: ['Feature', 'Zener Breakdown', 'Avalanche Breakdown'],
            rows: [
              ['**Doping Level**', 'Heavily doped', 'Lightly / moderately doped'],
              ['**Depletion Width**', 'Very narrow', 'Wide'],
              ['**Breakdown Voltage**', 'Low (**$< 5\\text{–}6\\text{ V}$**)', 'High (**$> 6\\text{–}8\\text{ V}$**)'],
              ['**Physical Mechanism**', 'Intense $E$-field pulls $e^-$ from bonds (**tunneling**)', 'Carrier collisions (**impact ionization** chain)'],
              ['**Temp. Coefficient**', '**Negative** ($V_Z \\downarrow$ as $T \\uparrow$)', '**Positive** ($V_{BR} \\uparrow$ as $T \\uparrow$)'],
              ['**Curve Knee**', 'Sharp', 'Slightly rounded'],
            ],
          },
          finalAnswer: 'Forward bias conducts via majority carriers; reverse bias blocks until either Zener ($<6\\text{ V}$, tunneling, heavy doping) or Avalanche ($>6\\text{ V}$, impact ionization, light doping) breakdown occurs.',
          tldr: 'Both breakdowns are **reversible/non-destructive** as long as a series resistor limits current!',
        },
        {
          id: 'TSO 4c',
          statement: 'Apply diodes in rectifiers, filters, and voltage regulation circuits.',
          kind: 'COMPARISON',
          problemPrompt: 'Compare HWR, Center-Tap FWR, and Bridge FWR, AND design a simple Zener regulator problem: $V_{\\text{in}} = 12\\text{ V}$, $V_Z = 5\\text{ V}$, $R_s = 100\\,\\Omega$, $R_L = 250\\,\\Omega$. Find Zener current $I_Z$!',
          conceptHook: 'Give the full rectifier table + quick capacitor filter note + clean 3-line Zener current check.',
          steps: [
            { label: 'Zener Voltage Regulator Numerical', detail: '1. Voltage across $R_s$: $V_s = V_{\\text{in}} - V_Z = 12 - 5 = 7\\text{ V}$. Total current $I = \\frac{7}{100} = \\mathbf{70\\text{ mA}}$.\n2. Load current (since $V_L = V_Z = 5\\text{ V}$): $I_L = \\frac{5}{250} = \\mathbf{20\\text{ mA}}$.\n3. Zener current: **$I_Z = I - I_L = 70 - 20 = 50\\text{ mA}$** ($P_Z = 5 \\times 0.05 = 0.25\\text{ W}$). ✓ *(Note: capacitor filter across rectifier output smooths pulsing peaks before feeding the Zener!)*' },
          ],
          table: {
            caption: 'Rectifier Comparison Cheat Sheet',
            headers: ['Parameter', 'Half-Wave (HWR)', 'Center-Tap FWR', 'Bridge FWR'],
            rows: [
              ['**Diodes Needed**', '1', '2 (+ center-tap Tx)', '4 (no center-tap)'],
              ['**Max Efficiency $\\eta$**', '40.6%', '81.2%', '81.2%'],
              ['**Ripple Factor $r$**', '1.21', '0.482', '0.482'],
              ['**Avg DC Voltage**', '$V_m / \\pi$', '$2V_m / \\pi$', '$2V_m / \\pi$'],
              ['**Ripple Frequency**', '$f$', '$2f$', '$2f$'],
              ['**PIV Rating**', '$V_m$', '**$2V_m$**', '**$V_m$**'],
            ],
          },
          finalAnswer: 'Bridge FWR is the industry favorite (81.2% $\\eta$, no center tap, PIV $= V_m$); in the Zener circuit, $V_L = 5\\text{ V}$ steady with $I_Z = 50\\text{ mA}$.',
          tldr: 'Bridge vs Center-Tap: identical $\\eta$ & ripple, **half the PIV** ($V_m$ vs $2V_m$) and cheaper transformer!',
        },
        {
          id: 'TSO 4d',
          statement: 'Explain BJT operation and its use as amplifier and switch.',
          kind: 'NUMERICAL',
          problemPrompt: 'Explain BJT amplification & switching, and if an NPN transistor has $\\alpha = 0.98$ and base current $I_B = 50\\,\\mu\\text{A}$, find **$\\beta, I_C, I_E$**.',
          conceptHook: 'Cover active-region operation, the 3 modes table, CE amplifier (with $180^\\circ$ inversion), and solve the 3-line $\\alpha/\\beta$ calculation!',
          steps: [
            { label: '1. Operating Principle (NPN, Active Mode)', detail: 'Forward-bias Emitter–Base junction ($V_{BE} \\approx 0.7\\text{ V}$) and reverse-bias Collector–Base junction. Heavily doped Emitter injects tons of electrons into the paper-thin, lightly doped Base. Less than 2% recombine (forming tiny $I_B$); **~98%+** sweep across the CB junction into the Collector ($I_C$)! Thus $I_E = I_B + I_C$ and $I_C = \\beta I_B$.' },
            { label: '2. CE Amplifier vs Digital Switch', detail: '- **Amplifier (Active region):** Small AC input $v_{\\text{in}}$ wiggles $I_B$ → $I_C = \\beta I_B$ swings massively → voltage across $R_C$ varies hugely → $v_{\\text{out}} = V_{CC} - I_C R_C$ is a **large, $180^\\circ$ inverted** copy of $v_{\\text{in}}$!\n- **Switch:** Drive **Cutoff** ($V_{\\text{in}} = 0 \\implies I_C = 0,\\; V_{\\text{out}} = V_{CC}$, **OFF**) or **Saturation** (large $V_{\\text{in}} \\implies I_C$ maxed, $V_{\\text{out}} \\approx 0.2\\text{ V}$, **ON**).' },
            { label: '3. Numerical Check ($\\alpha = 0.98,\\; I_B = 50\\,\\mu\\text{A}$)', detail: '- $\\beta = \\dfrac{\\alpha}{1 - \\alpha} = \\dfrac{0.98}{0.02} = \\mathbf{49}$.\n- $I_C = \\beta I_B = 49 \\times 50\\,\\mu\\text{A} = 2450\\,\\mu\\text{A} = \\mathbf{2.45\\text{ mA}}$.\n- $I_E = I_C + I_B = 2.45 + 0.05 = \\mathbf{2.50\\text{ mA}}$.' },
          ],
          finalAnswer: '$\\beta = 49$, $I_C = 2.45\\text{ mA}$, $I_E = 2.50\\text{ mA}$. Active = amplifier ($180^\\circ$ phase shift); Cutoff/Sat = switch.',
          tldr: 'Cutoff = OPEN (`V_out = V_CC`); Saturation = CLOSED (`V_out ≈ 0.2 V`); Active = AMPLIFIER!',
        },
      ],
      flashcards: [
        { front: 'Ripple factor & max efficiency of a **Full-Wave** vs **Half-Wave** rectifier?', back: 'FWR: **$r = 0.482,\\; \\eta = 81.2\\%$**. HWR: **$r = 1.21,\\; \\eta = 40.6\\%$**.' },
        { front: 'In which biasing regions does a BJT operate as a **switch**?', back: '**Cutoff** (OFF / open) and **Saturation** (ON / closed).' },
        { front: 'What is the phase shift of a **Common Emitter (CE)** amplifier?', back: '**$180^\\circ$** (inverting!).' },
      ],
      quiz: [
        {
          q: 'If a BJT has $\\beta = 99$, then its common-base gain $\\alpha$ is:',
          options: ['$0.90$', '$0.95$', '$0.99$', '$1.01$'],
          correct: 2,
          explain: '$\\alpha = \\frac{\\beta}{1+\\beta} = \\frac{99}{100} = 0.99$.',
          roast: '$\\alpha$ is always slightly less than 1: $99/100 = 0.99$!',
        },
        {
          q: 'A Zener diode is used as a voltage regulator in:',
          options: ['Forward bias, series with load', 'Reverse bias, parallel with load', 'Forward bias, parallel with load', 'Unbiased mode'],
          correct: 1,
          explain: 'Always **reverse-biased** in **shunt (parallel)** with the load, plus a series current-limiting resistor $R_s$!',
          roast: 'Forward-biased Zener is just an ordinary boring diode—reverse-bias it in parallel!',
        },
      ],
    },

    /* ==================== UNIT 5 ==================== */
    {
      number: 5,
      code: 'Unit 5.0',
      title: 'Digital, Analog Electronics, Measurement & Safety',
      hours: 10,
      mappedCO: 'CO5',
      vibe: 'Binary, gates, 7-seg, IC 7805/7912, CRO, the power grid & MCBs that save lives.',
      playground: 'digital-sandbox',
      concepts: [
        {
          code: '5.1',
          title: 'Binary, Octal & Hex Number Systems + Binary Addition',
          tag: 'MUST KNOW',
          summary:
            'Binary (base 2: `0–1`), Octal (base 8: `0–7`, **3 bits/digit**), Decimal (base 10), Hexadecimal (base 16: `0–9, A–F`, **4 bits/digit**).',
          points: [
            '**Binary addition rules:** `0+0=0`, `0+1=1`, `1+0=1`, **`1+1=10`** (sum 0, carry 1), **`1+1+1=11`** (sum 1, carry 1).',
            '**Fast shortcut:** To convert Binary ↔ Octal, group in **3s** from the binary point. Binary ↔ Hex, group in **4s**! *(Pad leading zeros!)*',
            '**Hex letters:** `A=10, B=11, C=12, D=13, E=14, F=15`.',
          ],
          analogy: 'Hex is just human-friendly zip-compression for binary: instead of reading `11111111`, write `FF`!',
        },
        {
          code: '5.2',
          title: 'Basic Logic Gates, Universal Gates & Boolean Algebra',
          tag: 'MUST KNOW',
          summary:
            '**Basic gates:** AND ($A\\cdot B$), OR ($A+B$), NOT ($\\bar{A}$). **Universal gates:** **NAND** & **NOR** (you can build *ANY* Boolean circuit using ONLY NANDs or ONLY NORs!). **Special:** XOR ($A\\oplus B = \\bar{A}B + A\\bar{B}$), XNOR.',
          points: [
            '**De Morgan’s Laws (THE #1 rule!):** **$\\overline{A \\cdot B} = \\bar{A} + \\bar{B}$** and **$\\overline{A + B} = \\bar{A} \\cdot \\bar{B}$** (*"Break the bar, change the sign!"*).',
            '**Key identities:** $A + 1 = 1$, $A \\cdot 0 = 0$, $A + A = A$, $A \\cdot A = A$, $A + \\bar{A} = 1$, $A\\cdot\\bar{A} = 0$, **Absorption:** $A + AB = A$, **Distributive:** $A + BC = (A+B)(A+C)$, $A + \\bar{A}B = A + B$.',
          ],
          analogy: 'Remember De Morgan in 6 words: **"Break the line, flip the sign!"**',
        },
        {
          code: '5.3',
          title: 'LEDs, 7-Segment Display & Digital/Analog ICs',
          tag: 'EXAM FAV',
          summary:
            'A **7-segment display** packs 7 bar-shaped LEDs labeled **`a, b, c, d, e, f, g`** clockwise from the top (with `g` in the middle) to show digits `0–9` (plus optional decimal point `dp`).',
          points: [
            '**Two types:** **Common Cathode (CC)** — all cathodes tied to GND, send **`1` (HIGH)** to light a segment; **Common Anode (CA)** — all anodes tied to $+V_{CC}$, send **`0` (LOW)** to light a segment!',
            '**LED reminder:** Always wire a **series current-limiting resistor** ($R = (V_s - V_f)/I_f$, usually $220\\text{–}330\\,\\Omega$) or the LED emits one final glorious puff of smoke!',
            '**Analog (Linear) ICs:** Process continuous signals (Op-amp **IC 741**, voltage regulators **78xx/79xx**, audio amps). **Digital ICs:** Process discrete 0/1 logic (**7400** quad NAND, **7408** AND, **7432** OR, microcontrollers, RAM). *(Mixed-signal: IC 555 timer, ADC/DAC.)*',
          ],
          analogy: 'Remember segment order `a-b-c-d-e-f` goes clockwise starting at 12 o’clock, and `g` is the belt right across the middle!',
        },
        {
          code: '5.4',
          title: 'IC 7805, IC 7912, Multimeter & CRO',
          tag: 'MUST KNOW',
          summary:
            'Decode **78xx / 79xx** 3-pin linear voltage regulator ICs in 2 seconds: **`78` = POSITIVE**, **`79` = NEGATIVE**, **`xx` = regulated output voltage in volts**!',
          points: [
            '**IC 7805:** Fixed **$+5\\text{ V}$** regulated DC (up to $1\\text{–}1.5\\text{ A}$). Needs input $\\ge 7\\text{ V}$ (2 V dropout, max ~35 V). Pins (L→R): **1 = IN, 2 = GND, 3 = OUT**. Powers Arduino/TTL logic!',
            '**IC 7912:** Fixed **$-12\\text{ V}$** regulated DC (up to $1\\text{ A}$). Needs input $\\le -14.5\\text{ V}$. Pins (L→R): **1 = GND, 2 = IN, 3 = OUT** *(watch the swapped pin 1 & 2!)* — powers dual-supply op-amps (paired with 7812)!',
            '**Multimeter (AVO meter):** Measures DC/AC **V**oltage (in *parallel*), **C**urrent (in *series*), **R**esistance (power *OFF*!), continuity beep, diode check.',
            '**CRO (Cathode Ray Oscilloscope):** Visualizes live voltage-vs-time waveforms! Main parts: **CRT** (electron gun, X/Y deflection plates, phosphor screen), vertical amplifier (**Volts/div**), time-base generator (**Time/div**), trigger. Measures **$V_m, V_{pp}, T, f = 1/T$, phase diff & frequency ratio (Lissajous figures!)**.',
          ],
          trap: 'Never hook an ammeter directly **across** a voltage source—its tiny internal resistance makes a dead short and pops the fuse!',
          analogy: 'A multimeter gives you a single speedometer number; a CRO gives you the full live ECG graph of the signal!',
        },
        {
          code: '5.5',
          title: 'Sensors, Transducers & Power System Layout',
          tag: 'CONCEPT',
          summary:
            'A **transducer** converts energy from one form to another (e.g. sound → electrical). A **sensor** detects a physical quantity (temp, light, pressure) and outputs a proportional readable signal.',
          points: [
            '**Types:** *Active* (self-generating, no external power: **thermocouple, piezoelectric, solar cell**) vs *Passive* (needs external power: **LDR, thermistor, strain gauge, LVDT, RTD**). *Analog* vs *Digital*.',
            '**Power System Layout:** **Generation** ($11\\text{ kV}$ AC at thermal/hydro/nuclear/solar plant) → **Step-up Transformer** → **Primary Transmission** ($132/220/400/765\\text{ kV}$ AC — high $V$ cuts current $I$, slashing **$I^2 R$ line loss**!) → **Secondary Transmission** ($66/33\\text{ kV}$) → **Primary Distribution** ($11\\text{ kV}$, 3-phase 3-wire) → **Secondary Distribution** ($415\\text{ V}$ 3-phase / $230\\text{ V}$ 1-phase, 3-phase 4-wire Star) → Homes!',
          ],
          diagram: 'power-grid',
          analogy: 'Doubling transmission voltage halves the current, which cuts wasted $I^2 R$ wire heat by **4×**—that’s why giant highway pylons run at $400\\text{ kV}$!',
        },
        {
          code: '5.6',
          title: 'Electrical Safety: Fuse, MCB & MCCB',
          tag: 'MUST KNOW',
          summary:
            'Golden rule: **Switch always sits on the LIVE (phase) wire**—never on the neutral! Never touch wet circuits, use insulated tools/rubber mats, and use one hand when probing live high-voltage gear.',
          points: [
            '**Fuse:** Weak sacrificial metal wire (tin–lead alloy or copper/silver) in **series** with live wire; **melts** when $I >$ rating. Cheapest & fastest, but **one-time use** (must replace!).',
            '**MCB (Miniature Circuit Breaker):** **Resettable** electromechanical switch ($0.5\\text{–}100\\text{ A}$, breaking capacity $\\sim 10\\text{ kA}$). **Bimetallic strip** trips on slow *overload*; **solenoid/electromagnet** trips instantly on *short circuit*! Used in homes.',
            '**MCCB (Moulded Case Circuit Breaker):** Heavy-duty big brother of MCB ($100\\text{–}2500\\text{ A}$, breaking capacity up to $100\\text{ kA}$), often with **adjustable** trip current & remote trip. Used in factories/main panels!',
            '*(Bonus: **ELCB/RCCB** detects tiny $30\\text{ mA}$ earth-leakage shocks to save humans!)*',
          ],
          analogy: 'Fuse = a one-use disposable bodyguard; MCB = a home security guard you just flip back UP; MCCB = an industrial bouncer with adjustable muscle!',
        },
        {
          code: '5.7',
          title: 'Earthing Systems (Purpose, Importance & Methods)',
          tag: 'MUST KNOW',
          summary:
            '**Earthing (Grounding)** connects the non-current-carrying metallic body of an appliance (fridge, iron, washing machine) to the general mass of **Earth** via a **very low-resistance** wire (typically **$< 1\\text{–}5\\,\\Omega$**).',
          points: [
            '**Why it saves lives:** If the live wire accidentally touches the metal fridge body, fault current rushes harmlessly down the **low-resistance earth wire** instead of through your body (~$1000\\,\\Omega$), spiking current enough to **instantly trip the fuse/MCB**!',
            '**Other benefits:** Protects buildings from lightning surges, stabilizes line voltage during faults, and guards sensitive electronics.',
            '**Methods of Earthing:** 1. **Plate Earthing** (copper $60\\times 60\\times 0.318\\text{ cm}$ or GI plate buried $\\ge 1.5\\text{ m}$ deep in alternate layers of **charcoal & salt** to retain moisture & cut resistance!), 2. **Pipe Earthing** (most common & economical! Perforated GI pipe $\\sim 38\\text{ mm}$ dia, $2\\text{–}2.5\\text{ m}$ long in charcoal/salt pit with watering funnel), 3. **Rod Earthing** (sandy areas), 4. **Strip/Wire Earthing** (rocky soil).',
          ],
          analogy: 'Charcoal + salt around the earth pipe act like a giant moist sponge—keeping soil resistance low so fault electricity sprints into the ground instead of into you!',
        },
      ],
      tsos: [
        {
          id: 'TSO 5a',
          statement: 'Explain number systems and perform binary addition.',
          kind: 'NUMERICAL',
          problemPrompt: '**(a)** Convert $(156)_{10}$ into **Binary, Octal, and Hexadecimal**. **(b)** Add $(11011)_2 + (10110)_2$ and verify in decimal.',
          conceptHook: 'Divide by 2 for binary, then group bits in 3s for octal and 4s for hex!',
          steps: [
            { label: '(a) $(156)_{10}$ → Binary → Octal & Hex', detail: 'Repeated division by 2: $156 = 128 + 16 + 8 + 4 = (\\mathbf{10011100})_2$.\n- **Octal (groups of 3 from right):** `010 011 100` → $2, 3, 4 = (\\mathbf{234})_8$. *(Check: $2(64)+3(8)+4 = 156$ ✓)*\n- **Hex (groups of 4 from right):** `1001 1100` → $9, 12(=C) = (\\mathbf{9C})_{16}$. *(Check: $9(16)+12 = 156$ ✓)*' },
            { label: '(b) Binary Addition', detail: 'Align bits right-to-left:\n- `  11011` ($= 27_{10}$)\n- `+ 10110` ($= 22_{10}$)\nBit by bit (R→L): `1+0=1`, `1+1=0 (c1)`, `0+1+1=0 (c1)`, `1+0+1=0 (c1)`, `1+1+1=11`.\nResult: **$(110001)_2$** *(Check: $32 + 16 + 1 = 49 = 27 + 22$ ✓)*.' },
          ],
          finalAnswer: '$(156)_{10} = (10011100)_2 = (234)_8 = (9C)_{16}$; sum $= (110001)_2 = 49_{10}$.',
          tldr: 'Always verify binary addition by quickly converting all 3 numbers to decimal!',
        },
        {
          id: 'TSO 5b',
          statement: 'Apply logic gates and Boolean algebra to solve digital logic problems.',
          kind: 'NUMERICAL',
          problemPrompt: '**(a)** Simplify $Y = A\\bar{B} + AB + \\bar{A}B$. **(b)** Apply De Morgan’s theorem to simplify $F = \\overline{\\overline{A} + B\\cdot\\overline{C}}$. **(c)** Show how to build NOT, AND, and OR using **only NAND** gates.',
          conceptHook: 'Factor common terms, use $X + \\bar{X} = 1$, and apply *"break the bar, flip the sign"*!',
          steps: [
            { label: '(a) Boolean Simplification', detail: '$$Y = A(\\bar{B} + B) + \\bar{A}B = A(1) + \\bar{A}B = A + \\bar{A}B = \\mathbf{A + B}$$\n*(Drops from 3 ANDs + 2 ORs down to **1 single OR gate**!)*' },
            { label: '(b) De Morgan’s Law', detail: '$$F = \\overline{\\bar{A}} \\cdot \\overline{(B\\cdot\\bar{C})} = A \\cdot (\\bar{B} + \\overline{\\bar{C}}) = \\mathbf{A(\\bar{B} + C)} = A\\bar{B} + AC$$' },
            { label: '(c) Universal NAND Realizations', detail: '- **NOT:** Tie both inputs together: $\\overline{A\\cdot A} = \\bar{A}$ *(1 NAND)*.\n- **AND:** Follow a NAND with a NAND-NOT: $\\overline{\\overline{A\\cdot B}} = A\\cdot B$ *(2 NANDs)*.\n- **OR:** Invert both inputs first, then NAND: $\\overline{\\bar{A}\\cdot\\bar{B}} = A + B$ *(3 NANDs)*.' },
          ],
          finalAnswer: '**(a)** $A + B$; **(b)** $A(\\bar{B} + C)$; **(c)** NOT = 1 NAND, AND = 2 NANDs, OR = 3 NANDs.',
          tldr: 'Check any Boolean simplification with a quick 4-row truth table for $(A, B) = 00, 01, 10, 11$!',
        },
        {
          id: 'TSO 5c',
          statement: 'Describe the operation of LEDs and seven-segment displays using truth tables.',
          kind: 'THEORY',
          conceptHook: 'Explain LED electroluminescence, Common Cathode vs Common Anode, and drop the complete `0–9` Common-Cathode truth table!',
          steps: [
            { label: '1. LED & 7-Segment Working', detail: 'An **LED** is a forward-biased direct-bandgap p-n junction emitting photons on $e^-$-$h^+$ recombination (protected by a series resistor). A **7-segment display** arranges 7 bar LEDs (`a`–`g`) in a figure-8. In **Common Cathode (CC)**, `1` turns a segment ON (in **Common Anode**, `0` turns it ON—simply invert every bit!).' },
          ],
          table: {
            caption: 'Common-Cathode 7-Segment Display Truth Table (1 = ON, 0 = OFF)',
            headers: ['Digit', 'a', 'b', 'c', 'd', 'e', 'f', 'g'],
            rows: [
              ['**0**', '1', '1', '1', '1', '1', '1', '0'],
              ['**1**', '0', '1', '1', '0', '0', '0', '0'],
              ['**2**', '1', '1', '0', '1', '1', '0', '1'],
              ['**3**', '1', '1', '1', '1', '0', '0', '1'],
              ['**4**', '0', '1', '1', '0', '0', '1', '1'],
              ['**5**', '1', '0', '1', '1', '0', '1', '1'],
              ['**6**', '1', '0', '1', '1', '1', '1', '1'],
              ['**7**', '1', '1', '1', '0', '0', '0', '0'],
              ['**8**', '1', '1', '1', '1', '1', '1', '1'],
              ['**9**', '1', '1', '1', '1', '0', '1', '1'],
            ],
          },
          finalAnswer: 'Complete 0–9 truth table mapped to segments `a–g` (clockwise from top, `g` center); try it live in the **Interactive Sandbox** tab!',
          tldr: 'Don’t memorize 70 numbers—mentally draw the digit `8` and trace which bars are lit (`a`=top, `b`=top-R, `c`=bot-R, `d`=bot, `e`=bot-L, `f`=top-L, `g`=mid)!',
        },
        {
          id: 'TSO 5d',
          statement: 'Explain the functions and applications of digital and analog ICs, including IC 7805 and IC 7912.',
          kind: 'COMPARISON',
          conceptHook: 'Contrast Analog vs Digital ICs, then highlight the exact pinouts, specs, and protection features of **IC 7805** & **IC 7912**.',
          steps: [
            { label: 'Analog vs Digital ICs', detail: '- **Analog (Linear) ICs:** Handle continuous signals (e.g. Op-Amp 741, 78xx/79xx regulators, audio amplifiers). Sensitive to noise; used in amplifiers, filters, power supplies.\n- **Digital ICs:** Handle discrete binary states `0/1` (e.g. 74xx logic gates, flip-flops, counters, CPUs, RAM). High noise immunity; used in computers & microcontrollers.' },
          ],
          table: {
            caption: 'IC 7805 vs IC 7912 Linear Voltage Regulators',
            headers: ['Spec', 'IC 7805', 'IC 7912'],
            rows: [
              ['**Output Voltage**', 'Fixed **$+5\\text{ V}$ DC** (positive)', 'Fixed **$-12\\text{ V}$ DC** (negative)'],
              ['**Input Range**', '$+7\\text{ V}$ to $+35\\text{ V}$ DC', '$-14.5\\text{ V}$ to $-35\\text{ V}$ DC'],
              ['**Max Output Current**', 'Up to $1\\text{–}1.5\\text{ A}$ (with heatsink)', 'Up to $1\\text{–}1.5\\text{ A}$ (with heatsink)'],
              ['**Pinout (1 · 2 · 3)**', '**IN · GND · OUT**', '**GND · IN · OUT** *(swapped 1 & 2!)*'],
              ['**Built-in Protection**', 'Thermal shutdown + short-circuit limit', 'Thermal shutdown + short-circuit limit'],
              ['**Applications**', 'USB chargers, Arduino/MCU, TTL 74xx logic', 'Dual-supply op-amps (with 7812), audio amps, lab PSUs'],
            ],
          },
          finalAnswer: 'IC 7805 outputs fixed $+5\\text{ V}$ (IN-GND-OUT); IC 7912 outputs fixed $-12\\text{ V}$ (GND-IN-OUT)—both include thermal/short-circuit protection.',
          tldr: '`78` = `+`, `79` = `−`, last two digits = exact voltage! Remember to draw small bypass capacitors ($0.33\\,\\mu\\text{F}$ in, $0.1\\,\\mu\\text{F}$ out) for full marks.',
        },
        {
          id: 'TSO 5e',
          statement: 'Explain the features and uses of multimeter and CRO.',
          kind: 'COMPARISON',
          conceptHook: 'Cover both essential lab instruments—features, measurement range, how they connect, and 1 quick CRO reading formula!',
          steps: [
            { label: 'CRO Waveform Reading Example', detail: 'Suppose a sine wave spans **4 vertical divisions** peak-to-peak at **$2\\text{ V/div}$** and **5 horizontal divisions** per cycle at **$2\\text{ ms/div}$**:\n- $V_{pp} = 4 \\times 2 = 8\\text{ V} \\implies V_m = 4\\text{ V} \\implies V_{\\text{rms}} = 4/\\sqrt{2} = 2.83\\text{ V}$.\n- $T = 5 \\times 2 = 10\\text{ ms} \\implies f = 1/0.01 = \\mathbf{100\\text{ Hz}}$!' },
          ],
          table: {
            caption: 'Digital Multimeter (DMM) vs Cathode Ray Oscilloscope (CRO)',
            headers: ['Aspect', 'Multimeter (DMM)', 'CRO'],
            rows: [
              ['**Display**', 'Numeric value (LCD)', '2-D live graph: Voltage (Y) vs Time (X)'],
              ['**Core Quantities**', 'DC/AC V (RMS), I, R, continuity, diode, $h_{FE}$', '$V_{pp}, V_m, T, f$, waveform shape, rise time, phase (Lissajous)'],
              ['**Key Features**', 'Portable, cheap, high input $Z$, auto-ranging', 'CRT, Volts/div, Time/div, dual-trace, X-Y mode, trigger'],
              ['**Uses**', 'Troubleshooting, checking fuses/resistors/rails', 'Debugging ripples, amplifiers, PWM, audio, oscillators'],
            ],
          },
          finalAnswer: 'Multimeters measure scalar DC/AC values (V, I, R, continuity); CROs plot real-time voltage waveforms to inspect shape, $V_{pp}$, frequency, and phase.',
          tldr: 'CRO rules: $V_{pp} = (\\text{Y-divs})\\times(\\text{V/div})$; $T = (\\text{X-divs})\\times(\\text{Time/div})$; $f = 1/T$!',
        },
        {
          id: 'TSO 5f',
          statement: 'Describe the basics of sensors, transducers, and power system layout.',
          kind: 'THEORY',
          conceptHook: 'Define sensor vs transducer (with active/passive examples), then trace the complete 4-stage Indian power grid from $11\\text{ kV}$ to $230\\text{ V}$!',
          steps: [
            { label: '1. Sensors & Transducers', detail: '- **Sensor:** Detects a physical change (temp, light, proximity).\n- **Transducer:** Converts one form of energy into another (e.g. microphone: acoustic → electrical; speaker: electrical → acoustic).\n- **Active (no external supply):** Thermocouple (temp), piezoelectric (vibration/force), solar cell.\n- **Passive (needs supply):** LDR (light), thermistor/RTD (temp), strain gauge (force), LVDT (displacement), ultrasonic (distance).' },
            { label: '2. Single-Line Power System Layout', detail: '1. **Generation ($11\\text{ kV}$, 50 Hz):** Alternators at thermal/hydro/nuclear/renewable plants.\n2. **Primary Transmission ($132 / 220 / 400\\text{ kV}$):** Stepped up via transformer to **minimize $I^2 R$ loss** & conductor weight over long distances.\n3. **Secondary Transmission ($66 / 33\\text{ kV}$):** Stepped down at receiving substations toward cities.\n4. **Distribution:** Primary ($11\\text{ kV}$ to factories) → distribution transformer → Secondary (**$415\\text{ V}$ 3-phase / $230\\text{ V}$ 1-phase**, 4-wire Star) to homes!' },
          ],
          finalAnswer: 'Transducers convert physical energy into electrical signals (active vs passive); the power grid steps $11\\text{ kV} \\to 400\\text{ kV} \\to 33\\text{ kV} \\to 11\\text{ kV} \\to 415/230\\text{ V}$ to slash $I^2 R$ transmission loss.',
          tldr: 'Every exam question on "Why transmit at high voltage?" has one golden answer: **Lower $I \\implies$ drastically lower $I^2 R$ copper loss!**',
        },
        {
          id: 'TSO 5g',
          statement: 'Apply electrical safety practices using fuse, MCB, and MCCB.',
          kind: 'COMPARISON',
          conceptHook: 'State 5 core safe-handling practices + drop the crisp **Fuse vs MCB vs MCCB** comparison table!',
          steps: [
            { label: '5 Core Safe-Handling Practices', detail: '1. Always **switch OFF & isolate** power before touching any wiring; verify with a tester.\n2. Always connect **switches, fuses & MCBs in the LIVE (phase) wire** (never neutral!).\n3. Use insulated tools, dry hands, rubber-soled shoes/mats; remove metal rings/watches.\n4. Never overload extension boards or replace a blown fuse with thick copper wire!\n5. Keep Class C/$CO_2$ fire extinguishers nearby (**never pour water on an electrical fire!**).' },
          ],
          table: {
            caption: 'Fuse vs MCB vs MCCB',
            headers: ['Feature', 'Fuse', 'MCB', 'MCCB'],
            rows: [
              ['**Principle**', 'Thermal (wire melts)', 'Thermal (overload) + Magnetic (short)', 'Thermal + Magnetic (heavy-duty)'],
              ['**Reusable?**', '**No** (must replace)', '**Yes** (flip switch back ON)', '**Yes** (resettable)'],
              ['**Current Rating**', 'Few mA to 1000+ A', 'Up to **$100\\text{ A}$** (typical)', '**$100\\text{ A}$ to $2500\\text{ A}$**'],
              ['**Breaking Capacity**', 'High (HRC ~80 kA)', 'Low (~$10\\text{ kA}$)', 'High ($10\\text{–}100\\text{ kA}$+)'],
              ['**Adjustable Trip?**', 'No', 'No (fixed curve B/C/D)', '**Yes** (adjustable & remote trip)'],
              ['**Typical Use**', 'Appliances, cheap circuits', 'Homes, hostels, light panels', 'Factories, big buildings, motors'],
            ],
          },
          finalAnswer: 'Combine safe handling (isolate, live-wire switching, dry PPE) with the right protective device: Fuse (disposable), MCB (domestic $\\le 100\\text{ A}$), or MCCB (industrial high-current, adjustable).',
          tldr: 'MCB = **bimetallic** (slow overload) + **solenoid** (instant short circuit)!',
        },
        {
          id: 'TSO 5h',
          statement: 'Explain the purpose and importance of earthing systems.',
          kind: 'THEORY',
          conceptHook: 'Define earthing, explain the shock-prevention mechanism, and describe the 4 standard methods (especially **Pipe** & **Plate** earthing with charcoal + salt!).',
          steps: [
            { label: '1. Purpose & Importance', detail: '**Earthing** links exposed metallic bodies of electrical gear directly to the Earth via a **low-resistance path** ($\\le 1\\text{–}5\\,\\Omega$).\n- **Human safety:** During an insulation fault, fault current flows through the low-resistance earth wire instead of a human touching the body, and trips the fuse/MCB immediately.\n- **Equipment & fire protection:** Prevents sparks/overheating and safely discharges **lightning surges**.\n- **Voltage stability:** Keeps the system neutral anchored near $0\\text{ V}$.' },
            { label: '2. Common Earthing Methods', detail: '1. **Pipe Earthing (Most popular & economical):** Galvanized iron (GI) perforated pipe (~38 mm dia, 2–2.5 m long) buried vertically in alternate layers of **charcoal & common salt** (retains moisture, lowers soil resistance). Funnel at top lets you pour water in dry summers!\n2. **Plate Earthing:** Copper ($60\\times 60\\times 0.318\\text{ cm}$) or GI ($60\\times 60\\times 0.635\\text{ cm}$) plate buried vertically $\\ge 1.5\\text{–}3\\text{ m}$ deep inside charcoal & salt.\n3. **Rod Earthing:** Solid copper/GI rods hammered into sandy/soft soil (cheap, minimal digging).\n4. **Strip/Wire Earthing:** Horizontal copper/GI strips buried in trenches ($\\ge 0.5\\text{ m}$ deep) for rocky terrain.' },
          ],
          finalAnswer: 'Earthing provides a low-resistance bypass for fault & lightning currents to protect lives and trigger MCB/fuses; Pipe and Plate earthing (with charcoal + salt) are standard in India.',
          tldr: 'Why is the **top pin** of a 3-pin Indian plug **longer and thicker**? Longer = earths the body *before* live connects; Thicker = lower resistance ($R \\propto 1/A$) & can’t fit into the live hole!',
        },
      ],
      flashcards: [
        { front: 'State **De Morgan’s two laws**.', back: '$\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ and $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$.' },
        { front: 'What do **IC 7805** and **IC 7912** output?', back: '7805 = **$+5\\text{ V}$** (pins: IN, GND, OUT). 7912 = **$-12\\text{ V}$** (pins: GND, IN, OUT).' },
        { front: 'Why are **charcoal and salt** packed around an earth electrode?', back: 'To **retain moisture** and **reduce earth/soil resistance**!' },
      ],
      quiz: [
        {
          q: 'How many **NAND** gates are required to construct a 2-input **OR** gate?',
          options: ['1', '2', '3', '4'],
          correct: 2,
          explain: '2 NANDs act as inverters ($\\bar{A}, \\bar{B}$) feeding a 3rd NAND: $\\overline{\\bar{A}\\bar{B}} = A + B$.',
          roast: 'NOT = 1, AND = 2, OR = 3 NAND gates!',
        },
        {
          q: 'Which pin of IC 7912 is **GROUND**?',
          options: ['Pin 1', 'Pin 2', 'Pin 3', 'None'],
          correct: 0,
          explain: 'Watch out! In 78xx it’s IN-GND-OUT, while in **79xx** it’s **GND-IN-OUT** (Pin 1 = GND)!',
          roast: 'Classic 79xx trap! 7805 has GND in the middle; 7912 has GND on Pin 1!',
        },
        {
          q: 'In an MCB, which part trips the breaker during a sudden **short circuit**?',
          options: ['Bimetallic strip', 'Electromagnetic solenoid', 'Melting lead wire', 'Salt & charcoal'],
          correct: 1,
          explain: 'Bimetallic strip = slow overload; electromagnetic solenoid = instantaneous short circuit!',
          roast: 'Bimetallic strip heats too slowly for a short circuit—the solenoid snaps it instantly!',
        },
      ],
    },
  ],
}
