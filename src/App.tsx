import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  AlertTriangle,
  CheckCircle2,
  Coffee,
  Dice5,
  Download,
  FileSpreadsheet,
  Gamepad2,
  Home,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Search,
  Sun,
  Volume2,
  VolumeX,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react'
import { LAB_MAP, THEORY_COURSES, THEORY_MAP, TOTAL_LABS, TOTAL_TSOS } from './data'
import { HomeView } from './views/HomeView'
import { TheoryView } from './views/TheoryView'
import { LabView } from './views/LabView'
import { CheatSheetView } from './views/CheatSheetView'
import { PlaygroundsView } from './views/PlaygroundsView'
import { ChaiTimer, SearchModal, SoundPopover, ToastStack } from './components/Overlays'
import { ChaiBuddy, ComicPopLayer, VibePopover } from './components/FunWidgets'
import { PartyDock, PixelEffectsLayer, UnitClearModal } from './components/FunEffects'
import { RetroBackdrop } from './components/RetroBackdrop'
import { SpinningPixelCoin } from './components/VoxelHeroWorld'
import { StoreProvider, useStore } from './lib/store'
import { sfx } from './lib/sound'
import { usePwa } from './lib/pwa'

const ArcadeView = lazy(() => import('./views/ArcadeView'))
const SolvedTSOsView = lazy(() => import('./views/SolvedTSOsView'))
const AppSaveModal = lazy(() => import('./components/AppSaveModal'))

type Route =
  | { kind: 'home' }
  | { kind: 'course'; code: string; unit: number; tsoId?: string }
  | { kind: 'lab'; code: string; expId?: string }
  | { kind: 'cheatsheet' }
  | { kind: 'playgrounds' }
  | { kind: 'arcade'; tab?: 'viva' | 'binary' | 'chaos' | 'stickers' | 'synth' }
  | { kind: 'solved'; tab: 'tsos' | 'rewards' }

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']

