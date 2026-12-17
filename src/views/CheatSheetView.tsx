import { useState } from 'react'
import { ArrowLeft, Printer, Zap } from 'lucide-react'
import { CHEATSHEET_GROUPS } from '../data'
import { MathBlock } from '../components/RichText'
import { sfx } from '../lib/sound'

export function CheatSheetView({ onNavigate }: { onNavigate: (hash: string) => void }) {
  const [filter, setFilter] = useState<string>('ALL')
  const visible = filter === 'ALL' ? CHEATSHEET_GROUPS : CHEATSHEET_GROUPS.filter((g) => g.code === filter)

  return (
    <div className="space-y-6 pb-16">
      <div className="zine-card ink-on-bright flex flex-wrap items-center justify-between gap-4 bg-[#FFD426] p-6">
        <div>
          <button
            type="button"
            onClick={() => { sfx.click(); onNavigate('#/') }}
            className="no-print mb-2 inline-flex items-center gap-1 font-mono-zine text-xs font-bold underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Hub
          </button>
          <h1 className="font-poster text-xl sm:text-2xl flex items-center gap-2.5 leading-snug">
            <Zap className="h-6 w-6 shrink-0" /> 3 AM EMERGENCY CHEAT SHEET
          </h1>
          <p className="mt-1 text-sm font-medium">
            Every must-memorize formula, date, port &amp; law across all 5 active theory subjects (100105 &amp; 100110 excluded). Print-ready!
          </p>
        </div>
        <button
          type="button"
          onClick={() => { sfx.pop(); window.print() }}
          className="no-print zine-btn bg-[#fffdf7] text-[#141414] inline-flex items-center gap-2 px-4 py-2.5 text-sm"
        >
          <Printer className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>

      <div className="no-print flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { sfx.tick(); setFilter('ALL') }}
          className={`zine-btn px-3 py-1.5 text-xs ${filter === 'ALL' ? 'bg-[#141414] text-[#FAF3E0]' : 'bg-[var(--bg-paper)]'}`}
        >
          All 5 Subjects
        </button>
        {CHEATSHEET_GROUPS.map((g) => (
          <button
            key={g.code}
            type="button"
            onClick={() => { sfx.tick(); setFilter(g.code) }}
            className={`zine-btn px-3 py-1.5 text-xs ${filter === g.code ? 'ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
            style={filter === g.code ? { backgroundColor: g.accent } : undefined}
          >
            {g.code} · {g.subject.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visible.map((g) => (
          <section key={g.code} className="zine-card overflow-hidden">
            <div
              className="ink-on-bright flex items-center justify-between border-b-2 border-[var(--border-ink)] px-5 py-3"
              style={{ backgroundColor: g.accent }}
            >
              <h2 className="font-poster text-xs sm:text-sm">{g.subject}</h2>
              <span className="font-mono-zine text-xs font-bold">{g.code}</span>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              {g.items.map((it) => (
                <div key={it.label} className="zine-card-sm bg-[var(--bg-subtle)] p-3.5">
                  <div className="font-display text-sm font-extrabold">{it.label}</div>
                  {it.expr && (
                    <div className="mt-1 overflow-x-auto rounded border border-[var(--border-ink)]/25 bg-[var(--bg-paper)] px-2 py-1 text-sm">
                      <MathBlock expr={it.expr} />
                    </div>
                  )}
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">{it.note}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
