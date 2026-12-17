import { useStore } from '../lib/store'

function PixelCloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 12" className={`pixel-art pointer-events-none ${className}`} aria-hidden="true">
      <rect x="6" y="1" width="8" height="2" fill="#ffffff" />
      <rect x="4" y="3" width="14" height="2" fill="#ffffff" />
      <rect x="2" y="5" width="20" height="3" fill="#ffffff" />
      <rect x="1" y="7" width="22" height="2" fill="#d9ecff" />
      <rect x="3" y="9" width="18" height="2" fill="#9bc2eb" />
    </svg>
  )
}

function SynthwaveSun() {
  return (
    <svg
      viewBox="0 0 20 14"
      className="pixel-art pointer-events-none absolute bottom-[120px] left-1/2 -translate-x-1/2 w-56 sm:w-72 opacity-80"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="6" height="1" fill="#fff066" />
      <rect x="5" y="2" width="10" height="1" fill="#ffe14d" />
      <rect x="4" y="3" width="12" height="1" fill="#ffc233" />
      <rect x="3" y="4" width="14" height="1" fill="#ff9f1c" />
      <rect x="2" y="5" width="16" height="1" fill="#ff7b29" />
      <rect x="2" y="7" width="16" height="1" fill="#ff5470" />
      <rect x="2" y="9" width="16" height="1" fill="#ff2e97" />
      <rect x="3" y="11" width="14" height="1" fill="#d9167b" />
    </svg>
  )
}

const STARS = [
  { x: 6, y: 12, s: 4, d: '0s' },
  { x: 18, y: 24, s: 6, d: '0.7s' },
  { x: 31, y: 10, s: 4, d: '1.2s' },
  { x: 47, y: 19, s: 6, d: '0.4s' },
  { x: 62, y: 9, s: 4, d: '1.5s' },
  { x: 76, y: 22, s: 6, d: '0.9s' },
  { x: 88, y: 14, s: 4, d: '0.2s' },
  { x: 93, y: 31, s: 6, d: '1.8s' },
  { x: 11, y: 40, s: 4, d: '1.1s' },
  { x: 84, y: 44, s: 4, d: '0.6s' },
]

/** Fixed ambient 3D perspective scrolling retro grid floor + pixel sky/stars */
export function RetroBackdrop() {
  const { darkMode, paperStyle, shootingStars, discoGrid, hasUnlockedReward } = useStore()
  const isSynth = paperStyle === 'synthwave'
  const isGold = paperStyle === 'gold'
  const isNight = (darkMode && paperStyle !== 'dmg' && !isGold) || paperStyle === 'blueprint' || isSynth
  const showMeteors = shootingStars && hasUnlockedReward('voxel-trophy')
  const showDisco = discoGrid && hasUnlockedReward('god-mode')

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden no-print" aria-hidden="true">
      {/* Upper sky sprites */}
      {isNight ? (
        <div className="absolute inset-x-0 top-12 h-72 opacity-80">
          {STARS.map((st, i) => (
            <span
              key={i}
              className="animate-twinkle absolute"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: st.s,
                height: st.s,
                backgroundColor: isSynth ? (i % 2 === 0 ? '#38f6ff' : '#ff99cc') : '#ffe14d',
                animationDelay: st.d,
                boxShadow: isSynth
                  ? '2px 2px 0 rgba(255, 46, 151, 0.5)'
                  : '2px 2px 0 rgba(77, 255, 136, 0.35)',
              }}
            />
          ))}
          {!isSynth && (
            <svg viewBox="0 0 10 10" className="pixel-art absolute right-[9%] top-8 h-12 w-12 opacity-70">
              <rect x="3" y="1" width="4" height="1" fill="#ffe14d" />
              <rect x="2" y="2" width="3" height="1" fill="#ffe14d" />
              <rect x="1" y="3" width="3" height="4" fill="#ffe14d" />
              <rect x="2" y="7" width="3" height="1" fill="#ffe14d" />
              <rect x="3" y="8" width="4" height="1" fill="#ffe14d" />
              <rect x="5" y="7" width="2" height="1" fill="#d9a404" />
              <rect x="4" y="6" width="1" height="1" fill="#d9a404" />
            </svg>
          )}
        </div>
      ) : paperStyle !== 'dmg' ? (
        <div className={`absolute inset-x-0 top-14 h-56 ${isGold ? 'opacity-45' : 'opacity-75'}`}>
          <PixelCloud className="animate-cloud-slow absolute top-4 left-0 w-32 sm:w-40" />
          <PixelCloud className="animate-cloud-med absolute top-24 left-0 w-24 sm:w-32 [animation-delay:-22s]" />
          <PixelCloud className="animate-cloud-slow absolute top-10 left-0 w-28 sm:w-36 [animation-delay:-42s]" />
        </div>
      ) : null}

      {/* Unlockable (14 Units): 8-bit shooting stars */}
      {showMeteors && (
        <>
          <div className="animate-shooting-star absolute left-[12%] top-[14%] flex items-center" style={{ transformOrigin: 'left center' }}>
            <span className="h-1 w-10 bg-gradient-to-r from-transparent to-[#47d1ff]" />
            <span className="h-2.5 w-2.5 bg-[#ffe14d] border border-[#18122b]" />
          </div>
          <div
            className="animate-shooting-star absolute left-[48%] top-[8%] flex items-center"
            style={{ animationDelay: '-3.2s', animationDuration: '7.8s' }}
          >
            <span className="h-1 w-12 bg-gradient-to-r from-transparent to-[#ff4d9d]" />
            <span className="h-2.5 w-2.5 bg-[#fffdf7] border border-[#18122b]" />
          </div>
        </>
      )}

      {/* Unlockable (4 Units): Synthwave rising striped pixel sun */}
      {isSynth && <SynthwaveSun />}

      {/* 3D Perspective Scrolling Floor Grid */}
      <div className={`retro-floor-plane ${showDisco ? 'retro-floor-disco' : ''}`} />
    </div>
  )
}
