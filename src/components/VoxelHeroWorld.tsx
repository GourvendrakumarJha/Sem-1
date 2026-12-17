import { useState } from 'react'
import { RotateCcw, RotateCw } from 'lucide-react'
import { sfx } from '../lib/sound'
import { spawnComicPop } from '../lib/fun'
import { useStore } from '../lib/store'

interface BoxProps {
  /** Position of box bottom-center relative to island origin (px) */
  x?: number
  y?: number // up is negative in CSS, pass positive height above floor!
  z?: number
  w: number
  h: number
  d: number
  top: string
  front: string
  right: string
  left?: string
  back?: string
  bottom?: string
  rotY?: number
  border?: string
  frontContent?: React.ReactNode
  topContent?: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void
}

/** True 6-face CSS 3D voxel prism with crisp 8-bit pixel borders */
function VoxelBox({
  x = 0,
  y = 0,
  z = 0,
  w,
  h,
  d,
  top,
  front,
  right,
  left,
  back,
  bottom,
  rotY = 0,
  border = '2px solid #18122b',
  frontContent,
  topContent,
  className = '',
  onClick,
}: BoxProps) {
  const faceBase: React.CSSProperties = {
    position: 'absolute',
    boxSizing: 'border-box',
    border,
    backfaceVisibility: 'hidden',
  }
  const cLeft = left ?? right
  const cBack = back ?? front
  const cBottom = bottom ?? '#18122b'

  return (
    <div
      onClick={onClick}
      className={className}
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: w,
        height: h,
        marginLeft: -w / 2,
        marginTop: -h / 2,
        transformStyle: 'preserve-3d',
        transform: `translate3d(${x}px, ${-y - h / 2}px, ${z}px) rotateY(${rotY}deg)`,
      }}
    >
      {/* Front (+Z) */}
      <div
        style={{
          ...faceBase,
          width: w,
          height: h,
          backgroundColor: front,
          transform: `translateZ(${d / 2}px)`,
          boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.22)',
        }}
      >
        {frontContent}
      </div>
      {/* Back (-Z) */}
      <div
        style={{
          ...faceBase,
          width: w,
          height: h,
          backgroundColor: cBack,
          transform: `rotateY(180deg) translateZ(${d / 2}px)`,
        }}
      />
      {/* Right (+X) */}
      <div
        style={{
          ...faceBase,
          width: d,
          height: h,
          left: (w - d) / 2,
          backgroundColor: right,
          transform: `rotateY(90deg) translateZ(${w / 2}px)`,
        }}
      />
      {/* Left (-X) */}
      <div
        style={{
          ...faceBase,
          width: d,
          height: h,
          left: (w - d) / 2,
          backgroundColor: cLeft,
          transform: `rotateY(-90deg) translateZ(${w / 2}px)`,
        }}
      />
      {/* Top (-Y) */}
      <div
        style={{
          ...faceBase,
          width: w,
          height: d,
          top: (h - d) / 2,
          backgroundColor: top,
          transform: `rotateX(90deg) translateZ(${h / 2}px)`,
          boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.35)',
        }}
      >
        {topContent}
      </div>
      {/* Bottom (+Y) */}
      <div
        style={{
          ...faceBase,
          width: w,
          height: d,
          top: (h - d) / 2,
          backgroundColor: cBottom,
          transform: `rotateX(-90deg) translateZ(${h / 2}px)`,
        }}
      />
    </div>
  )
}

import { TOTAL_UNITS, getCoinMultiplier } from '../data/rewards'

