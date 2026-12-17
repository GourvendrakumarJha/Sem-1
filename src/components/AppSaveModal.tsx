import { useEffect, useRef, useState } from 'react'
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  HardDrive,
  RefreshCw,
  Save,
  Share,
  ShieldCheck,
  Smartphone,
  Upload,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react'
import { TOTAL_LABS, TOTAL_TSOS } from '../data'
import { TOTAL_UNITS } from '../data/rewards'
import { useStore } from '../lib/store'
import { applyAppUpdate, promptInstallApp, usePwa } from '../lib/pwa'
import { sfx } from '../lib/sound'

interface AppSaveModalProps {
  open: boolean
  initialTab?: 'install' | 'save'
  onClose: () => void
}

function formatSavedTime(ts: number | null): string {
  if (!ts) return 'Not saved yet — stamp a TSO to begin'
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diffSec < 10) return 'Just now'
  if (diffSec < 60) return `${diffSec}s ago`
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function AppSaveModal({ open, initialTab = 'install', onClose }: AppSaveModalProps) {
  const [tab, setTab] = useState<'install' | 'save'>(initialTab)
  const [codeInput, setCodeInput] = useState('')
  const [copied, setCopied] = useState(false)
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge')
  const [installing, setInstalling] = useState(false)
  const [locking, setLocking] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const pwa = usePwa()
  const {
    solvedTSOs,
    clearedUnits,
    signedLabs,
    xp,
    lastSavedAt,
    storageDurability,
    requestDurableStorage,
    getSaveCode,
    exportSaveJson,
    importSave,
  } = useStore()

  useEffect(() => {
    if (open) {
      setTab(pwa.isInstalled ? 'save' : initialTab)
      setStatusMsg(null)
      setCopied(false)
    }
  }, [open, initialTab, pwa.isInstalled])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const handleInstall = async () => {
    sfx.pop()
    setInstalling(true)
    try {
      const outcome = await promptInstallApp()
      if (outcome === 'accepted') {
        sfx.fanfare()
        setStatusMsg({ kind: 'ok', text: 'Installing SEM-1! to your device…' })
      } else if (outcome === 'dismissed') {
        setStatusMsg({ kind: 'err', text: 'Install dismissed — you can tap Install again anytime.' })
      }
    } finally {
      setInstalling(false)
    }
  }

  const handleCopyCode = async () => {
    try {
      const code = getSaveCode()
      await navigator.clipboard.writeText(code)
      sfx.coin()
      setCopied(true)
      setStatusMsg({ kind: 'ok', text: 'Save code copied! Paste it on another device to transfer progress.' })
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      const code = getSaveCode()
      setCodeInput(code)
      sfx.click()
      setStatusMsg({ kind: 'ok', text: 'Clipboard blocked — your save code is placed in the box below to copy manually.' })
    }
  }

  const handleDownloadJson = () => {
    const json = exportSaveJson()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const stamp = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `sem1-save-${stamp}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    sfx.coin()
    setStatusMsg({ kind: 'ok', text: `Downloaded sem1-save-${stamp}.json` })
  }

  const runImport = (raw: string, mode: 'merge' | 'replace') => {
    try {
      const res = importSave(raw, mode)
      sfx.fanfare()
      setCodeInput('')
      setStatusMsg({
        kind: 'ok',
        text:
          mode === 'merge'
            ? `Merged! Now ${res.totalTSOs} TSOs (${res.addedTSOs >= 0 ? `+${res.addedTSOs}` : res.addedTSOs}), ${res.totalUnits} units, ${res.totalLabs} labs.`
            : `Restored save! ${res.totalTSOs} TSOs, ${res.totalUnits} units, ${res.totalLabs} labs.`,
      })
    } catch (err) {
      sfx.wrong()
      setStatusMsg({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Could not read that save backup.',
      })
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      runImport(typeof reader.result === 'string' ? reader.result : '', importMode)
    }
    reader.onerror = () => {
      setStatusMsg({ kind: 'err', text: 'Failed to read that file.' })
    }
    reader.readAsText(file)
  }

  const handleLockStorage = async () => {
    sfx.click()
    setLocking(true)
    try {
      const res = await requestDurableStorage()
      if (res === 'persistent') {
        sfx.coin()
        setStatusMsg({ kind: 'ok', text: 'Persistent device storage granted! Your browser will protect this save.' })
      } else {
        setStatusMsg({
          kind: 'ok',
          text: 'Browser kept standard storage (installing the app grants stronger persistence automatically).',
        })
      }
    } finally {
      setLocking(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Install App and Save Progress"
    >
      <div
        className="zine-card w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--bg-paper)] p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b-[2.5px] border-[var(--border-ink)] pb-3">
          <div className="flex items-center gap-3">
            <img
              src="/icons/icon-192.png"
              alt="SEM-1! App Icon"
              className="h-11 w-11 border-[2.5px] border-[var(--border-ink)] shadow-[3px_3px_0_var(--shadow-ink)]"
              style={{ imageRendering: 'pixelated' }}
            />
            <div>
              <h2 className="font-poster text-xs sm:text-sm leading-tight">SEM-1! APP &amp; SAVE</h2>
              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-mono-zine font-bold">
                <span
                  className={`inline-flex items-center gap-1 border border-[var(--border-ink)] px-1.5 py-0.5 ${
                    pwa.isOnline ? 'bg-[#4DFF88] ink-on-bright' : 'bg-[#FFD426] ink-on-bright'
                  }`}
                >
                  {pwa.isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                  {pwa.isOnline ? 'ONLINE' : 'OFFLINE MODE'}
                </span>
                {pwa.offlineReady && (
                  <span className="inline-flex items-center gap-1 border border-[var(--border-ink)] bg-[#47D1FF] ink-on-bright px-1.5 py-0.5">
                    <CheckCircle2 className="h-3 w-3" /> OFFLINE CACHED
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              sfx.click()
              onClose()
            }}
            className="zine-btn bg-[var(--bg-subtle)] p-1.5"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              sfx.click()
              setTab('install')
              setStatusMsg(null)
            }}
            className={`zine-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono-zine font-bold ${
              tab === 'install' ? 'bg-[#4DFF88] ink-on-bright' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <Smartphone className="h-4 w-4" />
            {pwa.isInstalled ? 'App Installed ✓' : 'Install App'}
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click()
              setTab('save')
              setStatusMsg(null)
            }}
            className={`zine-btn inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono-zine font-bold ${
              tab === 'save' ? 'bg-[#FFE14D] ink-on-bright' : 'bg-[var(--bg-subtle)]'
            }`}
          >
            <Save className="h-4 w-4" />
            Save &amp; Backup
          </button>
        </div>

        {/* Status feedback */}
        {statusMsg && (
          <div
            className={`mt-3 border-[2px] border-[var(--border-ink)] px-3 py-2 text-xs font-medium ${
              statusMsg.kind === 'ok' ? 'bg-[#B8F229] ink-on-bright' : 'bg-[#FF4D9D] text-white'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        {pwa.updateReady && (
          <div className="mt-3 flex items-center justify-between gap-2 border-[2px] border-[var(--border-ink)] bg-[#47D1FF] ink-on-bright px-3 py-2 text-xs">
            <span className="font-bold">A newer version of SEM-1! is ready.</span>
            <button
              type="button"
              onClick={applyAppUpdate}
              className="zine-pill bg-[#FFE14D] ink-on-bright inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
            >
              <RefreshCw className="h-3 w-3" /> Update
            </button>
          </div>
        )}

        {tab === 'install' ? (
          <div className="mt-4 space-y-4">
            {pwa.isInstalled ? (
              <div className="border-[2.5px] border-[var(--border-ink)] bg-[#4DFF88]/25 p-4 text-center space-y-2">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#16a34a]" />
                <div className="font-poster text-xs">RUNNING AS INSTALLED APP!</div>
                <p className="text-xs text-[var(--ink-soft)]">
                  You’re in standalone app mode. All 5 theory courses, 133 TSOs, 45 labs &amp; the Arcade work right
                  from your home screen — even in airplane mode.
                </p>
              </div>
            ) : pwa.canInstall ? (
              <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 text-center space-y-3">
                <p className="text-sm font-medium">
                  Install <strong>SEM-1!</strong> straight onto your home screen or desktop — full-screen, offline-ready,
                  no Play Store download needed.
                </p>
                <button
                  type="button"
                  disabled={installing}
                  onClick={handleInstall}
                  className="zine-btn bg-[#4DFF88] ink-on-bright inline-flex w-full items-center justify-center gap-2 px-4 py-3 font-poster text-xs"
                >
                  <Download className="h-4 w-4" />
                  {installing ? 'OPENING PROMPT…' : 'INSTALL SEM-1! APP NOW'}
                </button>
              </div>
            ) : pwa.isIos ? (
              <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 space-y-2.5 text-xs">
                <div className="font-poster text-[11px]">INSTALL ON IPHONE / IPAD (SAFARI)</div>
                <ol className="list-decimal list-inside space-y-1.5 text-sm">
                  <li>
                    Tap the{' '}
                    <span className="inline-flex items-center gap-1 border border-[var(--border-ink)] bg-[var(--bg-paper)] px-1.5 py-0.5 text-xs font-bold">
                      <Share className="h-3 w-3" /> Share
                    </span>{' '}
                    button in Safari’s toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> in the top-right corner — done!
                  </li>
                </ol>
              </div>
            ) : (
              <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-4 space-y-2 text-xs">
                <div className="font-poster text-[11px]">INSTALL FROM YOUR BROWSER</div>
                <ul className="list-disc list-inside space-y-1.5 text-sm">
                  <li>
                    <strong>Android (Chrome):</strong> Tap the <strong>⋮</strong> menu → <strong>Add to Home screen</strong>{' '}
                    → <strong>Install</strong>.
                  </li>
                  <li>
                    <strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install</strong> icon inside the right
                    side of the address bar.
                  </li>
                  <li>
                    <strong>iPhone / iPad (Safari):</strong> Tap <strong>Share</strong> → <strong>Add to Home Screen</strong>.
                  </li>
                </ul>
                <p className="text-[11px] text-[var(--ink-soft)] pt-1">
                  If you’re viewing inside an embedded preview, open the live URL directly in your browser to see the
                  1-tap install button.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                ['100% Offline', 'All JS, CSS & KaTeX math cached'],
                ['Auto-Saves', 'Dual localStorage + IndexedDB vault'],
                ['Full-Screen', 'No browser address bar clutter'],
                ['Quick Shortcuts', 'Long-press icon for Solved / Arcade'],
              ].map(([title, desc]) => (
                <div key={title} className="border-[2px] border-[var(--border-ink)] bg-[var(--bg-paper)] p-2.5">
                  <div className="font-mono-zine font-bold text-[11px]">✓ {title}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--ink-soft)]">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* Live Auto-Save Status */}
            <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-mono-zine font-bold text-xs">
                  <ShieldCheck className="h-4 w-4 text-[#16a34a]" />
                  AUTO-SAVE ACTIVE
                </div>
                <span className="text-[11px] font-mono-zine text-[var(--ink-soft)]">
                  Saved: {formatSavedTime(lastSavedAt)}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-center font-mono-zine">
                {[
                  [`${solvedTSOs.length}/${TOTAL_TSOS}`, 'TSOs'],
                  [`${clearedUnits.length}/${TOTAL_UNITS}`, 'Units'],
                  [`${signedLabs.length}/${TOTAL_LABS}`, 'Labs'],
                  [xp.toLocaleString(), 'XP'],
                ].map(([val, lbl]) => (
                  <div key={lbl} className="border-[2px] border-[var(--border-ink)] bg-[var(--bg-paper)] py-1.5 px-1">
                    <div className="text-xs font-bold leading-tight">{val}</div>
                    <div className="text-[10px] text-[var(--ink-soft)]">{lbl}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                <span className="inline-flex items-center gap-1 text-[var(--ink-soft)]">
                  <HardDrive className="h-3.5 w-3.5" />
                  Storage:{' '}
                  <strong className="text-[var(--ink)]">
                    {storageDurability === 'persistent'
                      ? 'Protected (Persistent)'
                      : storageDurability === 'standard'
                        ? 'Standard + IndexedDB Mirror'
                        : 'Local + IndexedDB Mirror'}
                  </strong>
                </span>
                {storageDurability !== 'persistent' && (
                  <button
                    type="button"
                    disabled={locking}
                    onClick={handleLockStorage}
                    className="zine-pill bg-[var(--bg-paper)] px-2 py-0.5 text-[10px]"
                  >
                    {locking ? 'Checking…' : 'Lock Storage'}
                  </button>
                )}
              </div>
            </div>

            {/* Transfer Code */}
            <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-paper)] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono-zine font-bold text-xs">MOVE BETWEEN DEVICES (SAVE CODE)</div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="zine-pill bg-[#47D1FF] ink-on-bright inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
                >
                  {copied ? <Check className="h-3 w-3" /> : <ClipboardCopy className="h-3 w-3" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <p className="text-[11px] text-[var(--ink-soft)]">
                Copy your compact <code className="font-code">SEM1-…</code> code, send it to your phone or laptop, and
                paste it below.
              </p>
              <textarea
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                rows={2}
                placeholder="Paste SEM1-… save code here…"
                className="w-full resize-none border-[2px] border-[var(--border-ink)] bg-[var(--bg-subtle)] p-2 font-code text-[11px] focus:outline-none focus:ring-2 focus:ring-[#47D1FF]"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => runImport(codeInput, 'merge')}
                  className="zine-btn flex-1 bg-[#4DFF88] ink-on-bright px-3 py-1.5 text-xs font-mono-zine font-bold"
                >
                  Merge Progress
                </button>
                <button
                  type="button"
                  onClick={() => runImport(codeInput, 'replace')}
                  className="zine-btn bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-mono-zine font-bold"
                >
                  Replace
                </button>
              </div>
            </div>

            {/* JSON Backup File */}
            <div className="border-[2.5px] border-[var(--border-ink)] bg-[var(--bg-paper)] p-3.5 space-y-2.5">
              <div className="font-mono-zine font-bold text-xs">BACKUP FILE (.JSON)</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="zine-btn flex-1 bg-[#FFE14D] ink-on-bright inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono-zine font-bold"
                >
                  <Download className="h-3.5 w-3.5" /> Export .json
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfx.click()
                    setImportMode('merge')
                    fileInputRef.current?.click()
                  }}
                  className="zine-btn flex-1 bg-[var(--bg-subtle)] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono-zine font-bold"
                >
                  <Upload className="h-3.5 w-3.5" /> Import (Merge)
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              <p className="text-[11px] text-[var(--ink-soft)]">
                Merge keeps every solved TSO, cleared unit, lab, sticker, and best score from both devices. Want
                automatic cloud sync? Reconnect Supabase in Arena and ask to turn it on.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
