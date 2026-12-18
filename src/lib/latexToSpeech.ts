/**
 * Converts markdown + LaTeX study text into clean, natural spoken English
 * so Chai-mon reads equations aloud instead of spelling out backslashes.
 */

const GREEK: Record<string, string> = {
  alpha: 'alpha',
  beta: 'beta',
  gamma: 'gamma',
  Gamma: 'capital gamma',
  delta: 'delta',
  Delta: 'delta',
  epsilon: 'epsilon',
  varepsilon: 'epsilon',
  zeta: 'zeta',
  eta: 'eta',
  theta: 'theta',
  Theta: 'theta',
  iota: 'iota',
  kappa: 'kappa',
  lambda: 'lambda',
  Lambda: 'lambda',
  mu: 'mu',
  nu: 'nu',
  xi: 'xi',
  pi: 'pi',
  Pi: 'pi',
  rho: 'rho',
  sigma: 'sigma',
  Sigma: 'sigma',
  tau: 'tau',
  upsilon: 'upsilon',
  phi: 'phi',
  varphi: 'phi',
  Phi: 'phi',
  chi: 'chi',
  psi: 'psi',
  Psi: 'psi',
  omega: 'omega',
  Omega: 'omega',
}

function replaceBracedCommand(
  input: string,
  cmd: string,
  argCount: number,
  formatter: (...args: string[]) => string,
): string {
  const token = `\\${cmd}`
  let out = input
  let guard = 0
  while (guard++ < 40) {
    const idx = out.indexOf(token)
    if (idx === -1) break
    let pos = idx + token.length
    const args: string[] = []
    let ok = true
    for (let a = 0; a < argCount; a++) {
      while (pos < out.length && out[pos] === ' ') pos++
      if (out[pos] !== '{') {
        ok = false
        break
      }
      let depth = 0
      const start = pos + 1
      while (pos < out.length) {
        if (out[pos] === '{') depth++
        else if (out[pos] === '}') {
          depth--
          if (depth === 0) break
        }
        pos++
      }
      if (depth !== 0) {
        ok = false
        break
      }
      args.push(out.slice(start, pos))
      pos++
    }
    if (!ok) {
      out = out.slice(0, idx) + ' ' + out.slice(idx + token.length)
      continue
    }
    out = out.slice(0, idx) + ` ${formatter(...args)} ` + out.slice(pos)
  }
  return out
}