function parseHash(raw: string): Route {
  const clean = raw.replace(/^#\/?/, '').trim()
  if (!clean) return { kind: 'home' }
  const parts = clean.split('/')
  if (parts[0] === 'cheatsheet') return { kind: 'cheatsheet' }
  if (parts[0] === 'playgrounds') return { kind: 'playgrounds' }
  if (parts[0] === 'solved') return { kind: 'solved', tab: parts[1] === 'rewards' ? 'rewards' : 'tsos' }
  if (parts[0] === 'rewards') return { kind: 'solved', tab: 'rewards' }
  if (parts[0] === 'arcade') {
    const t = parts[1]
    const tab = t === 'binary' || t === 'chaos' || t === 'stickers' || t === 'synth' ? t : 'viva'
    return { kind: 'arcade', tab }
  }
  if (parts[0] === 'course' && parts[1] && THEORY_MAP[parts[1]]) {
    const unit = parts[2]?.startsWith('u') ? Number(parts[2].slice(1)) || 1 : 1
    const tsoId = parts[3] === 'tso' && parts[4] ? decodeURIComponent(parts.slice(4).join('/')) : undefined
    return { kind: 'course', code: parts[1], unit, tsoId }
  }
  if (parts[0] === 'lab' && parts[1] && LAB_MAP[parts[1]]) {
    return { kind: 'lab', code: parts[1], expId: parts[2] }
  }
  return { kind: 'home' }
}

function AppShell() {
  const [hash, setHash] = useState(() => window.location.hash || '#/')
  const [searchOpen, setSearchOpen] = useState(false)
  const [timerOpen, setTimerOpen] = useState(false)
  const [soundOpen, setSoundOpen] = useState(false)
  const [vibeOpen, setVibeOpen] = useState(false)
  const [appModal, setAppModal] = useState<{ open: boolean; tab: 'install' | 'save' }>({ open: false, tab: 'install' })
  const [confirmReset, setConfirmReset] = useState(false)
  const konamiBufRef = useRef<string[]>([])
  const pwa = usePwa()

  const {
    darkMode,
    setDarkMode,
    muted,
    solvedTSOs,
    signedLabs,
    isTSOSolved,
    resetProgress,
    panicMode,
    setPanicMode,
    powMode,
    crtScanlines,
    xp,
    lastSavedAt,
    unlockSticker,
    pushToast,
    pokeBuddy,
  } = useStore()

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        sfx.pop()
        setSearchOpen((o) => !o)
        return
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === '/' && !searchOpen) {
        e.preventDefault()
        sfx.pop()
        setSearchOpen(true)
        return
      }
      // Secret Konami Code easter egg
      const buf = [...konamiBufRef.current, e.key.toLowerCase()].slice(-KONAMI.length)
      konamiBufRef.current = buf
      if (buf.length === KONAMI.length && buf.every((k, i) => k === KONAMI[i])) {
        konamiBufRef.current = []
        sfx.fanfare()
        confetti({ particleCount: 140, spread: 100, origin: { y: 0.55 }, colors: ['#FFD426', '#FF4D9D', '#B8F229', '#38BDF8'] })
        unlockSticker('konami')
        pushToast('10 CGPA CHEAT ACTIVATED!', 'Nice try — the exam controller still checks your attendance.', '#FDE047')
        pokeBuddy('hyped', 'WHOA!! Secret gamer spotted!!')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen, unlockSticker, pushToast, pokeBuddy])

  const navigate = useCallback((nextHash: string) => {
    const normalized = nextHash.startsWith('#') ? nextHash : `#${nextHash}`
    const prevKind = parseHash(window.location.hash || '#/').kind
    const nextKind = parseHash(normalized).kind
    if (window.location.hash !== normalized) {
      window.location.hash = normalized
    }
    setHash(normalized)
    if (!normalized.includes('/tso/') && !(prevKind === 'solved' && nextKind === 'solved')) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const jumpRandomUnsolved = () => {
    const pool: string[] = []
    for (const c of THEORY_COURSES) {
      for (const u of c.units) {
        for (const t of u.tsos) {
          if (!isTSOSolved(c.code, t.id)) {
            pool.push(`#/course/${c.code}/u${u.number}/tso/${encodeURIComponent(t.id)}`)
          }
        }
      }
    }
    if (pool.length === 0) {
      sfx.fanfare()
      pushToast('NOTHING LEFT TO PANIC ABOUT!', 'You already stamped all 133 TSOs!! Go take a nap.', '#2CE6B8')
      setPanicMode(false)
      return
    }
    sfx.siren()
    navigate(pool[Math.floor(Math.random() * pool.length)])
  }

  const route = parseHash(hash)

  return (
    <MotionConfig reducedMotion="user">
      <RetroBackdrop />
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* 3 AM PANIC MODE CAUTION BANNER */}
        <AnimatePresence>
          {panicMode && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="no-print overflow-hidden border-b-[2.5px] border-[#141414]"
            >
              <div className="caution-tape h-2.5 w-full" />
              <div className="bg-[#FF3B30] text-white px-4 py-2">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs">
  <div className="flex items-center gap-2 font-poster text-[10px] sm:text-xs tracking-wide">
                    <AlertTriangle className="h-4 w-4 shrink-0 animate-bounce" />
                    <span>3 AM PANIC MODE ACTIVE — {TOTAL_TSOS - solvedTSOs.length} UNSOLVED TSOs REMAINING!</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={jumpRandomUnsolved}
                      className="zine-pill bg-[#FFD426] text-[#141414] border-[#141414] inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px]"
                    >
                      <Dice5 className="h-3.5 w-3.5" /> Feed Me Unsolved TSO!
                    </button>
                    <button
                      type="button"
                      onClick={() => { sfx.click(); setPanicMode(false) }}
                      className="rounded p-0.5 hover:bg-black/20"
                      aria-label="Exit panic mode"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STICKY 3D 8-BIT HUD NAVBAR */}
        <header className="no-print sticky top-0 z-30 border-b-[3px] border-[var(--border-ink)] bg-[var(--bg-paper)] pt-[env(safe-area-inset-top)] shadow-[0_4px_0_var(--extrude-2),0_7px_0_var(--shadow-ink)]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => { sfx.click(); navigate('#/') }}
                className="flex items-center gap-2 text-left group"
              >
                <span className="zine-pill ink-on-bright bg-[#FFE14D] px-2.5 py-1.5 font-poster text-[11px] sm:text-xs group-hover:-translate-y-0.5 transition-transform">
                  SEM-1!
                </span>
                <span className="hidden font-display text-xs font-bold sm:inline">
                  8-BIT QUEST
                </span>
              </button>
              <button
                type="button"
                onClick={() => { sfx.coin(); navigate('#/rewards') }}
                className="hidden xl:inline-flex items-center gap-1.5 zine-pill bg-[var(--bg-subtle)] px-2.5 py-1 text-[10px]"
                title="Total XP & Unit Rewards"
              >
                <SpinningPixelCoin />
                <span>{xp.toLocaleString()} XP</span>
              </button>
            </div>

            <nav className="hidden items-center gap-1.5 lg:gap-2 md:flex">
              <button
                type="button"
                onClick={() => { sfx.pop(); navigate('#/solved') }}
                className={`zine-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs ${
                  route.kind === 'solved' ? 'bg-[#4DFF88] ink-on-bright' : 'bg-[var(--bg-paper)]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Solved ({solvedTSOs.length})
              </button>
              <button
                type="button"
                onClick={() => { sfx.click(); navigate('#/playgrounds') }}
                className={`zine-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs ${
                  route.kind === 'playgrounds' ? 'bg-[#38BDF8] ink-on-bright' : 'bg-[var(--bg-paper)]'
                }`}
              >
                <Wrench className="h-3.5 w-3.5" /> Playgrounds
              </button>
              <button
                type="button"
                onClick={() => { sfx.pop(); navigate('#/arcade') }}
                className={`zine-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs ${
                  route.kind === 'arcade' ? 'bg-[#FF4D9D] ink-on-bright' : 'bg-[var(--bg-paper)]'
                }`}
              >
                <Gamepad2 className="h-3.5 w-3.5" /> Arcade
              </button>
              <button
                type="button"
                onClick={() => { sfx.click(); navigate('#/cheatsheet') }}
                className={`zine-pill inline-flex items-center gap-1 px-2.5 py-1 text-xs ${
                  route.kind === 'cheatsheet' ? 'bg-[#FFD426] ink-on-bright' : 'bg-[var(--bg-paper)]'
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> Cheat Sheet
              </button>
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => { sfx.pop(); setSearchOpen(true) }}
                className="zine-btn bg-[var(--bg-paper)] inline-flex items-center gap-2 px-2.5 py-1.5 text-xs"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline text-[var(--ink-soft)]">Search…</span>
                <kbd className="hidden rounded border border-[var(--border-ink)]/40 bg-[var(--bg-subtle)] px-1 text-[10px] font-mono-zine sm:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => { sfx.toggle(!timerOpen); setTimerOpen((t) => !t) }}
                className={`zine-btn p-1.5 ${timerOpen ? 'bg-[#FF6B2B] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
                aria-label="Toggle Chai-odoro timer"
                title="Chai-odoro Timer"
              >
                <Coffee className="h-4 w-4" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => { sfx.click(); setVibeOpen((v) => !v); setSoundOpen(false) }}
                  className={`zine-btn p-1.5 ${powMode || panicMode ? 'bg-[#FF4D9D] ink-on-bright' : crtScanlines ? 'bg-[#47D1FF] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
                  aria-label="Zine vibes, paper stock and fun toggles"
                  title="Vibes, POW! Mode & Panic"
                >
                  <Palette className="h-4 w-4" />
                </button>
                <VibePopover open={vibeOpen} onClose={() => setVibeOpen(false)} />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => { sfx.click(); setSoundOpen((s) => !s); setVibeOpen(false) }}
                  className={`zine-btn p-1.5 ${!muted ? 'bg-[#B8F229] ink-on-bright' : 'bg-[var(--bg-paper)]'}`}
                  aria-label="Sound effects settings"
                  title="Sound FX Deck"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <SoundPopover open={soundOpen} onClose={() => setSoundOpen(false)} />
              </div>

              <button
                type="button"
                onClick={() => { sfx.pop(); setAppModal({ open: true, tab: pwa.isInstalled ? 'save' : 'install' }) }}
                className={`zine-btn inline-flex items-center gap-1.5 px-2 py-1.5 text-xs ${
                  !pwa.isOnline
                    ? 'bg-[#FFD426] ink-on-bright'
                    : pwa.canInstall || pwa.updateReady
                      ? 'bg-[#4DFF88] ink-on-bright'
                      : 'bg-[var(--bg-paper)]'
                }`}
                aria-label="Install app and save progress"
                title={pwa.isInstalled ? 'Save & Backup Progress' : 'Install App & Save Progress'}
              >
                {!pwa.isOnline ? (
                  <WifiOff className="h-4 w-4" />
                ) : pwa.isInstalled ? (
                  <Save className="h-4 w-4" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span className="hidden lg:inline font-mono-zine font-bold text-[11px]">
                  {!pwa.isOnline ? 'Offline' : pwa.updateReady ? 'Update' : pwa.isInstalled ? 'Save' : 'App'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !darkMode
                  setDarkMode(next)
                  sfx.toggle(next)
                }}
                className="zine-btn bg-[var(--bg-paper)] p-1.5"
                aria-label="Toggle 3 AM dark mode"
                title={darkMode ? 'Switch to Daylight Newsprint' : 'Switch to 3 AM Dark Mode'}
              >
                {darkMode ? <Sun className="h-4 w-4 text-[#FFD426]" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* MAIN ROUTE VIEWPORT */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 sm:pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route.kind}-${route.kind === 'course' || route.kind === 'lab' ? route.code : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {route.kind === 'home' && <HomeView onNavigate={navigate} />}
              {route.kind === 'course' && (
                <TheoryView
                  course={THEORY_MAP[route.code]}
                  initialUnit={route.unit}
                  initialTsoId={route.tsoId}
                  onNavigate={navigate}
                />
              )}
              {route.kind === 'lab' && (
                <LabView
                  lab={LAB_MAP[route.code]}
                  initialExpId={route.expId}
                  onNavigate={navigate}
                />
              )}
              {route.kind === 'cheatsheet' && <CheatSheetView onNavigate={navigate} />}
              {route.kind === 'playgrounds' && <PlaygroundsView onNavigate={navigate} />}
              {(route.kind === 'arcade' || route.kind === 'solved') && (
                <Suspense
                  fallback={
                    <div className="zine-card p-10 text-center font-poster text-xs">
                      LOADING CARTRIDGE…
                    </div>
                  }
                >
                  {route.kind === 'arcade' && <ArcadeView initialTab={route.tab} onNavigate={navigate} />}
                  {route.kind === 'solved' && <SolvedTSOsView initialTab={route.tab} onNavigate={navigate} />}
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* FOOTER */}
        <footer className="no-print border-t-[2.5px] border-[var(--border-ink)] bg-[var(--bg-subtle)] pt-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-6 pr-20 sm:pr-24">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 text-xs">
            <div className="space-y-1">
              <div className="font-poster text-xs">SEM-1! 8-BIT 3D SURVIVAL QUEST</div>
              <p className="text-[var(--ink-soft)]">
                B.Tech 1st Semester Group-A (Batch 2026–2030) · 5 Theory + 3 Labs · {TOTAL_TSOS} Solved TSOs ·{' '}
                {TOTAL_LABS} Experiments · 100105 AI &amp; 100110 Constitution excluded.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => { sfx.pop(); navigate('#/solved') }}
                className="font-mono-zine font-bold underline decoration-dotted hover:text-[#FF4D9D]"
              >
                Progress: {solvedTSOs.length}/{TOTAL_TSOS} TSOs · {signedLabs.length}/{TOTAL_LABS} Labs
              </button>
              <button
                type="button"
                onClick={() => { sfx.pop(); setAppModal({ open: true, tab: 'save' }) }}
                className="zine-pill bg-[#4DFF88] ink-on-bright inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
                title="Auto-saved on this device — click to export/transfer"
              >
                <Save className="h-3 w-3" /> {lastSavedAt ? 'Saved ✓ · Backup' : 'Backup / App'}
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => { sfx.click(); setConfirmReset(true) }}
                  className="zine-pill bg-[var(--bg-paper)] inline-flex items-center gap-1 px-2.5 py-1 text-[10px]"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      sfx.wrong()
                      resetProgress()
                      setConfirmReset(false)
                    }}
                    className="zine-pill bg-[#c92a2a] text-white px-2.5 py-1 text-[10px]"
                  >
                    Sure? Wipe!
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="zine-pill bg-[var(--bg-paper)] px-2 py-1 text-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </footer>

        {/* MOBILE BOTTOM APP TAB BAR */}
        <nav
          aria-label="Mobile app navigation"
          className="no-print fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 border-t-[3px] border-[var(--border-ink)] bg-[var(--bg-paper)] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_0_var(--shadow-ink)] md:hidden"
        >
          {[
            { id: 'home', label: 'Home', icon: Home, active: route.kind === 'home', onClick: () => navigate('#/') },
            { id: 'solved', label: `TSOs (${solvedTSOs.length})`, icon: CheckCircle2, active: route.kind === 'solved', onClick: () => navigate('#/solved') },
            { id: 'arcade', label: 'Arcade', icon: Gamepad2, active: route.kind === 'arcade', onClick: () => navigate('#/arcade') },
            { id: 'cheats', label: 'Cheats', icon: FileSpreadsheet, active: route.kind === 'cheatsheet', onClick: () => navigate('#/cheatsheet') },
            {
              id: 'app',
              label: pwa.isInstalled ? 'Save' : 'App',
              icon: pwa.isInstalled ? Save : Download,
              active: appModal.open,
              onClick: () => setAppModal({ open: true, tab: pwa.isInstalled ? 'save' : 'install' }),
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { sfx.click(); item.onClick() }}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-mono-zine font-bold transition-colors ${
                  item.active ? 'bg-[#FFE14D] ink-on-bright' : 'text-[var(--ink-soft)]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate max-w-full px-0.5">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
        <ChaiTimer open={timerOpen} onClose={() => setTimerOpen(false)} />
        {appModal.open && (
          <Suspense fallback={null}>
            <AppSaveModal
              open={appModal.open}
              initialTab={appModal.tab}
              onClose={() => setAppModal((m) => ({ ...m, open: false }))}
            />
          </Suspense>
        )}
        <PartyDock />
        <ChaiBuddy timerOpen={timerOpen} />
        <PixelEffectsLayer />
        <ComicPopLayer />
        <UnitClearModal onNavigate={navigate} />
        <ToastStack />
      </div>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  )
}