export function VoxelHeroWorld() {
  const { pokeBuddy, bumpChai, clearedUnits, islandCoins, addIslandCoins, hasUnlockedReward } = useStore()
  const [baseYaw, setBaseYaw] = useState(-34)
  const [tilt, setTilt] = useState({ rx: -24, ry: 0 })
  const [blockBump, setBlockBump] = useState(false)

  const clearedCount = clearedUnits.length
  const multiplier = getCoinMultiplier(clearedCount)
  const hasTree = hasUnlockedReward('voxel-tree')
  const hasDiamond = hasUnlockedReward('coin-fountain')
  const hasTrophy = hasUnlockedReward('voxel-trophy')
  const hasOrbit = hasUnlockedReward('god-mode')
  const screenPct = Math.round((clearedCount / TOTAL_UNITS) * 100)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5 // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -24 - ny * 18, ry: nx * 38 })
  }

  const hitCoinBlock = (e: React.MouseEvent) => {
    e.stopPropagation()
    sfx.coin()
    const gain = multiplier
    const next = addIslandCoins(gain)
    setBlockBump(true)
    window.setTimeout(() => setBlockBump(false), 180)
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    spawnComicPop(rect.left + rect.width / 2, rect.top, {
      word: next % (5 * gain) === 0 ? '1-UP!' : `+${gain * 100}!`,
      bg: hasDiamond ? '#47D1FF' : '#FFE14D',
    })
    if (next === gain) pokeBuddy('hyped', 'DING! Clear units to multiply coins per bonk!')
    if (next >= 5 && next - gain < 5) pokeBuddy('smug', '5+ coins! Still gotta solve your TSOs though!')
  }

  const clickChai = (e: React.MouseEvent) => {
    e.stopPropagation()
    bumpChai()
    sfx.chai()
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    spawnComicPop(rect.left + rect.width / 2, rect.top, { word: 'HOT CHAI!', bg: '#FF6B2B' })
    pokeBuddy('hyped', 'Voxel masala chai — 0 calories, +99 focus!')
  }

  const rotate = (delta: number) => {
    sfx.tick()
    setBaseYaw((y) => y + delta)
  }

  return (
    <div className="relative w-full max-w-[360px] select-none">
      {/* 3D Viewport Stage */}
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: -24, ry: 0 })}
        className="relative h-[275px] w-full flex items-center justify-center overflow-visible"
        style={{ perspective: '900px' }}
        aria-label="Interactive 3D 8-bit floating study island with retro CRT computer, stacked textbooks, chai mug, and mystery coin block"
      >
        {/* Pixelated drop shadow under floating island */}
        <div
          className="pointer-events-none absolute bottom-5 h-7 w-44 bg-[#18122b]/30 border-2 border-[#18122b]/20"
          style={{ transform: 'skewX(-18deg)' }}
        />

        {/* Floating + Rotating 3D Assembly */}
        <div className="animate-voxel-float preserve-3d relative h-full w-full">
          <div
            className="preserve-3d absolute inset-0"
            style={{
              transform: `translateY(28px) rotateX(${tilt.rx}deg) rotateY(${baseYaw + tilt.ry}deg)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            {/* === FLOATING VOXEL ISLAND BASE === */}
            {/* Grass top layer */}
            <VoxelBox
              x={0} y={24} z={0}
              w={196} h={14} d={176}
              top="#5ee66c" front="#3bc44b" right="#279935" left="#32ad40" back="#279935"
              topContent={
                <div
                  className="h-full w-full opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #18122b 1px, transparent 1px), linear-gradient(to bottom, #18122b 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
              }
            />
            {/* Dirt middle slab */}
            <VoxelBox
              x={0} y={6} z={0}
              w={188} h={18} d={168}
              top="#b5743c" front="#9c5e2c" right="#73421c" left="#874f23" back="#73421c"
            />
            {/* Stone under-chunk */}
            <VoxelBox
              x={0} y={-10} z={0}
              w={144} h={16} d={126}
              top="#7c879e" front="#616c82" right="#434c5e" left="#525c70" back="#434c5e"
            />
            {/* Tiny hanging pixel pebble */}
            <VoxelBox
              x={-16} y={-22} z={8}
              w={56} h={12} d={48}
              top="#616c82" front="#4a5366" right="#323947"
            />

            {/* === 1. RETRO 3D VOXEL CRT COMPUTER (back-left) === */}
            {/* Desk / monitor stand */}
            <VoxelBox
              x={-30} y={38} z={-18}
              w={72} h={12} d={58}
              top="#f5ebd1" front="#dfd2b0" right="#b8aa86"
            />
            {/* CRT Monitor body */}
            <VoxelBox
              x={-30} y={50} z={-22}
              w={74} h={58} d={54}
              top="#fff8e6" front="#ece1c3" right="#c7b995" left="#d9cca8"
              frontContent={
                <div className="h-full w-full p-2 flex flex-col gap-1">
                  <div className="flex-1 bg-[#0b1f18] border-2 border-[#18122b] p-1.5 flex flex-col justify-between overflow-hidden">
                    <div className="font-mono-zine text-[7px] leading-tight text-[#4dff88]">
                      SEM-1.EXE
                      <br />
                      {clearedCount >= TOTAL_UNITS ? '★10 CGPA!' : `>${clearedCount}/${TOTAL_UNITS} UNIT`}
                      <span className="animate-blink">_</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#194534] border border-[#4dff88]/40">
                      <div className="h-full bg-[#4dff88]" style={{ width: `${Math.max(12, screenPct)}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-0.5">
                    <div className="h-1.5 w-8 bg-[#9e9170] border border-[#18122b]" />
                    <div className="h-2 w-2 bg-[#4dff88] border border-[#18122b]" />
                  </div>
                </div>
              }
            />
            {/* CRT back hump */}
            <VoxelBox
              x={-30} y={60} z={-54}
              w={48} h={36} d={16}
              top="#e8dcc0" front="#d4c6a3" right="#b0a27e"
            />
            {/* Keyboard */}
            <VoxelBox
              x={-28} y={38} z={26}
              w={68} h={8} d={24}
              top="#fff8e6" front="#d4c6a3" right="#b0a27e"
              topContent={
                <div
                  className="m-1 h-[calc(100%-8px)] w-[calc(100%-8px)]"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to right, #3a324d 0 5px, transparent 5px 8px)',
                  }}
                />
              }
            />

            {/* === 2. 5-SUBJECT STACKED 3D TEXTBOOK TOWER (back-right) === */}
            <VoxelBox x={48} y={38} z={-26} w={56} h={10} d={44} rotY={6} top="#FFE14D" front="#fff6d6" right="#c7a91c" left="#d9ba26" />
            <VoxelBox x={47} y={48} z={-25} w={54} h={10} d={42} rotY={-4} top="#FF4D9D" front="#ffd9ea" right="#bd2268" left="#d6307a" />
            <VoxelBox x={49} y={58} z={-27} w={52} h={10} d={40} rotY={10} top="#FF6B2B" front="#ffe4d6" right="#bd410e" left="#d65018" />
            <VoxelBox x={46} y={68} z={-25} w={50} h={9} d={38} rotY={-2} top="#B8F229" front="#f0ffd1" right="#7eb00e" left="#95cc16" />
            <VoxelBox x={48} y={77} z={-26} w={46} h={9} d={34} rotY={7} top="#2CE6B8" front="#d4fff4" right="#139c7a" left="#1ab58e" />

            {/* === 3. 3D VOXEL CUTTING-CHAI MUG (front-right, clickable!) === */}
            <VoxelBox
              x={44} y={38} z={34}
              w={30} h={34} d={30}
              top="#D9822B" front="#fffdf7" right="#d6cfbf" left="#e8e1d1"
              className="cursor-pointer"
              onClick={clickChai}
              topContent={
                <div className="m-1 h-[calc(100%-8px)] w-[calc(100%-8px)] bg-[#c46b1a] border border-[#18122b]/40" />
              }
              frontContent={
                <div className="h-full w-full flex flex-col justify-end p-0.5">
                  <div className="h-3/4 w-full bg-[#D9822B] border-t-2 border-[#18122b] flex items-center justify-center">
                    <span className="font-mono-zine text-[6px] text-[#18122b]">CHAI</span>
                  </div>
                </div>
              }
            />
            {/* Mug handle */}
            <VoxelBox x={63} y={48} z={34} w={9} h={16} d={8} top="#fffdf7" front="#e8e1d1" right="#c2baa8" />

            {/* Floating 3D pixel steam cubes */}
            <div className="pointer-events-none preserve-3d animate-steam-1">
              <VoxelBox x={39} y={78} z={32} w={9} h={9} d={9} top="#ffffff" front="#e6f2ff" right="#c0d8f0" border="1.5px solid #18122b" />
            </div>
            <div className="pointer-events-none preserve-3d animate-steam-2">
              <VoxelBox x={49} y={84} z={36} w={8} h={8} d={8} top="#ffffff" front="#e6f2ff" right="#c0d8f0" border="1.5px solid #18122b" />
            </div>
            <div className="pointer-events-none preserve-3d animate-steam-3">
              <VoxelBox x={43} y={80} z={28} w={7} h={7} d={7} top="#ffffff" front="#e6f2ff" right="#c0d8f0" border="1.5px solid #18122b" />
            </div>

            {/* === 4. TINY PIXEL BLOCK DECOR (evolves at 3, 14, 25 units!) === */}
            {hasTree ? (
              <>
                {/* 3D Voxel Bonsai Tree (front-left) */}
                <VoxelBox x={-70} y={38} z={46} w={10} h={24} d={10} top="#8f5426" front="#73421c" right="#4f2b10" />
                <VoxelBox x={-70} y={62} z={46} w={30} h={16} d={28} top="#6bff80" front="#3bc44b" right="#208a2d" />
                <VoxelBox x={-70} y={78} z={46} w={18} h={12} d={18} top="#ff85c0" front="#ff4d9d" right="#c2256b" />
                {/* 3D Checkpoint Flag (back-left) */}
                <VoxelBox x={-76} y={38} z={-48} w={6} h={64} d={6} top="#fffdf7" front="#d9d4c7" right="#a8a293" />
                <VoxelBox x={-64} y={84} z={-48} w={20} h={14} d={4} top="#ff85b3" front="#ff4d9d" right="#bd2268" />
                <VoxelBox x={-76} y={102} z={-48} w={10} h={10} d={10} top="#fff066" front="#ffd426" right="#c79500" />
              </>
            ) : (
              <>
                <VoxelBox x={-72} y={38} z={46} w={18} h={18} d={18} top="#FF4D9D" front="#e0317f" right="#a81b5a" />
                <VoxelBox x={-52} y={38} z={56} w={12} h={12} d={12} top="#47D1FF" front="#1fb3e6" right="#0e81ab" />
              </>
            )}

            {/* Unlockable (14 Units): 3D Golden Trophy Pillar */}
            {hasTrophy && (
              <>
                <VoxelBox x={10} y={38} z={-62} w={22} h={22} d={22} top="#e8e2d5" front="#cfc8b8" right="#9e9787" />
                <VoxelBox x={10} y={60} z={-62} w={10} h={14} d={10} top="#fff066" front="#ffd426" right="#bd8e00" />
                <VoxelBox x={10} y={74} z={-62} w={22} h={16} d={20} top="#fff699" front="#ffe14d" right="#c79500" />
                <VoxelBox x={10} y={96} z={-62} w={10} h={10} d={10} top="#8ff7ff" front="#38f6ff" right="#00a3cc" border="1.5px solid #18122b" />
              </>
            )}

            {/* Unlockable (25 Units): Orbiting 3D Voxel Satellite */}
            {hasOrbit && (
              <div className="pointer-events-none preserve-3d animate-orbit-sat" style={{ position: 'absolute', inset: 0 }}>
                <VoxelBox x={108} y={108} z={0} w={16} h={16} d={16} top="#fff699" front="#ffe14d" right="#ff4d9d" border="2px solid #18122b" />
              </div>
            )}

            {/* === 5. HOVERING CLICKABLE 3D "?" MYSTERY BLOCK === */}
            <div
              className="preserve-3d"
              style={{
                transform: `translateY(${blockBump ? -18 : 0}px)`,
                transition: 'transform 110ms steps(2, end)',
              }}
            >
              <VoxelBox
                x={44} y={114} z={-16}
                w={34} h={34} d={34}
                top={hasDiamond ? '#b5fbff' : '#FFF066'}
                front={hasDiamond ? '#38f6ff' : '#FFD426'}
                right={hasDiamond ? '#0092b8' : '#D19A00'}
                left={hasDiamond ? '#0fb2db' : '#E5AE0B'}
                className="cursor-pointer"
                onClick={hitCoinBlock}
                frontContent={
                  <div className="h-full w-full flex items-center justify-center font-poster text-base text-[#18122b]">
                    {hasDiamond ? '◆' : '?'}
                  </div>
                }
                topContent={
                  <div className="h-full w-full flex items-center justify-center font-poster text-xs text-[#18122b]/70">
                    ★
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tiny arcade stage controls */}
      <div className="flex items-center justify-center gap-2 -mt-2">
        <button
          type="button"
          onClick={() => rotate(-45)}
          className="zine-pill bg-[var(--bg-paper)] p-1.5 hover:bg-[var(--bg-subtle)]"
          aria-label="Rotate 3D island left"
          title="Rotate Left"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <span className={`zine-pill ink-on-bright px-2.5 py-1 text-[10px] ${hasDiamond ? 'bg-[#47D1FF]' : 'bg-[#FFE14D]'}`}>
          {hasDiamond ? '◆' : '?'} {islandCoins.toLocaleString()} COIN{islandCoins === 1 ? '' : 'S'}
          {multiplier > 1 ? ` · ×${multiplier}` : ''}
        </span>
        <button
          type="button"
          onClick={() => rotate(45)}
          className="zine-pill bg-[var(--bg-paper)] p-1.5 hover:bg-[var(--bg-subtle)]"
          aria-label="Rotate 3D island right"
          title="Rotate Right"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

/** Tiny 3D spinning gold pixel coin for the navbar HUD */
export function SpinningPixelCoin() {
  return (
    <span className="inline-block h-4 w-4 shrink-0" style={{ perspective: '120px' }} aria-hidden="true">
      <span className="animate-coin-spin relative block h-full w-full">
        <span
          className="absolute inset-0 flex items-center justify-center bg-[#FFE14D] border-2 border-[#18122b] font-poster text-[7px] text-[#8c6200]"
          style={{ transform: 'translateZ(1.5px)' }}
        >
          $
        </span>
        <span
          className="absolute inset-0 bg-[#d9a404] border-2 border-[#18122b]"
          style={{ transform: 'rotateY(180deg) translateZ(1.5px)' }}
        />
      </span>
    </span>
  )
}