export function texToSpoken(rawTex: string): string {
  let s = rawTex.trim()

  // Strip matrix/cases environments cleanly
  s = s.replace(/\\begin\{[pbvBV]?matrix\}[\s\S]*?\\end\{[pbvBV]?matrix\}/g, ' the matrix ')
  s = s.replace(/\\begin\{cases\}/g, ' either ').replace(/\\end\{cases\}/g, ' ')
  s = s.replace(/\\begin\{aligned\}/g, ' ').replace(/\\end\{aligned\}/g, ' ')
  s = s.replace(/\\\\/g, ', ')
  s = s.replace(/&/g, ' ')

  // Structural commands
  s = replaceBracedCommand(s, 'dfrac', 2, (a, b) => `${a} over ${b}`)
  s = replaceBracedCommand(s, 'tfrac', 2, (a, b) => `${a} over ${b}`)
  s = replaceBracedCommand(s, 'frac', 2, (a, b) => `${a} over ${b}`)
  s = replaceBracedCommand(s, 'sqrt', 1, (a) => `square root of ${a}`)
  s = replaceBracedCommand(s, 'text', 1, (a) => a)
  s = replaceBracedCommand(s, 'mathrm', 1, (a) => a)
  s = replaceBracedCommand(s, 'mathbf', 1, (a) => a)
  s = replaceBracedCommand(s, 'vec', 1, (a) => `vector ${a}`)
  s = replaceBracedCommand(s, 'hat', 1, (a) => `${a} hat`)
  s = replaceBracedCommand(s, 'bar', 1, (a) => `${a} bar`)
  s = replaceBracedCommand(s, 'overline', 1, (a) => `not ${a}`)
  s = replaceBracedCommand(s, 'dot', 1, (a) => `${a} dot`)
  s = replaceBracedCommand(s, 'ddot', 1, (a) => `${a} double dot`)
  s = replaceBracedCommand(s, 'boxed', 1, (a) => a)
  s = replaceBracedCommand(s, 'mathbb', 1, (a) => a)

  // Limits, integrals, sums, operators
  s = s
    .replace(/\\left|\\right|\\,|\\;|\\:|\\!|\\quad|\\qquad|\\displaystyle/g, ' ')
    .replace(/\\lim\b/g, ' limit ')
    .replace(/\\iiint\b/g, ' triple integral ')
    .replace(/\\iint\b/g, ' double integral ')
    .replace(/\\oint\b/g, ' closed integral ')
    .replace(/\\int\b/g, ' integral ')
    .replace(/\\sum\b/g, ' sum ')
    .replace(/\\prod\b/g, ' product ')
    .replace(/\\partial\b/g, ' partial ')
    .replace(/\\nabla\b/g, ' del ')
    .replace(/\\hbar\b/g, ' h-bar ')
    .replace(/\\infty\b/g, ' infinity ')
    .replace(/\\implies\b|\\Rightarrow\b/g, ' implies ')
    .replace(/\\iff\b|\\Leftrightarrow\b/g, ' if and only if ')
    .replace(/\\to\b|\\rightarrow\b|\\longrightarrow\b/g, ' approaches ')
    .replace(/\\leftarrow\b/g, ' from ')
    .replace(/\\leftrightarrow\b/g, ' and ')
    .replace(/\\approx\b/g, ' is approximately ')
    .replace(/\\equiv\b/g, ' is equivalent to ')
    .replace(/\\propto\b/g, ' is proportional to ')
    .replace(/\\neq\b|\\ne\b/g, ' is not equal to ')
    .replace(/\\leq\b|\\le\b/g, ' is less than or equal to ')
    .replace(/\\geq\b|\\ge\b/g, ' is greater than or equal to ')
    .replace(/\\ll\b/g, ' is much less than ')
    .replace(/\\gg\b/g, ' is much greater than ')
    .replace(/\\pm\b/g, ' plus or minus ')
    .replace(/\\mp\b/g, ' minus or plus ')
    .replace(/\\times\b/g, ' times ')
    .replace(/\\cdot\b/g, ' dot ')
    .replace(/\\div\b/g, ' divided by ')
    .replace(/\\circ\b|\\degree\b/g, ' degrees ')
    .replace(/\\angle\b/g, ' angle ')
    .replace(/\\perp\b/g, ' perpendicular to ')
    .replace(/\\parallel\b/g, ' parallel to ')
    .replace(/\\in\b/g, ' in ')
    .replace(/\\forall\b/g, ' for all ')
    .replace(/\\exists\b/g, ' there exists ')
    .replace(/\\therefore\b/g, ' therefore ')
    .replace(/\\because\b/g, ' because ')
    .replace(/\\sin\b/g, ' sine ')
    .replace(/\\cos\b/g, ' cosine ')
    .replace(/\\tan\b/g, ' tan ')
    .replace(/\\cot\b/g, ' cot ')
    .replace(/\\sec\b/g, ' sec ')
    .replace(/\\csc\b/g, ' cosec ')
    .replace(/\\ln\b/g, ' natural log of ')
    .replace(/\\log\b/g, ' log of ')
    .replace(/\\exp\b/g, ' exponential of ')
    .replace(/\\det\b/g, ' determinant of ')
    .replace(/\\dots|\\ldots|\\cdots/g, ' and so on ')

  // Greek letters
  s = s.replace(/\\([A-Za-z]+)/g, (_m, name: string) => (GREEK[name] ? ` ${GREEK[name]} ` : ' '))

  // Superscripts & subscripts
  s = s
    .replace(/\^\{2\}/g, ' squared ')
    .replace(/\^\{3\}/g, ' cubed ')
    .replace(/\^\{-1\}/g, ' inverse ')
    .replace(/\^\{T\}/g, ' transpose ')
    .replace(/\^2\b/g, ' squared ')
    .replace(/\^3\b/g, ' cubed ')
    .replace(/\^\s*\{([^}]+)\}/g, ' to the power of $1 ')
    .replace(/\^\s*([A-Za-z0-9])/g, ' to the power of $1 ')
    .replace(/_\s*\{([^}]+)\}/g, ' $1 ')
    .replace(/_\s*([A-Za-z0-9])/g, ' $1 ')

  // Symbols & braces
  s = s
    .replace(/[{}]/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/=/g, ' equals ')
    .replace(/\+/g, ' plus ')
    .replace(/</g, ' less than ')
    .replace(/>/g, ' greater than ')

  return s.replace(/\s+/g, ' ').trim()
}

