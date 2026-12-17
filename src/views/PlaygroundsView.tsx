import { useState } from 'react'
import { ArrowLeft, Wrench } from 'lucide-react'
import { PLAYGROUND_CATALOG, PlaygroundEmbed } from '../components/Playgrounds'
import type { PlaygroundId } from '../data/types'
import { sfx } from '../lib/sound'

export function PlaygroundsView({
  initialId,
  onNavigate,
}: {
  initialId?: PlaygroundId
  onNavigate: (hash: string) => void
}) {
  const [active, setActive] = useState<PlaygroundId>(initialId ?? PLAYGROUND_CATALOG[0].id)

  return (
    <div className="space-y-6 pb-16">
      <div className="zine-card ink-on-bright bg-[#38BDF8] p-6">
        <button
          type="button"
          onClick={() => { sfx.click(); onNavigate('#/') }}
          className="mb-2 inline-flex items-center gap-1 font-mono-zine text-xs font-bold underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Hub
        </button>
        <h1 className="font-poster text-xl sm:text-2xl flex items-center gap-2.5 leading-snug">
          <Wrench className="h-6 w-6 shrink-0" /> INTERACTIVE PLAYGROUNDS
        </h1>
        <p className="mt-1 text-sm font-medium">
          Drag sliders, poke logic gates, fire laser rays into fibers &amp; watch phasors spin in real time.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLAYGROUND_CATALOG.map((pg) => {
          const isOn = pg.id === active
          return (
            <button
              key={pg.id}
              type="button"
              onClick={() => { sfx.pop(); setActive(pg.id) }}
              className={`zine-card-sm p-3.5 text-left transition-transform ${
                isOn ? 'bg-[#FFD426] ink-on-bright -translate-y-0.5 shadow-[5px_5px_0_var(--shadow-ink)]' : 'bg-[var(--bg-paper)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="font-mono-zine text-[10px] font-bold uppercase opacity-75">{pg.subject}</div>
              <div className="font-display text-sm font-extrabold mt-0.5">{pg.title}</div>
              <div className="mt-0.5 text-xs opacity-80">{pg.desc}</div>
            </button>
          )
        })}
      </div>

      <div className="zine-card p-4 sm:p-6">
        <PlaygroundEmbed id={active} />
      </div>
    </div>
  )
}
