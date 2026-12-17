import React, { useMemo } from 'react'
import katex from 'katex'
import type { FormulaItem, TableBlock } from '../data/types'
import { Copy, Check } from 'lucide-react'
import { sfx } from '../lib/sound'

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    })
  } catch {
    return tex
  }
}

export function MathBlock({ expr, className = '' }: { expr: string; className?: string }) {
  const html = useMemo(() => renderKatex(expr, true), [expr])
  return <div className={`overflow-x-auto ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}

export function MathInline({ expr }: { expr: string }) {
  const html = useMemo(() => renderKatex(expr, false), [expr])
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

// Parse inline math $...$ and `code` inside bold/italic spans
function parseMathAndPlain(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const re = /(`[^`\n]+?`|\$(?:[^$\n]+?)\$)/g
  let last = 0
  let m: RegExpExecArray | null
  let idx = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(<React.Fragment key={`${keyPrefix}-p-${idx++}`}>{text.slice(last, m.index)}</React.Fragment>)
    const tok = m[0]
    if (tok.startsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="font-code text-[0.88em] px-1 py-0.5 bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-ink)]/40"
        >
          {tok.slice(1, -1)}
        </code>
      )
    } else {
      nodes.push(<MathInline key={`${keyPrefix}-m-${idx++}`} expr={tok.slice(1, -1)} />)
    }
    last = m.index + tok.length
  }
  if (last < text.length) nodes.push(<React.Fragment key={`${keyPrefix}-e-${idx++}`}>{text.slice(last)}</React.Fragment>)
  return nodes
}

// Parse a single line / text segment without block $$...$$:
// handles `code`, **bold** (including math inside), *italic* (including math inside), and $math$.
function parseInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const tokenRegex = /(`[^`\n]+?`|\*\*(?:`[^`\n]+?`|\$[^$\n]+?\$|[^*\n`$`]|\*(?!\*))+?\*\*|\$(?:[^$\n]+?)\$|\*(?!\s)(?:`[^`\n]+?`|\$[^$\n]+?\$|[^*\n`$])+?(?<!\s)\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let idx = 0

  while ((m = tokenRegex.exec(text)) !== null) {
    if (m.index > last) {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${idx++}`}>{text.slice(last, m.index)}</React.Fragment>)
    }
    const tok = m[0]
    if (tok.startsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="font-code text-[0.88em] px-1.5 py-0.5 bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-ink)]/40"
        >
          {tok.slice(1, -1)}
        </code>
      )
    } else if (tok.startsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-bold text-current">
          {parseMathAndPlain(tok.slice(2, -2), `${keyPrefix}-bi-${idx}`)}
        </strong>
      )
    } else if (tok.startsWith('$')) {
      nodes.push(<MathInline key={`${keyPrefix}-m-${idx++}`} expr={tok.slice(1, -1)} />)
    } else if (tok.startsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic">
          {parseMathAndPlain(tok.slice(1, -1), `${keyPrefix}-ii-${idx}`)}
        </em>
      )
    }
    last = m.index + tok.length
  }
  if (last < text.length) {
    nodes.push(<React.Fragment key={`${keyPrefix}-e-${idx++}`}>{text.slice(last)}</React.Fragment>)
  }
  return nodes
}

export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const parts = useMemo(() => {
    const segments: { type: 'text' | 'block'; value: string }[] = []
    const blockRegex = /\$\$([\s\S]+?)\$\$/g
    let last = 0
    let m: RegExpExecArray | null
    while ((m = blockRegex.exec(text)) !== null) {
      if (m.index > last) {
        segments.push({ type: 'text', value: text.slice(last, m.index) })
      }
      segments.push({ type: 'block', value: m[1] })
      last = m.index + m[0].length
    }
    if (last < text.length) {
      segments.push({ type: 'text', value: text.slice(last) })
    }
    return segments
  }, [text])

  return (
    <span className={className}>
      {parts.map((seg, i) => {
        if (seg.type === 'block') {
          return (
            <span
              key={i}
              className="block my-2.5 px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] border-2 border-[var(--border-ink)]/70"
            >
              <MathBlock expr={seg.value} />
            </span>
          )
        }
        const lines = seg.value.split('\n')
        return (
          <React.Fragment key={i}>
            {lines.map((line, li) => (
              <React.Fragment key={li}>
                {li > 0 && <br />}
                {parseInline(line, `${i}-${li}`)}
              </React.Fragment>
            ))}
          </React.Fragment>
        )
      })}
    </span>
  )
}

export function FormulaCard({ item, accent }: { item: FormulaItem; accent: string }) {
  const [copied, setCopied] = React.useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(item.expr).catch(() => {})
    sfx.copy()
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }
  return (
    <div className="zine-card-sm rounded-lg overflow-hidden bg-[var(--bg-paper)]">
      <div
        className="flex items-center justify-between gap-2 px-3 py-1 border-b-2 border-[var(--border-ink)] text-xs font-mono-zine font-bold text-[#141414]"
        style={{ backgroundColor: accent }}
      >
        <span className="truncate">{item.label}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/80 hover:bg-white text-[#141414] border border-[#141414] cursor-pointer"
          title="Copy LaTeX"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          <span className="text-[10px]">{copied ? 'OK' : 'TeX'}</span>
        </button>
      </div>
      <div className="px-3 py-1.5">
        <MathBlock expr={item.expr} />
        {item.note && (
          <p className="text-xs text-[var(--ink-soft)] mt-1 leading-snug">
            <RichText text={item.note} />
          </p>
        )}
      </div>
    </div>
  )
}

export function DataTable({ table, accent }: { table: TableBlock; accent: string }) {
  return (
    <div className="zine-card-sm my-3 overflow-x-auto">
      {table.caption && (
        <div
          className="px-3 py-1.5 text-xs font-mono-zine font-bold uppercase tracking-wider border-b-2 border-[var(--border-ink)] text-[#141414]"
          style={{ backgroundColor: accent }}
        >
          {table.caption}
        </div>
      )}
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-[var(--bg-subtle)]">
            {table.headers.map((h, i) => (
              <th
                key={i}
                className="px-3 py-2 font-display font-bold border-b-2 border-r border-[var(--border-ink)] last:border-r-0 whitespace-nowrap"
              >
                <RichText text={h} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri} className="odd:bg-[var(--bg-paper)] even:bg-[var(--bg-canvas)]/55">
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className="px-3 py-2 border-b border-r border-[var(--border-ink)]/30 last:border-r-0 align-top leading-snug"
                >
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
