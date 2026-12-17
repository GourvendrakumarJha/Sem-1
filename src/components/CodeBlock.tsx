import React, { useMemo, useState } from 'react'
import { Check, Copy, Terminal } from 'lucide-react'
import { sfx } from '../lib/sound'

const KEYWORDS = new Set([
  'auto', 'break', 'case', 'char', 'class', 'const', 'continue', 'default', 'delete',
  'do', 'double', 'else', 'enum', 'explicit', 'extern', 'false', 'float', 'for', 'friend',
  'goto', 'if', 'inline', 'int', 'long', 'namespace', 'new', 'nullptr', 'operator',
  'private', 'protected', 'public', 'return', 'short', 'signed', 'sizeof', 'static',
  'struct', 'switch', 'template', 'this', 'throw', 'true', 'try', 'catch', 'typedef',
  'typename', 'union', 'unsigned', 'using', 'virtual', 'void', 'while', 'bool', 'FILE',
  'NULL', 'std', 'string', 'cin', 'cout', 'endl', 'printf', 'scanf', 'override', 'size_t',
])

function highlightLine(line: string): React.ReactNode[] {
  const trimmed = line.trimStart()
  if (trimmed.startsWith('#')) {
    return [<span key="pp" className="text-[#ff85b3]">{line}</span>]
  }
  const tokens: React.ReactNode[] = []
  // Match comments, strings, chars, numbers, identifiers
  const regex = /(\/\/.*$|"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|\b\d+(\.\d+)?\b|\b[A-Za-z_]\w*\b)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) tokens.push(line.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith('//')) {
      tokens.push(<span key={k++} className="text-[#8e889b] italic">{tok}</span>)
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      tokens.push(<span key={k++} className="text-[#b8f229]">{tok}</span>)
    } else if (/^\d/.test(tok)) {
      tokens.push(<span key={k++} className="text-[#ffd426]">{tok}</span>)
    } else if (KEYWORDS.has(tok)) {
      tokens.push(<span key={k++} className="text-[#5cd6ff] font-bold">{tok}</span>)
    } else {
      tokens.push(tok)
    }
    last = m.index + tok.length
  }
  if (last < line.length) tokens.push(line.slice(last))
  return tokens
}

export function CodeBlock({
  code,
  language = 'C',
  title,
}: {
  code: string
  language?: 'C' | 'C++'
  title?: string
}) {
  const [copied, setCopied] = useState(false)
  const lines = useMemo(() => code.trim().split('\n'), [code])

  const handleCopy = () => {
    navigator.clipboard?.writeText(code.trim()).catch(() => {})
    sfx.copy()
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="zine-card-sm overflow-hidden bg-[var(--code-bg)] text-[var(--code-ink)] my-3">
      <div className="flex items-center justify-between px-3 py-2 bg-[#231b42] border-b-2 border-[var(--border-ink)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex gap-1">
            <span className="w-2.5 h-2.5 bg-[#ff4d6d] border border-[#18122b]" />
            <span className="w-2.5 h-2.5 bg-[#ffe14d] border border-[#18122b]" />
            <span className="w-2.5 h-2.5 bg-[#4dff88] border border-[#18122b]" />
          </span>
          <Terminal className="w-3.5 h-3.5 text-[#4dff88] ml-1 shrink-0" />
          <span className="font-mono-zine text-[11px] font-bold text-[#faf3e0] truncate">
            {title || (language === 'C++' ? 'main.cpp' : 'main.c')}
          </span>
          <span className="px-1.5 py-0.5 text-[10px] font-mono-zine font-bold bg-[#4dff88] text-[#18122b] border border-[#18122b]">
            {language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="zine-btn inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] bg-[#ffe14d] text-[#18122b]"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'COPIED!' : 'COPY'}
        </button>
      </div>
      <div className="overflow-x-auto p-3 text-[12.5px] leading-[1.6] font-code max-h-[480px] overflow-y-auto">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="hover:bg-white/5">
                <td className="select-none pr-3 text-right text-[#6f6a7d] w-8 align-top text-[11px]">
                  {i + 1}
                </td>
                <td className="whitespace-pre">{highlightLine(line)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