export function richTextToSpeech(raw: string): string {
  let s = raw
  // Block math $$...$$
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_m, tex: string) => ` ${texToSpoken(tex)} `)
  // Inline math $...$
  s = s.replace(/\$([^$\n]+?)\$/g, (_m, tex: string) => ` ${texToSpoken(tex)} `)
  // Inline code `...`
  s = s.replace(/`([^`\n]+?)`/g, '$1')
  // Bold / italic markdown
  s = s.replace(/\*\*([^*]+?)\*\*/g, '$1')
  s = s.replace(/\*([^*\n]+?)\*/g, '$1')
  // Unicode math & arrows
  s = s
    .replace(/⇒/g, ' implies ')
    .replace(/⇔/g, ' if and only if ')
    .replace(/→/g, ' to ')
    .replace(/←/g, ' from ')
    .replace(/↔/g, ' and ')
    .replace(/≈/g, ' approximately ')
    .replace(/≠/g, ' not equal to ')
    .replace(/≤/g, ' less than or equal to ')
    .replace(/≥/g, ' greater than or equal to ')
    .replace(/±/g, ' plus or minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/∞/g, ' infinity ')
    .replace(/°/g, ' degrees ')
    .replace(/Ω/g, ' ohms ')
    .replace(/μ/g, ' micro ')
    .replace(/λ/g, ' lambda ')
    .replace(/θ/g, ' theta ')
    .replace(/φ|ϕ/g, ' phi ')
    .replace(/ω/g, ' omega ')
    .replace(/π/g, ' pi ')
    .replace(/ψ/g, ' psi ')
    .replace(/Δ/g, ' delta ')
    .replace(/∑/g, ' sum ')
    .replace(/√/g, ' square root of ')
    .replace(/—|–/g, ', ')
    .replace(/\s*\n+\s*/g, '. ')
    .replace(/\s{2,}/g, ' ')
    .trim()

  return s
}

/** Splits a narration string into <= maxLen sentence chunks to prevent browser TTS stalls */
export function chunkForSpeech(text: string, maxLen = 210): string[] {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const sentences = clean.split(/(?<=[.!?])\s+/)
  const chunks: string[] = []
  for (const sent of sentences) {
    if (sent.length <= maxLen) {
      if (chunks.length > 0 && chunks[chunks.length - 1].length + sent.length + 1 <= maxLen) {
        chunks[chunks.length - 1] += ' ' + sent
      } else {
        chunks.push(sent)
      }
      continue
    }
    const parts = sent.split(/(?<=[,;:])\s+/)
    let buf = ''
    for (const p of parts) {
      if ((buf + ' ' + p).trim().length <= maxLen) {
        buf = (buf + ' ' + p).trim()
      } else {
        if (buf) chunks.push(buf)
        buf = p.slice(0, maxLen)
      }
    }
    if (buf) chunks.push(buf)
  }
  return chunks.filter(Boolean)
}

/** Extracts a short display label from the leading bold phrase or before ":" / "—" */
export function extractLeadTerm(richLine: string): { lead: string; rest: string } {
  const boldLead = richLine.match(/^\*\*([^*]{2,48}?)\*\*\s*[:—–-]?\s*(.*)$/)
  if (boldLead) {
    return { lead: boldLead[1].replace(/[:—–-]$/, '').trim(), rest: boldLead[2] || richLine }
  }
  const colonLead = richLine.match(/^([^:]{2,36}):\s+(.+)$/)
  if (colonLead) {
    return { lead: colonLead[1].trim(), rest: colonLead[2] }
  }
  return { lead: '', rest: richLine }
}
