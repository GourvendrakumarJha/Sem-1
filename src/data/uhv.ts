import type { TheoryCourse } from './types'

export const UHV_COURSE: TheoryCourse = {
  kind: 'theory',
  code: '100109',
  shortName: 'UHV',
  title: 'Universal Human Values',
  ltpc: '2-0-0-2',
  credits: 2,
  totalHours: 28,
  accent: '#2CE6B8',
  accentSoft: '#D7FBF0',
  doodle: 'uhv',
  tagline: 'Happiness, prosperity & proving you are more than a caffeine-powered carbon suit.',
  intro:
    'The easiest 2-credit CGPA booster in Sem-1 *once you learn the exact UHV vocabulary* (Natural Acceptance, Experiential Validation, SVDD/SSDD/SSSS, 9 Feelings, 4 Orders, Space). Write clean flowcharts & distinguish *intention* from *competence* and watch the marks roll in!',
  cos: [
    { id: 'CO1', statement: 'Explain Self-Exploration and Right Understanding for achieving Happiness and Prosperity.' },
    { id: 'CO2', statement: 'Explain Right Understanding, Relationship and Physical Facility and analyze the co-existence of Self and Body.' },
    { id: 'CO3', statement: 'Identify values in human relationships and explain Harmony in the Society.' },
    { id: 'CO4', statement: 'Explain Harmony in Nature, mutual fulfilment among the four orders and co-existence in Existence.' },
    { id: 'CO5', statement: 'Explain human values and ethical conduct with reference to Professional Ethics and Universal Human Order.' },
  ],
  references: [
    { title: 'A Foundation Course in Human Values and Professional Ethics', authors: 'R. R. Gaur, R. Sangal, G. P. Bagaria', publisher: 'Excel Books, New Delhi (standard AICTE UHV-II textbook; PDF listed no book table)' },
  ],
  units: [
    /* ==================== UNIT 1 ==================== */
    {
      number: 1,
      code: 'Unit 1.0',
      title: 'Self-Exploration, Happiness and Prosperity',
      hours: 5,
      mappedCO: 'CO1',
      vibe: 'Don’t blindly believe any lecture—treat every value as a testable proposal.',
      concepts: [
        {
          code: '1.1',
          title: 'Self-Exploration (Process for Value Education)',
          tag: 'MUST KNOW',
          summary:
            '**Self-exploration** is an inner dialogue between **"what I am"** (my present assumptions/state) and **"what I really want to be"** (my natural acceptance). It is a process of self-investigation, *not* sermonizing or blind obedience.',
          points: [
            '**Needs for Value Education:** Gives correct identification of aspirations, guides *what* to do (whereas technical skills only teach *how* to do it), removes confusion, and bridges personal happiness with ecological balance.',
            '**Guidelines for Value Education (5):** **Universal** (all humans/places/times), **Rational** (appeals to reasoning, not blind faith), **Natural & Verifiable** (checkable within & in behavior), **All-encompassing** (thought, behavior, work, realization; 4 levels), **Leading to Harmony**.',
            '**2-Part Content of Self-Exploration:** (1) **Desire** — what is my basic aspiration? (2) **Program** — what is the process to fulfill it?',
            '**2-Step Verification Mechanism:** Treat every statement as a **proposal** (don’t assume true/false!). Step 1: Verify on the basis of **Natural Acceptance** (*inner compass*—does it feel naturally right?). Step 2: **Experiential Validation** — live accordingly in (a) behavior with humans (leads to *mutual happiness*) and (b) work with rest of nature (leads to *mutual prosperity*).',
          ],
          analogy: 'Value education is the GPS destination; engineering skill is the Ferrari engine. A faster engine heading straight into a ditch isn’t progress!',
          trap: 'Never say "Self-exploration means memorizing moral rules." Examiners specifically look for the phrase **"verify as a proposal via Natural Acceptance + Experiential Validation"**!',
        },
        {
          code: '1.2',
          title: 'Continuous Happiness and Prosperity',
          tag: 'MUST KNOW',
          summary:
            'Every single human shares the exact same basic aspiration: **Continuous Happiness** (*Sukh*) and **Prosperity** (*Samriddhi*)—not fleeting 5-minute thrills!',
          points: [
            '**Happiness:** The state/situation in which *I live*, if there is **harmony/synergy** in it, I *like to be* in that state (e.g. trust, respect, peace). **Unhappiness** = disharmony/contradiction (anger, jealousy, fear).',
            '**Excitement vs Happiness:** Sensory pleasures (new phone, spicy pizza) give **temporary excitement**, not continuous happiness. If you keep eating gulab jamun, the 1st tastes great, the 10th hurts!',
            '**Prosperity (*Samriddhi*):** The **feeling of having/producing *more* than required physical facility**. Requires two things: (1) **correctly identifying** required physical needs, and (2) ensuring **availability/production** beyond that.',
            '**Wealth vs Prosperity:** A billionaire who constantly feels *"it’s still not enough!"* is **wealthy, yet deprived (not prosperous)**. A prosperous person thinks of **nurturing & sharing**, not hoarding & exploiting.',
          ],
          analogy: 'If your phone battery is 100% and you know your trip is 2 hours, you feel prosperous. If you have 5 power banks yet panic every minute, you’re rich in mAh and broke in peace.',
        },
        {
          code: '1.3',
          title: 'Right Understanding (The #1 Priority)',
          tag: 'EXAM FAV',
          summary:
            '**Right Understanding (*Samajh*)** means understanding **harmony at all four levels of human living**—in the Individual (Self), Family, Society, and Nature/Existence.',
          points: [
            '**Output of Self-Exploration:** When Natural Acceptance + Experiential Validation match repeatedly, we gain **Right Understanding**—yielding **assurance, satisfaction, and universality**.',
            '**Without Right Understanding:** We operate on *preconditioning* (blindly copying trends/ads) or *sensation* (chasing short dopamine hits), which swings between excitement and depression.',
            '**4 Levels of Living:** 1. Myself (Individual) → 2. Family → 3. Society → 4. Nature/Existence.',
          ],
          analogy: 'Right understanding is upgrading from shaky hostel guesswork to reading the actual official documentation of how humans and nature work.',
        },
      ],
      tsos: [
        {
          id: 'TSO 1a',
          statement: 'Explain the process of Self-Exploration as the process for Value Education.',
          kind: 'THEORY',
          conceptHook: 'Define self-exploration, draw the classic proposal-verification pipeline (Natural Acceptance + Experiential Validation → Realization & Understanding), and list its 3 outcomes.',
          steps: [
            { label: '1. Meaning & Purpose', detail: 'Self-exploration is the process of **finding out what is valuable to me by investigating within myself**. It opens an internal dialogue between *"what I am"* (current beliefs/competence) and *"what I really want to be"* (innate natural acceptance), ensuring value education is **not** forced indoctrination.' },
            { label: '2. Content (Two Core Questions)', detail: '- **Desire:** What is my basic human aspiration? *(Continuous happiness & prosperity)*.\n- **Program:** What is the concrete program to fulfill this aspiration? *(Understanding & living in harmony at all 4 levels)*.' },
            { label: '3. The Verification Process (Draw Flow Block!)', detail: 'Every statement is offered strictly as a **PROPOSAL** (*do not assume it true or false*):\n1. **Verify on the basis of Natural Acceptance:** Check your innate, invariant inner compass (e.g. "Do I naturally want to live in respect or disrespect?").\n2. **Experiential Validation (Live according to it):**\n   - **Behavior** with human beings → if it leads to **Mutual Happiness**, it is validated!\n   - **Work** with rest of nature → if it leads to **Mutual Prosperity**, it is validated!\n3. **Result:** Leads to **Realization & Understanding** (Right Understanding).' },
            { label: '4. Three Outcomes of Right Understanding', detail: '- **Assuring:** I feel genuinely confident within myself.\n- **Satisfying:** I feel fulfilled and free of contradiction.\n- **Universal:** True across all **time** (invariant), **space** (everywhere), and **individuals** (same for every human).' },
          ],
          finalAnswer: 'Self-exploration verifies every value proposal through **Natural Acceptance** + **Experiential Validation** (behavior → mutual happiness; work → mutual prosperity), producing assured, satisfying, universal understanding.',
          tldr: 'Flowchart formula: `Proposal → Natural Acceptance + Experiential Validation → Realization & Understanding (Assuring, Satisfying, Universal)`!',
        },
        {
          id: 'TSO 1b',
          statement: 'Explain Continuous Happiness and Prosperity through Self-Exploration and Right Understanding.',
          kind: 'THEORY',
          conceptHook: 'Define both aspirations accurately, contrast them with common myths (excitement ≠ happiness, wealth ≠ prosperity), and explain how self-exploration secures them permanently.',
          steps: [
            { label: '1. Continuous Happiness (Not Mere Excitement)', detail: 'Happiness is being in a state of **harmony/synergy** in which you naturally wish to continue. Modern society mistakes *temporary sensory excitement* (gadgets, praise, luxury) for happiness—leading to endless craving and boredom. Through **Right Understanding**, harmony becomes *internal and continuous*, independent of shifting external praise.' },
            { label: '2. Prosperity (Not Mere Wealth)', detail: 'Prosperity is the **feeling of having/producing *more* than required physical facility**. Self-exploration helps a person:\n- Correctly estimate *finite* bodily needs (food, shelter, health, mobility) instead of infinite status-driven wants.\n- Produce/acquire more than that via nature-friendly skill & effort → generating the feeling of **prosperity** and the urge to **share/nurture** rather than exploit.' },
            { label: '3. The Role of Self-Exploration & Right Understanding', detail: '- **Prevailing wrong assumption:** Only accumulating physical facility = happiness + prosperity.\n- **Correct program:** Self-exploration awakens **Right Understanding** across all 4 levels (Self, Family, Society, Nature) → ensures **Right Feeling** in relationships (→ **Mutual Happiness**) + right assessment of **Physical Facility** (→ **Mutual Prosperity**).' },
          ],
          finalAnswer: 'Self-exploration replaces chasing temporary excitement and endless wealth with **Right Understanding**—yielding continuous internal happiness (harmony) and genuine prosperity (feeling of more-than-required physical facility).',
          tldr: 'Happiness = Harmony (not excitement). Prosperity = **Feeling** of having > required (not blind wealth). Both unlock via Right Understanding.',
        },
      ],
      flashcards: [
        { front: 'What is the UHV definition of **Happiness**?', back: 'To be in a state of **harmony/synergy** in which you *like* to live continuously.' },
        { front: 'What are the 2 steps of **Self-Exploration** verification?', back: '1. **Natural Acceptance** (within) and 2. **Experiential Validation** (living in behavior & work).' },
        { front: 'What is the key difference between **Wealth** and **Prosperity**?', back: 'Wealth is a physical quantity (money/goods); Prosperity is a **feeling** of having/producing *more* than required physical facility.' },
        { front: 'State the 3 outcomes of Right Understanding.', back: '**Assuring, Satisfying, and Universal** (across time, space, and individual).' },
      ],
      quiz: [
        {
          q: 'Experiential validation through behavior with fellow human beings should result in:',
          options: ['Domination', 'Mutual happiness', 'Maximum profit', 'Blind obedience'],
          correct: 1,
          explain: 'Behavior with humans → mutual happiness; work with rest of nature → mutual prosperity.',
          roast: 'Remember the pair: Humans = mutual happiness, Nature = mutual prosperity!',
        },
        {
          q: 'A very rich person who constantly feels they still don’t have enough is:',
          options: ['Prosperous and wealthy', 'Wealthy but deprived', 'Neither wealthy nor deprived', 'Living in harmony'],
          correct: 1,
          explain: 'Prosperity is a *feeling* of having more than required, not just a huge bank balance.',
          roast: 'Big bank account + "not enough!" = wealthy yet deprived!',
        },
      ],
    },

    /* ==================== UNIT 2 ==================== */
    {
      number: 2,
      code: 'Unit 2.0',
      title: 'Relationship, Physical Facility & Human Being',
      hours: 5,
      mappedCO: 'CO2',
      vibe: 'Priority 1-2-3 (never 3-only!) and the classic Self ("I") vs Body table.',
      concepts: [
        {
          code: '2.1',
          title: 'Right Understanding, Relationship & Physical Facility',
          tag: 'MUST KNOW',
          summary:
            'To fulfill basic human aspirations, we need **three things** in a **strict priority order**: **(1) Right Understanding → (2) Relationship → (3) Physical Facility**. Flipping the order causes stress and fights!',
          points: [
            '**All three are required**—UHV never says *"throw away money/gadgets!"* It says physical facility alone only satisfies **animals** (**Animal Consciousness**).',
            '**Human Consciousness:** Living with all three in order `1 → 2 → 3`.',
            '**3 Combinations:** (a) Right Understanding + Relationship → **Mutual Happiness**; (b) Right Understanding + Physical Facility → **Mutual Prosperity** (working with nature).',
            '**Transformation:** Moving from Animal Consciousness (only PF) to Human Consciousness (`1 → 2 → 3`) is the core goal of education (*Siksha–Sanskar*).',
          ],
          analogy: 'Buying a giant mansion (3) while hating everyone inside it (missing 2) and feeling empty (missing 1) is the textbook Sem-1 UHV tragedy.',
        },
        {
          code: '2.2',
          title: 'Happiness & Prosperity (SVDD, SSDD, SSSS)',
          tag: 'EXAM FAV',
          summary:
            'UHV classifies people into **three famous acronyms** based on whether they possess physical facility (PF) and right understanding (RU):',
          points: [
            '**SVDD** (*Sadhan Viheen Dukhi Daridra*): Lacking physical facility, **unhappy AND deprived**.',
            '**SSDD** (*Sadhan Sampann Dukhi Daridra*): Has plenty of physical facility, yet **still unhappy AND feels deprived** (no Right Understanding—classic modern rat race!).',
            '**SSSS** (*Sadhan Sampann Sukhi Samriddha*): Has physical facility + Right Understanding + good relationships → **happy AND prosperous** (the target state!).',
          ],
          analogy: 'Upgrading from SVDD to SSDD just means crying inside an air-conditioned BMW instead of a bus. The real goal is SSSS!',
          trap: 'Memorize the exact expansions of **SVDD, SSDD, SSSS**—examiners LOVE giving case studies asking you to identify which category a person sits in!',
        },
        {
          code: '2.3',
          title: 'Human Being = Co-existence of Self ("I") & Body',
          tag: 'MUST KNOW',
          summary:
            'A human being is **NOT** just a lump of flesh—it is the **co-existence** of the **sentient/conscious Self ("I")** (*Jeevan*) and the **material Body** (*Sharir*), exchanging **only information** (never material!).',
          points: [
            '**Needs differ:** Self needs **Happiness** (trust, respect — *qualitative, continuous, fulfilled by Right Understanding & Right Feeling*). Body needs **Physico-chemical things** (food, clothes, shelter — *quantitative, temporary*).',
            '**You can’t feed the Self with samosas** or feed the Body with respect!',
            '**Self is the Seer, Doer, Enjoyer:** *"I"* see through the eyes, *"I"* decide, *"I"* experience happiness/sadness. The **Body is purely an instrument** of the Self.',
            '**Sanyam (Self-regulation):** Feeling of responsibility in *"I"* for nurturing, protecting, and rightly utilizing the Body. Leads to **Swasthya (Health)**!',
          ],
          diagram: 'self-body',
          analogy: 'The **Self ("I")** is the gamer/driver; the **Body** is the PC/car. Petrol fixes an empty tank (Body), not a bad mood (Self).',
        },
      ],
      tsos: [
        {
          id: 'TSO 2a',
          statement: 'Explain the salient features of Right Understanding, Relationship and Physical Facility.',
          kind: 'THEORY',
          conceptHook: 'Present all three pillars, their strict 1–2–3 priority order, and contrast Animal vs Human Consciousness.',
          steps: [
            { label: '1. The Three Essentials & Strict Priority', detail: '1. **Right Understanding (Priority 1):** Clarity of harmony in the Self across all 4 levels (Self, Family, Society, Nature). Eliminates internal confusion and guides priorities 2 and 3.\n2. **Relationship (Priority 2):** Mutual fulfilment with fellow human beings (grounded in feelings like trust, respect, affection). Together with Right Understanding, it produces **Mutual Happiness**.\n3. **Physical Facility (Priority 3):** Material necessities for nurturing, protecting, and rightly utilizing the body (food, shelter, instruments). Finite and quantifiable! Together with Right Understanding, it produces **Mutual Prosperity**.' },
            { label: '2. Why Order Matters', detail: 'When Physical Facility is placed at #1 (modern trend), people sacrifice relationships and peace chasing infinite luxury. Yet if someone lacks food (PF), they feel uncomfortable—so **all three are necessary**, with priority `1 (RU) → 2 (Rel) → 3 (PF)`.' },
            { label: '3. Animal vs Human Consciousness', detail: '- **Animal Consciousness:** Living primarily for Physical Facility alone (eat, sleep, defend, reproduce). Sufficient for animals, *incomplete* for humans.\n- **Human Consciousness:** Living with all three in order `1 → 2 → 3`.' },
          ],
          finalAnswer: 'All three—**Right Understanding (1), Relationship (2), Physical Facility (3)**—are indispensable; `1+2 → Mutual Happiness`, `1+3 → Mutual Prosperity`.',
          tldr: 'Draw the triangle: Top = **1. Right Understanding**, Bottom-Left = **2. Relationship**, Bottom-Right = **3. Physical Facility**!',
        },
        {
          id: 'TSO 2b',
          statement: 'Explain Happiness and Prosperity in the given situation.',
          kind: 'APPLICATION',
          problemPrompt: 'Analyze two situations using UHV: **(A)** An engineer earns ₹40 LPA, buys luxury gadgets, works 14 hrs/day with constant anxiety, argues with family, and still feels broke. **(B)** A technician earns modestly, knows her family’s exact needs, saves a surplus, shares with neighbors, and keeps calm, trusting relationships.',
          conceptHook: 'Apply the UHV definitions of Happiness, Prosperity, and the SVDD / SSDD / SSSS diagnostic!',
          steps: [
            { label: 'Case A Diagnosis — SSDD', detail: '- **Physical Facility:** Abundant (*Sadhan Sampann*).\n- **Happiness:** **Absent (*Dukhi*)** — anxiety and strained family relationships indicate disharmony in Self and Family (living in Animal Consciousness / priority `3` only).\n- **Prosperity:** **Absent (*Daridra*)** — despite high wealth, she feels *lacking* because wants are undefined and driven by comparison.\n- **Verdict:** **SSDD** (*Sadhan Sampann Dukhi Daridra*) — wealthy, yet unhappy and deprived.' },
            { label: 'Case B Diagnosis — SSSS', detail: '- **Physical Facility:** Sufficient (*Sadhan Sampann*) for nurturing & protecting the body.\n- **Happiness:** **Present (*Sukhi*)** — inner harmony + trusting family/neighbor relationships.\n- **Prosperity:** **Present (*Samriddha*)** — correctly identified finite needs, produces surplus, and feels willing to **share/nurture**.\n- **Verdict:** **SSSS** (*Sadhan Sampann Sukhi Samriddha*) — genuinely happy and prosperous!' },
            { label: 'Takeaway Checklist for Any Scenario', detail: 'In *any* exam case study, test 3 questions: (1) Are physical needs met? (2) Is there inner/relational harmony? (3) Do they *feel* they have more than required? Classify as **SVDD**, **SSDD**, or **SSSS**.' },
          ],
          finalAnswer: 'Case A = **SSDD** (wealthy but unhappy & deprived). Case B = **SSSS** (happy & prosperous via Right Understanding + `1→2→3` priority).',
          tldr: 'Spot the 3-letter/4-letter tag: No PF = **SVDD**; PF + stressed = **SSDD**; PF + peaceful + feels enough = **SSSS**!',
        },
        {
          id: 'TSO 2c',
          statement: 'Explain human being as a co-existence of the sentient ‘Self’ and the material ‘Body’.',
          kind: 'COMPARISON',
          conceptHook: 'State `Human Being = Self ("I") + Body` (co-existence) and drop the classic 7-row comparison table covering Needs, Time, Quantity, Fulfilment, Activities, Response, and Type!',
          steps: [
            { label: 'Co-existence & Exchange', detail: 'The **Self ("I")** is a conscious/sentient unit; the **Body** is a material/physico-chemical unit. There is **no exchange of material** between them—only **exchange of information** (e.g. eye sends visual signal → "I" reads & decides → hand moves). Thus "I" is the **Seer, Doer, and Enjoyer**; the Body is an **instrument**.' },
          ],
          table: {
            caption: 'Self ("I") vs Body — The Golden UHV Table',
            headers: ['Aspect', 'Self ("I") — Conscious/Sentient', 'Body — Material'],
            rows: [
              ['**Basic Need**', 'Happiness (Trust, Respect, etc.)', 'Physico-chemical things (Food, clothes, shelter)'],
              ['**In Time**', '**Continuous** (we want happiness *always*)', '**Temporary** (need food/clothes only periodically)'],
              ['**In Quantity**', '**Qualitative** (cannot weigh 2 kg of respect!)', '**Quantitative** (limited & measurable)'],
              ['**Fulfilled By**', 'Right Understanding & Right Feeling', 'Physico-chemical things (finite)'],
              ['**Activities**', 'Desiring, Thinking, Selecting/Tasting', 'Eating, walking, breathing, digesting'],
              ['**Type of Activity**', '**Knowing, Assuming, Recognizing, Fulfilling**', 'Only **Recognizing & Fulfilling** (no assuming!)'],
              ['**Nature / Role**', 'Conscious unit · **Seer, Doer, Enjoyer**', 'Material unit · **Instrument** of the Self'],
            ],
          },
          finalAnswer: 'Human being is the harmonious co-existence of sentient Self ("I") and material Body; **Sanyam** (self-regulation in "I") ensures **Swasthya** (health of Body).',
          tldr: 'Memorize the 4 words: Body only **Recognizes & Fulfills**; Self also **Knows & Assumes**!',
        },
      ],
      flashcards: [
        { front: 'Expand **SSDD** and **SSSS**.', back: '**SSDD:** *Sadhan Sampann Dukhi Daridra* (has PF, unhappy & feels deprived). **SSSS:** *Sadhan Sampann Sukhi Samriddha* (has PF, happy & prosperous).' },
        { front: 'What is exchanged between the Self ("I") and the Body?', back: '**Only information** (never physical matter).' },
        { front: 'What is **Sanyam** (Self-regulation)?', back: 'The feeling of responsibility in the Self ("I") for **nurturing, protecting, and rightly utilizing** the Body. Leads to **Swasthya** (health).' },
        { front: 'Who is the "Seer, Doer, and Enjoyer" in UHV?', back: 'The **Self ("I")** — never the Body!' },
      ],
      quiz: [
        {
          q: 'Which of the following is the correct priority order for Human Consciousness?',
          options: [
            'Physical Facility → Relationship → Right Understanding',
            'Relationship → Physical Facility → Right Understanding',
            'Right Understanding → Relationship → Physical Facility',
            'Physical Facility only',
          ],
          correct: 2,
          explain: 'Strict order is `1. Right Understanding → 2. Relationship → 3. Physical Facility`.',
          roast: 'Put Right Understanding at #1 or you’re stuck in SSDD!',
        },
        {
          q: 'The needs of the Self ("I") are:',
          options: ['Temporary and quantitative', 'Continuous and qualitative', 'Temporary and qualitative', 'Continuous and quantitative'],
          correct: 1,
          explain: 'We want happiness/respect continuously, and feelings are qualitative (not measured in kg/liters).',
          roast: 'You can’t order 500 grams of trust on Blinkit—it’s qualitative & continuous!',
        },
      ],
    },

    /* ==================== UNIT 3 ==================== */
    {
      number: 3,
      code: 'Unit 3.0',
      title: 'Values in Human Relationships & Harmony in Society',
      hours: 5,
      mappedCO: 'CO3',
      vibe: '9 feelings (Trust to Love), Intention vs Competence, and a Fearless Society.',
      concepts: [
        {
          code: '3.1',
          title: 'Values in Human–Human Relationships (The 9 Feelings)',
          tag: 'MUST KNOW',
          summary:
            'Every relationship already **exists between one Self ("I") and another Self ("I")**—we don’t create them; we simply recognize and fulfill them through **9 naturally acceptable feelings (*Bhava*)**, starting with **Trust** (foundation) and culminating in **Love** (complete value).',
          points: [
            '**The 9 Feelings:** 1. **Trust (*Vishwas*)** [Foundation] · 2. **Respect (*Samman*)** · 3. **Affection (*Sneha*)** · 4. **Care (*Mamta*)** · 5. **Guidance (*Vatsalya*)** · 6. **Reverence (*Shraddha*)** · 7. **Glory (*Gaurav*)** · 8. **Gratitude (*Kritagyata*)** · 9. **Love (*Prem*)** [Complete value].',
            '**Trust — THE golden distinction:** *Intention* (what one *wants* to do) vs *Competence* (what one is *able* to do). We judge **ourselves** on *intention*, yet judge **others** on *competence*! Trust = assurance that the other intends my happiness & prosperity.',
            '**Respect = Right Evaluation** (neither *over-evaluation*, *under-evaluation*, nor *otherwise-evaluation*). Disrespect arises from **differentiation** based on body (age, gender, race), physical facility (wealth, post), or beliefs (sect, religion).',
            '**Justice (*Nyaya*):** 4 steps — **Recognition** of relationship → **Fulfilment** of values → **Evaluation** → **Mutual Happiness** (*ensure from family to world family = Undivided Society!*).',
          ],
          analogy: 'If a classmate accidentally drops your glass of water, their **intention** wasn’t to ruin your notebook—only their **competence** slipped. Getting mad confuses competence with intention!',
          trap: 'Don’t confuse **Care** (nurturing the *Body*) with **Guidance** (ensuring Right Understanding in the *Self*)!',
        },
        {
          code: '3.2',
          title: 'Harmony in the Society (4 Goals & 5 Dimensions)',
          tag: 'MUST KNOW',
          summary:
            'Society is an **extension of family**. A harmonious society achieves **4 Comprehensive Human Goals** via **5 integrated societal dimensions (systems)**, expanding into **Akhand Samaj** (Undivided Society) and **Sarvabhaum Vyavastha** (Universal Human Order).',
          points: [
            '**4 Comprehensive Human Goals:** 1. **Right Understanding** (*in every individual*) → 2. **Prosperity** (*in every family*) → 3. **Fearlessness / Trust (*Abhay*)** (*in society*) → 4. **Co-existence (*Sah-astitva*)** (*in nature*).',
            '**5 Dimensions / Systems of Human Order:** 1. **Education–Right Living** (*Shiksha–Sanskar*) · 2. **Health–Self-regulation** (*Swasthya–Sanyam*) · 3. **Justice–Preservation** (*Nyaya–Suraksha*) · 4. **Production–Work** (*Utpadan–Karya*) · 5. **Exchange–Storage** (*Vinimaya–Kosh*).',
            '**10-Stage Expansion (*Sarvabhaum Vyavastha*):** Family → Family cluster → Village → Village cluster → … → Nation → **World Family** (*Vasudhaiva Kutumbakam*).',
          ],
          analogy: 'Modern society often obsesses over GDP (one-tenth of goal #2!) while neglecting Fearlessness (#3) and Nature Co-existence (#4).',
        },
      ],
      tsos: [
        {
          id: 'TSO 3a',
          statement: 'List the values in human-human relationship.',
          kind: 'THEORY',
          conceptHook: 'List all **9 established values** in exact sequence (Trust → Love) with crisp 1-line UHV definitions (and Hindi terms if remembered—examiners adore that!).',
          steps: [
            { label: 'Core 5 Values (1–5)', detail: '1. **Trust (*Vishwas*) — Foundation Value:** To be assured that the other human being intends to make me happy and prosperous.\n2. **Respect (*Samman*):** **Right evaluation** of the other (as a human being similar in purpose, program & potential—free of over/under/otherwise evaluation).\n3. **Affection (*Sneha*):** Feeling of being related to the other (accepting them as one’s relative).\n4. **Care (*Mamta*):** Feeling of responsibility & commitment for nurturing and protecting the **Body** of our relative.\n5. **Guidance (*Vatsalya*):** Feeling of responsibility & commitment for ensuring Right Understanding & Right Feeling in the **Self** of our relative.' },
            { label: 'Higher 4 Values (6–9)', detail: '6. **Reverence (*Shraddha*):** Feeling of acceptance for **excellence** in the other (understanding & living in harmony).\n7. **Glory (*Gaurav*):** Feeling of acceptance for those who have made **effort** for excellence.\n8. **Gratitude (*Kritagyata*):** Feeling of acceptance for those who have made **effort for my excellence** (parents, teachers, society).\n9. **Love (*Prem*) — Complete Value:** Feeling of being related to **all** human beings (unconditional relatedness; evolves from family to undivided world society).' },
          ],
          finalAnswer: 'The 9 feelings: **Trust, Respect, Affection, Care, Guidance, Reverence, Glory, Gratitude, and Love** (Foundation = Trust; Complete = Love).',
          tldr: 'Mnemonic: **T-R-A-C-G-R-G-G-L** (*"Trusting Respectful Adults Care Gently, Reaching Glory, Gratitude & Love"*).',
        },
        {
          id: 'TSO 3b',
          statement: 'Explain the importance of values in establishing harmonious human relationships.',
          kind: 'THEORY',
          conceptHook: 'Explain the 4 facts of relationship, how Trust (Intention vs Competence) eliminates anger/doubt, how Respect kills discrimination, and how Justice completes the loop.',
          steps: [
            { label: '1. Eliminating Doubt via Trust', detail: 'When we separate **intention** (naturally wanting mutual happiness) from **competence** (current skill/maturity), mistakes trigger *compassion and helping* rather than anger, opposition, and broken ties.' },
            { label: '2. Ending Discrimination via Respect', detail: 'Without Respect (*right evaluation*), people differentiate by wealth, caste, gender, race, or post—producing ego, depression, and social conflict. Right evaluation restores dignity and equality.' },
            { label: '3. Ensuring Justice (*Nyaya*)', detail: 'Values drive the 4-step Justice cycle: **Recognize** relationship → **Fulfill** the 9 values → **Evaluate** → **Mutual Happiness**. When mutual happiness flows consistently inside a family, there is zero friction or fear.' },
            { label: '4. Scaling from Family to World Peace', detail: 'Affection, Care, Guidance, Gratitude, and Love expand naturally beyond blood relatives into **Akhand Samaj** (Undivided Society)—reducing crime, loneliness, and war.' },
          ],
          finalAnswer: 'Values transform fragile, transactional ties into **just, mutually fulfilling, fearless relationships**—the bedrock of family and global harmony.',
          tldr: 'Trust beats **doubt/anger** · Respect beats **ego/discrimination** · Justice = Recognize + Fulfill + Evaluate → **Mutual Happiness**.',
        },
        {
          id: 'TSO 3c',
          statement: 'Explain the process to establish Harmony in the given society.',
          kind: 'APPLICATION',
          problemPrompt: 'Suppose a fast-growing city faces rising crime, polluted rivers, stressed families, and unemployment. Explain how UHV’s **4 Comprehensive Human Goals** and **5 Dimensions** establish harmony in this society.',
          conceptHook: 'Connect the 4 goals directly to the 5 societal systems and show how they scale from family to Universal Human Order.',
          steps: [
            { label: '1. Set the 4 Comprehensive Human Goals', detail: '- **Right Understanding** in every individual *(replaces stress & blind consumerism)*.\n- **Prosperity** in every family *(replaces scarcity anxiety & hoarding)*.\n- **Fearlessness (Trust)** in society *(replaces crime & communal tension)*.\n- **Co-existence** with nature *(replaces river pollution & deforestation)*.' },
            { label: '2. Activate the 5 Dimensions (Systems)', detail: '1. **Education–Right Living (*Shiksha–Sanskar*):** Embed value education + practical skills in schools/colleges → builds Right Understanding.\n2. **Health–Self-regulation (*Swasthya–Sanyam*):** Promote preventive wellness, clean food, and responsible body care → healthy citizens.\n3. **Justice–Preservation (*Nyaya–Suraksha*):** Fair, mutually fulfilling human relations + protecting natural resources (soil, rivers, air).\n4. **Production–Work (*Utpadan–Karya*):** Decide *what* to produce (only essentials, no harmful junk) and *how* (cyclic, eco-friendly processes) → jobs + zero river pollution!\n5. **Exchange–Storage (*Vinimaya–Kosh*):** Exchange for **mutual fulfilment** (not profit-maximizing exploitation); store for **protection** (not hoarding/black-marketing).' },
            { label: '3. Scale Up (10-Tier Human Order)', detail: 'Implement these 5 systems bottom-up: **Individual → Family → Family Cluster → Village/Ward → City → State → Nation → World Family (*Undivided Society*)**.' },
          ],
          finalAnswer: 'Harmony in society is built by aligning all **5 Dimensions** toward the **4 Comprehensive Human Goals**, scaling from family to Universal Human Order.',
          tldr: '4 Goals (`RU, Prosperity, Fearlessness, Co-existence`) + 5 Systems (`Education, Health, Justice-Preservation, Production, Exchange-Storage`)!',
        },
      ],
      flashcards: [
        { front: 'Which value is the **foundation value** and which is the **complete value**?', back: 'Foundation = **Trust (*Vishwas*)**; Complete = **Love (*Prem*)**.' },
        { front: 'Define **Respect** in two words.', back: '**Right evaluation**.' },
        { front: 'List the 4 Comprehensive Human Goals of society.', back: '1. Right Understanding (individual), 2. Prosperity (family), 3. Fearlessness/Trust (society), 4. Co-existence (nature).' },
        { front: 'What are the 2 guiding rules of **Production–Work**?', back: '*What* to produce: only required physical facilities. *How* to produce: **cyclic and mutually enriching** processes (never polluting/depleting).' },
      ],
      quiz: [
        {
          q: 'We usually judge ourselves on ______, and judge others on ______.',
          options: ['Competence; intention', 'Intention; competence', 'Wealth; age', 'Behavior; words'],
          correct: 1,
          explain: 'We excuse our own mistakes ("I didn’t mean to!") yet blame others’ intentions when they lack competence.',
          roast: 'Flip it! We forgive our own *intention* while judging everyone else’s *competence*!',
        },
        {
          q: 'Feeling of responsibility for nurturing the **Body** of a relative is called:',
          options: ['Guidance', 'Care', 'Glory', 'Reverence'],
          correct: 1,
          explain: '**Care** = Body; **Guidance** = Self.',
          roast: 'Care = Body; Guidance = Self!',
        },
      ],
    },

    /* ==================== UNIT 4 ==================== */
    {
      number: 4,
      code: 'Unit 4.0',
      title: 'Harmony in Nature and Existence',
      hours: 6,
      mappedCO: 'CO4',
      vibe: 'Three orders of nature already live in chill harmony; only Order #4 keeps dropping the ball.',
      concepts: [
        {
          code: '4.1',
          title: 'Harmony in Nature & Recyclability',
          tag: 'CONCEPT',
          summary:
            '**Nature** is the collection of all **units** (matter, plants, animals, humans). It is naturally **self-regulated** (*Swa-niyantrit*) and **recyclable** (*Avartansheel*)—nothing is wasted until humans without Right Understanding break the cycle!',
          points: [
            '**Interconnectedness:** Every unit participates in sustaining others (e.g. water cycle, carbon–oxygen cycle, nitrogen cycle).',
            '**Recyclability:** Every physical/chemical process loops back (dead leaves → humus → soil → new tree).',
            '**Self-regulation:** Populations balance naturally (e.g. grass ↔ deer ↔ tiger).',
          ],
          analogy: 'A forest has zero garbage trucks and zero "cleanliness drives", yet runs cleanly for millions of years. That’s recyclability + self-regulation!',
        },
        {
          code: '4.2',
          title: 'The Four Orders of Nature & Mutual Fulfilment',
          tag: 'MUST KNOW',
          summary:
            'Every unit in nature belongs to one of **4 Orders**: **Material** (*Padartha*), **Pranic/Plant/Bio** (*Prana*), **Animal** (*Jeeva*), and **Human/Knowledge** (*Gyana*).',
          points: [
            '**Order 1 — Material:** Soil, air, water, metals. Innateness: *Existence*. Activity: composition/decomposition.',
            '**Order 2 — Pranic (Plant/Bio):** Grass, trees, herbs. Innateness: *Existence + Growth*. Activity: respiration (pulsating).',
            '**Order 3 — Animal:** Body + Self (*I*). Innateness: Body = existence+growth; Self = *will to live*.',
            '**Order 4 — Human (Knowledge):** Body + Self (*I*). Innateness: Body = existence+growth; Self = *will to live with continuous happiness*. **Inheritance:** Education–Right Living (*Shiksha–Sanskar*)!',
            '**Mutual Fulfilment:** Orders 1, 2, and 3 are **already** mutually fulfilling each other! The **Human order** receives from all 3, yet without Right Understanding it pollutes & exploits them.',
          ],
          diagram: 'four-orders',
          table: {
            caption: 'The 4 Orders of Nature — Quick Exam Matrix',
            headers: ['Order', 'Units', 'Innateness (*Dharana*)', 'Inheritance (*Anushanga*)'],
            rows: [
              ['**1. Material**', 'Soil, metals, air', 'Existence', 'Constitution-based'],
              ['**2. Pranic (Bio)**', 'Plants, trees', 'Existence + Growth', 'Seed-based'],
              ['**3. Animal**', 'Birds, mammals', 'Existence+Growth (B); Will to live (S)', 'Breed-based'],
              ['**4. Human**', 'Human beings', 'Existence+Growth (B); Will to live with happiness (S)', '**Education–Sanskar based**'],
            ],
          },
          analogy: 'Orders 1, 2, and 3 are polite flatmates who wash their own dishes; Order 4 is the roommate leaving plastic in the sink until UHV kicks in.',
        },
        {
          code: '4.3',
          title: 'Existence as Co-existence in All-Pervasive Space',
          tag: 'MUST KNOW',
          summary:
            '**Existence = Units submerged in Space** (*Sah-astitva*). Units are *limited* in size and *active*; **Space (*Shunya / Vyapak*)** is *unlimited*, *all-pervasive*, and *no-activity* (transparent equilibrium energy).',
          points: [
            '**Three consequences of being submerged in Space:** (1) Every unit is **energized** in space, (2) **self-organized** in space, and (3) **recognizes its relationship & fulfills** it with other units!',
            '**Two kinds of Units:** **Material** (temporary, cyclic transformation — atom → molecule → body) and **Consciousness / Self** (continuous, knowing/assuming/recognizing/fulfilling).',
            '**Not just "struggle for survival":** Existence is fundamentally **co-existence**, NOT chaos or war of all against all!',
          ],
          analogy: 'Imagine fish swimming in an infinite ocean: fish = limited active **units**; ocean = all-pervasive **space** touching, supporting, and connecting every single fish equally.',
        },
        {
          code: '4.4',
          title: 'Holistic Perception of Harmony at All Levels',
          tag: 'CONCEPT',
          summary:
            'Seeing the entire universe as **one interconnected co-existence**—from sub-atomic particles → human Self → family → undivided society → 4 orders of nature → all-pervasive space.',
          points: [
            'Removes the illusion of isolation ("me vs world").',
            'Reveals human beings’ **natural characteristic (*Swabhava*)**: *Perseverance (Dhirata), Bravery (Virata), Generosity (Udarata), Kindness (Daya), Beneficence (Kripa), Compassion (Karuna)*.',
            'Inspires living with **Mutual Happiness** (humans) and **Mutual Prosperity** (nature) at every scale.',
          ],
          analogy: 'Holistic perception is zooming out on Google Earth from your hostel bed to the entire blue marble—suddenly everything connects.',
        },
      ],
      tsos: [
        {
          id: 'TSO 4a',
          statement: 'Explain Harmony in Nature for the given situation.',
          kind: 'APPLICATION',
          problemPrompt: 'Analyze a **forest ecosystem** vs an **industrial plastic dump** to explain the principles of Harmony in Nature.',
          conceptHook: 'Apply UHV’s two laws of nature: **Recyclability** and **Self-regulation**.',
          steps: [
            { label: '1. Forest Ecosystem (In Harmony)', detail: '- **Interconnectedness:** Soil + water + sunlight nourish trees → trees produce $O_2$ & fruit → herbivores eat plants & disperse seeds → carnivores check herbivore count → dead matter decomposes back into fertile soil.\n- **Recyclability:** Zero permanent waste; matter stays in a closed cyclic loop.\n- **Self-regulation:** Neither oxygen runs out nor does one species infinitely overrun the forest.' },
            { label: '2. Plastic Dump (Disharmony)', detail: '- Non-biodegradable plastics break **recyclability** (accumulate for centuries, poison soil & waterways).\n- Toxic runoff kills aquatic life, disrupting **self-regulation** and abundance.\n- Caused solely by human production without Right Understanding.' },
            { label: '3. Restoring Harmony', detail: 'Shift human production to **cyclic, biodegradable, mutually enriching** processes—restoring both recyclability and natural self-regulation.' },
          ],
          finalAnswer: 'Harmony in nature rests on **abundance, interconnectedness, recyclability, and self-regulation**; the forest exemplifies it, while linear non-cyclic waste breaks it.',
          tldr: 'Two magic words for any nature scenario: **Recyclability** + **Self-regulation**!',
        },
        {
          id: 'TSO 4b',
          statement: 'Identify the four orders of nature with respect to mutual fulfilment.',
          kind: 'THEORY',
          conceptHook: 'Name all 4 orders, verify mutual fulfilment among Orders 1–3, and highlight the exact human-order gap (and fix!).',
          steps: [
            { label: '1. The Four Orders', detail: '1. **Material Order (*Padartha*):** Soil, water, air, metals, stones.\n2. **Pranic / Plant / Bio Order (*Prana*):** Grass, shrubs, trees.\n3. **Animal Order (*Jeeva*):** Birds, fish, mammals (Body + Self).\n4. **Human / Knowledge Order (*Gyana*):** Humans (Body + Self with potential for Right Understanding).' },
            { label: '2. Mutual Fulfilment Among Orders 1, 2 & 3', detail: '- **Material ↔ Pranic:** Soil/water provide nutrients to plants; fallen leaves/roots enrich soil & prevent erosion.\n- **Material ↔ Animal:** Water/air/soil sustain animal bodies; animal waste/remains return minerals to soil.\n- **Pranic ↔ Animal:** Plants provide food & $O_2$; animals give $CO_2$, manure, and aid pollination/seed dispersal.\n→ **Orders 1, 2, and 3 are ALREADY 100% mutually fulfilling!**' },
            { label: '3. The Human Order (Order 4)', detail: 'Orders 1, 2, and 3 **fulfill humans** (food, oxygen, materials, companionship). Without Right Understanding, humans **fail to reciprocate** (pollution, deforestation, species extinction). **With Right Understanding**, humans switch to cyclic, enriching practices—completing mutual fulfilment across all 4 orders!' },
          ],
          finalAnswer: 'Material, Pranic, and Animal orders mutually fulfill each other naturally; only the Human order must consciously adopt Right Understanding to close the loop.',
          tldr: '`1 ↔ 2 ↔ 3` = ✓ already harmonious; `4 → (1,2,3)` = currently broken, fixed by **Right Understanding**!',
        },
        {
          id: 'TSO 4c',
          statement: 'Explain Existence as Co-existence of mutually interacting units in all-pervasive space.',
          kind: 'THEORY',
          conceptHook: 'Compare Units vs Space in a crisp table and state the 3 properties of being "submerged" in space.',
          steps: [
            { label: '1. Core Formula', detail: '**Existence = Co-existence = Units submerged in Space.** (Not *units + space* sitting separately—every unit exists *inside* and *soaked in* space, like a sponge in water!)' },
            { label: '2. Units vs Space', detail: '- **Units (Nature):** Limited in size, countable, **active** (self-organized), continuously interacting with other units. Two types: *Material* (temporary, cyclic) & *Consciousness* (continuous).\n- **Space (*Shunya*):** Unlimited, all-pervasive, **no-activity**, transparent, constant equilibrium energy.' },
            { label: '3. Three Effects of Being Submerged in Space', detail: '1. **Energized:** Every unit is effortlessly active (no external battery needed!).\n2. **Self-organized:** Every unit maintains internal order (atoms form neat molecules, cells form organs).\n3. **Recognizes Relationship & Fulfills:** Every unit interacts with neighboring units in definite, orderly harmony (never blind chaos).' },
          ],
          finalAnswer: 'Existence is **ever-present Co-existence**: active, finite **units** submerged in unlimited, transparent **space**—making them energized, self-organized, and mutually fulfilling.',
          tldr: 'Memorize the 3 consequences of submersion in Space: **Energized · Self-organized · Recognizes & Fulfills relationship**.',
        },
        {
          id: 'TSO 4d',
          statement: 'Explain holistic perception of harmony at all levels of existence.',
          kind: 'THEORY',
          conceptHook: 'Walk up the full ladder of existence (Existence → Nature → Society → Family → Self) and state what happens once a human sees this whole picture.',
          steps: [
            { label: '1. The Complete Hierarchy of Co-existence', detail: '- **Level 1 — Self (Individual):** Harmony between desire, thought, and expectation; Sanyam toward Body → **Happiness & Health**.\n- **Level 2 — Family:** Recognizing & fulfilling the 9 feelings (Trust → Love) → **Mutual Happiness & Prosperity**.\n- **Level 3 — Society:** 4 Human Goals + 5 Dimensions → **Fearlessness (Undivided Society)**.\n- **Level 4 — Nature:** Mutual fulfilment across all 4 orders (Material, Pranic, Animal, Human) → **Eco-balance & Mutual Prosperity**.\n- **Level 5 — Existence:** Units submerged in all-pervasive space → **Co-existence (*Sah-astitva*)**.' },
            { label: '2. Evolution & Development Order', detail: 'Material units combine (atoms → cells → bodies) and coexist with conscious units (Self). In humans, **awakening** culminates in *Realization* (of Co-existence), *Understanding* (of Harmony in Nature), and *Contemplation* (of participation in the larger order).' },
            { label: '3. Practical Impact', detail: 'Realizing harmony at every level shifts human conduct from **exploitation & struggle** to **universal love, ethical living, and sustainable engineering**.' },
          ],
          finalAnswer: 'Holistic perception unites all levels—Self, Family, Society, Nature, and Existence—under one principle: **Co-existence**, motivating effortless harmony and ethical action.',
          tldr: 'Zoom out cleanly: `Self → Family → Society → Nature (4 Orders) → Existence (Units in Space)`!',
        },
      ],
      flashcards: [
        { front: 'How is inheritance (*Anushanga*) passed down in the 4th (Human) order?', back: 'Via **Education and Right Living (*Shiksha–Sanskar*)** (not seed, constitution, or breed!).' },
        { front: 'What are the 3 characteristics of units submerged in Space?', back: '**Energized**, **Self-organized**, and **Recognizing & fulfilling relationships**.' },
        { front: 'What are the 2 fundamental types of Units in Nature?', back: '**Material** units (temporary, cyclic) and **Consciousness/Self** units (continuous).' },
      ],
      quiz: [
        {
          q: 'Which of the following is the innateness (*Dharana*) of the **Pranic (Plant)** order?',
          options: ['Existence only', 'Existence + Growth', 'Will to live', 'Will to live with continuous happiness'],
          correct: 1,
          explain: 'Material = Existence; Pranic = Existence + Growth; Animal = + will to live; Human = + will to live with happiness.',
          roast: 'Plants exist AND grow—that’s the extra rung above rocks!',
        },
        {
          q: 'In UHV, Space (*Shunya*) is described as:',
          options: ['Limited and active', 'Unlimited and no-activity', 'Limited and no-activity', 'Unlimited and constantly colliding'],
          correct: 1,
          explain: 'Units are limited & active; Space is unlimited, all-pervasive, transparent, and has no activity.',
          roast: 'Flip it: Units are active/finite; Space is unlimited/no-activity!',
        },
      ],
    },

    /* ==================== UNIT 5 ==================== */
    {
      number: 5,
      code: 'Unit 5.0',
      title: 'Implications of Holistic Understanding on Professional Ethics',
      hours: 7,
      mappedCO: 'CO5',
      vibe: 'How to be an ethical engineer who actually sleeps well at night.',
      concepts: [
        {
          code: '5.1',
          title: 'Natural Acceptance of Human Values',
          tag: 'CONCEPT',
          summary:
            'Human values aren’t invented by committees—they are **naturally acceptable to every human being** once we understand harmony across all 4 levels.',
          points: [
            '**Innate & Universal:** Respect, trust, honesty, and non-exploitation feel universally right regardless of nationality, time, or culture.',
            '**Categorization of Human Values (30-value summary):** Universal values (Self/Nature), Human-relationship values (9 feelings), and Policy/Character values (Righteousness, wealth, compassion).',
            '**Holistic values lead directly to Ethical Conduct**—you don’t need a CCTV camera watching you to do the right thing!',
          ],
          analogy: 'You don’t need a law forcing you to want clean air or honest friends—your natural acceptance already votes YES.',
        },
        {
          code: '5.2',
          title: 'Definitiveness of Ethical Human Conduct',
          tag: 'MUST KNOW',
          summary:
            'When someone lives with Right Understanding, their conduct is **definite** (not vague, situational, or "depends on my mood!"). UHV defines **Ethical Human Conduct** via **three exact components**: **Values (*Mulya*)**, **Policy (*Niti*)**, and **Character (*Charitra*)**.',
          points: [
            '**1. Values (*Mulya*):** Competence to live in accordance with the universal human values (participation in the larger order—Self to Existence).',
            '**2. Policy (*Niti*):** Decision/plan for the **enrichment, protection, and right utilization** of resources (*Self/Mind, Body, and Wealth*). Sub-types: **Economic Policy** (*Artha-niti*), **Political Policy** (*Rajya-niti*), **Policy for Universal Human Order** (*Dharma-niti*).',
            '**3. Character (*Charitra*):** Definitiveness of behavior, work, and participation—expressed as **(a) Chastity in conjugal relationship** (*Swa-nari/Swa-purush*), **(b) Rightfully earned wealth** (*Swa-dhan*), and **(c) Kindness in behavior & work** (*Dayapurna karya-vyavahar*).',
          ],
          analogy: 'Think of **Values** as your compass, **Policy** as your route plan, and **Character** as actually driving inside the lane.',
        },
        {
          code: '5.3',
          title: 'Humanistic Education, Constitution & Universal Order',
          tag: 'EXAM FAV',
          summary:
            'Right Understanding provides the **universal, secular, non-arbitrary foundation** for rewriting how we educate, govern, and organize civilization.',
          points: [
            '**Humanistic Education (*Manaviya Shiksha*):** Inculcates Right Understanding + Ethical Conduct + Eco-friendly Skills (not merely job-factory training!).',
            '**Humanistic Constitution (*Manaviya Samvidhan*):** Clear framework protecting **all** humans (and nature) from family to world family—promoting justice, preservation, and Universal Human Order.',
            '**Humanistic Universal Order (*Manaviya Vyavastha*):** Whole-system harmony aligning the 5 dimensions (Education, Health, Justice-Preservation, Production, Exchange) across 10 tiers.',
          ],
          analogy: 'Education writes the firmware, Constitution sets the protocols, and Universal Order is the bug-free running network.',
        },
        {
          code: '5.4',
          title: 'Competence in Professional Ethics',
          tag: 'MUST KNOW',
          summary:
            'A **profession** is simply participating in the larger human order in pursuit of the 4 comprehensive human goals. **Professional ethics** = *augmenting universal human order through right understanding + skill*—NOT just dodging lawsuits!',
          points: [
            '**6 Marks of Competence in Professional Ethics:** 1. Clarity about the 4 comprehensive human goals · 2. Confidence in oneself (and harmony of existence) · 3. Mutually fulfilling behavior · 4. Mutually enriching work with nature · 5. **Holistic assessment of technology & systems** (people-friendly + eco-friendly) · 6. Understanding of one’s complementary role in society.',
            '**4 Criteria for Holistic Technologies & Production Systems:** (1) Cater to *real* human needs, (2) Compatible with natural systems & **cyclic**, (3) Safe, user-friendly, conducive to health, (4) Renewable energy/local resources, low-cost, enhancing human skill.',
            '**Current unethical issues:** Corruption, tax evasion, misleading ads, planned obsolescence, data-privacy abuse, toxic dumping—and why mere rules/fines/CCTV fail without **Right Understanding**!',
          ],
          analogy: 'Adding dark patterns or fake "Only 1 left!" popups shows great *technical* competence and zero *ethical* competence.',
        },
        {
          code: '5.5',
          title: 'Strategy for Transition to Universal Human Order',
          tag: 'EXAM FAV',
          summary:
            'How do we realistically get from today’s messy world to a Universal Human Order? Step by step—at **both** the **Individual level** and the **Society level**.',
          points: [
            '**At Individual Level:** Start self-exploration → live in harmony in Self/Body/Family → practice **ethical consumption** (only what’s needed) → build professional competence → join/promote socially & ecologically responsible work (**people-friendly & eco-friendly technologies**).',
            '**At Society Level:** Reform **education** (embed UHV + holistic engineering) → run **people’s mass awareness** & dialogue forums → create **model eco-villages, organic/cyclic production hubs, and community-based healthcare/justice** → design ethical management & production models (e.g. clean energy, waste-to-wealth, fair cooperatives).',
          ],
          analogy: 'You don’t refactor a giant legacy codebase by deleting the repo overnight—you ship clean modules (yourself & your team) until the whole architecture transforms.',
        },
      ],
      tsos: [
        {
          id: 'TSO 5a',
          statement: 'Explain the natural acceptance of human values.',
          kind: 'THEORY',
          conceptHook: 'Show how Natural Acceptance serves as the universal, innate, invariant anchor for human values—contrasting it with changing social preconditioning.',
          steps: [
            { label: '1. What is Natural Acceptance?', detail: 'An innate, built-in faculty inside every human Self that effortlessly accepts harmony, respect, trust, and well-being—and rejects opposition, disrespect, and exploitation.' },
            { label: '2. Key Properties', detail: '- **Does not change with time** (trust was valued 1,000 years ago and still is today).\n- **Does not depend on place** (same in Bihar, Berlin, or Tokyo).\n- **Does not depend on our past beliefs/preconditioning** (even a thief hates being stolen from!).\n- **Constantly present within us** and **same for all** human beings.' },
            { label: '3. Implication for Values', detail: 'Because human values spring from Natural Acceptance, they are **self-verifying, universal, and non-sectarian**—forming the basis of definite ethical human conduct without needing external coercion.' },
          ],
          finalAnswer: 'Human values are universally, invariantly rooted in every human’s **Natural Acceptance**—independent of time, place, or shifting beliefs.',
          tldr: 'Proof in 6 words: *Even a liar dislikes being lied to!*',
        },
        {
          id: 'TSO 5b',
          statement: 'Explain Definitiveness of Ethical Human Conduct.',
          kind: 'THEORY',
          conceptHook: 'Present the exact 3-pillar framework: **Values (*Mulya*) + Policy (*Niti*) + Character (*Charitra*)**.',
          steps: [
            { label: '1. Why "Definite"?', detail: 'With Right Understanding, ethical conduct isn’t subjective guesswork—it is the same, definite way of living in harmony across all humans, expressed through three interlocking pillars.' },
            { label: '2. Pillar 1 — Values (*Mulya*)', detail: 'Competence of living in accordance with universal human values (relationship values, contemplation/understanding/realization values, utility & artistic values).' },
            { label: '3. Pillar 2 — Policy (*Niti*)', detail: 'Plan for **enrichment, protection, and right utilization** of resources (*Self/Body/Wealth*), covering:\n- **Economic Policy** (*Artha-niti*): enrichment of resources.\n- **Political Policy** (*Rajya-niti*): protection of resources.\n- **Policy for Universal Human Order** (*Dharma-niti*): right utilization.' },
            { label: '4. Pillar 3 — Character (*Charitra*)', detail: 'Definitiveness of working and behavior:\n- **Rightfully acquired wealth** (*Swa-dhan* — through honest production, never theft/exploitation).\n- **Chastity in conjugal relationship** (*Swa-nari / Swa-purush*).\n- **Kindness in work and behavior** (*Dayapurna karya-vyavahar* — zero violence/harm to humans or nature).' },
          ],
          finalAnswer: 'Definite Ethical Human Conduct = **Values (*Mulya*) + Policy (*Niti*) + Character (*Charitra*)**.',
          tldr: 'Lock in the trio: **V-P-C** (**Values**, **Policy** [Artha/Rajya/Dharma], **Character** [Swa-dhan, Chastity, Kindness])!',
        },
        {
          id: 'TSO 5c',
          statement: 'Explain the basis for Humanistic Education, Humanistic Constitution and Humanistic Universal Order.',
          kind: 'THEORY',
          conceptHook: 'Trace the chain: `Holistic Understanding → Definite Ethical Conduct → Education → Constitution → Universal Human Order`.',
          steps: [
            { label: '1. The Common Basis', detail: 'Holistic understanding of **co-existence** and **definitiveness of ethical human conduct** gives a single, universal, verifiable foundation—free from sectarianism, greed, or trial-and-error ideologies.' },
            { label: '2. Humanistic Education', detail: 'Aims at developing **Right Understanding, Right Feeling, and Holistic Competence**—so graduates become responsible, happy, prosperous contributors rather than stressed job-seekers.' },
            { label: '3. Humanistic Constitution', detail: 'Translates human values & the 4 comprehensive goals into clear, written, universal guidelines ensuring **justice, protection of rights, preservation of nature, and fearless participation** for every citizen.' },
            { label: '4. Humanistic Universal Order', detail: 'Operationalizes the 5 dimensions (Education, Health, Justice-Preservation, Production, Exchange) across 10 self-organized tiers—from family to **World Family (*Akhand Samaj*)**.' },
          ],
          finalAnswer: 'Right Understanding anchors **Humanistic Education** (inculcation), **Humanistic Constitution** (policy/framework), and **Universal Human Order** (harmonious global living).',
          tldr: 'Chain: `Right Understanding → Education (learns it) → Constitution (protects it) → Universal Order (lives it)`.',
        },
        {
          id: 'TSO 5d',
          statement: 'Explain competence in professional ethics and strategies for transition towards a Universal Human Order at individual and society levels.',
          kind: 'APPLICATION',
          conceptHook: 'Cover both halves: (A) the 6 dimensions of professional ethics competence + holistic tech criteria, and (B) concrete transition steps at Individual and Society levels.',
          steps: [
            { label: 'Part A: Competence in Professional Ethics', detail: '1. Clarity about the **4 comprehensive human goals**.\n2. Confidence in oneself (via self-exploration).\n3. Mutually fulfilling **behavior** with colleagues/clients (honesty, fairness, no corruption).\n4. Mutually enriching **work** with nature.\n5. Designing/choosing **holistic technologies & management** (**people-friendly + eco-friendly**: cyclic, renewable, safe, meets real needs, local empowerment).\n6. Recognizing one’s complementary role in society *(e.g. an engineer building secure, low-power, accessible systems instead of exploitative dark patterns)*.' },
            { label: 'Part B1: Transition at Individual Level', detail: '- Begin honest **self-exploration** and live with `1→2→3` priority.\n- Promote harmony & mutual fulfilment inside one’s own family.\n- Adopt **sustainable, restrained consumption** (cut waste & mindless hoarding).\n- Sharpen ethical technical skills; refuse unethical workplace practices; participate in community welfare & green initiatives.' },
            { label: 'Part B2: Transition at Society Level', detail: '- **Mass awareness & humanistic education** in schools, colleges, and workplaces.\n- Develop **socially & ecologically responsible institutions** (renewable energy, organic farming, zero-waste manufacturing, fair cooperatives).\n- Build **holistic model communities** demonstrating mutual happiness, preventive healthcare, and local self-reliance.\n- Align **laws, governance, and corporate policies** with cyclic production and fair exchange.' },
          ],
          finalAnswer: 'Ethical engineers pair holistic competence (people- + eco-friendly tech) with phased transition—starting from personal self-exploration and scaling into humanistic education, cyclic industry, and model communities.',
          tldr: 'Two magic adjectives for holistic tech: **People-friendly & Eco-friendly**! Transition = **Individual** (self, family, consumption, work) + **Society** (education, models, cyclic industry, policy).',
        },
      ],
      flashcards: [
        { front: 'What are the 3 components of **Definite Ethical Human Conduct**?', back: '**Values (*Mulya*)**, **Policy (*Niti*)**, and **Character (*Charitra*)**.' },
        { front: 'Name the 3 sub-types of Policy (*Niti*).', back: '**Economic** (enrichment), **Political** (protection), and **Policy for Universal Human Order / Dharma-niti** (right utilization).' },
        { front: 'What are the 2 umbrella criteria for **holistic technology**?', back: '**People-friendly** (safe, meets real needs, healthy) and **Eco-friendly** (cyclic, renewable, mutually enriching).' },
      ],
      quiz: [
        {
          q: 'Which of these is **NOT** one of the 3 pillars of Definite Ethical Human Conduct?',
          options: ['Values (Mulya)', 'Policy (Niti)', 'Character (Charitra)', 'Profit (Labh)'],
          correct: 3,
          explain: 'Ethical conduct rests on Values, Policy, and Character—not profit maximization.',
          roast: 'Profit slipped in from the SSDD syllabus!',
        },
        {
          q: 'Why do laws, fines, and CCTV alone fail to eradicate unethical practices?',
          options: [
            'Cameras cost too much',
            'Without Right Understanding, people just find smarter loopholes',
            'Laws are never written',
            'Engineers dislike rules',
          ],
          correct: 1,
          explain: 'External fear cannot permanently replace internal Right Understanding and human consciousness.',
          roast: 'Rules police the symptoms; Right Understanding fixes the root cause!',
        },
      ],
    },
  ],
}
