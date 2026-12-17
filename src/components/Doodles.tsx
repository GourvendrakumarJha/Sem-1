import type { SubjectDoodle } from '../data/types'
import { VoxelHeroWorld } from './VoxelHeroWorld'

/** Crisp 16x16 3D-shaded 8-bit pixel-art sprites for every active course */
export function SubjectEmblem({ doodle, className = 'w-12 h-12' }: { doodle: SubjectDoodle; className?: string }) {
  const k = '#18122b'
  switch (doodle) {
    case 'math':
      // 3D Pixel Matrix / Sigma Cube
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill={k} />
          <rect x="3" y="3" width="10" height="10" fill="#fffdf7" />
          <rect x="3" y="12" width="10" height="1" fill="#b8b09c" />
          <rect x="12" y="3" width="1" height="10" fill="#b8b09c" />
          {/* Sigma Σ */}
          <rect x="4" y="4" width="7" height="1" fill={k} />
          <rect x="5" y="5" width="2" height="1" fill="#ff4d9d" />
          <rect x="6" y="6" width="2" height="1" fill="#ff4d9d" />
          <rect x="7" y="7" width="2" height="2" fill="#ff4d9d" />
          <rect x="6" y="9" width="2" height="1" fill="#ff4d9d" />
          <rect x="5" y="10" width="2" height="1" fill="#ff4d9d" />
          <rect x="4" y="11" width="7" height="1" fill={k} />
          {/* 3D shadow edge */}
          <rect x="3" y="14" width="12" height="1" fill={k} />
          <rect x="14" y="3" width="1" height="12" fill={k} />
        </svg>
      )

    case 'physics':
      // 3D Pixel Atom Core
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="6" y="2" width="4" height="12" fill={k} />
          <rect x="2" y="6" width="12" height="4" fill={k} />
          <rect x="7" y="3" width="2" height="10" fill="#fffdf7" />
          <rect x="3" y="7" width="10" height="2" fill="#fffdf7" />
          <rect x="4" y="4" width="8" height="8" fill={k} />
          <rect x="5" y="5" width="6" height="6" fill="#47d1ff" />
          <rect x="6" y="6" width="4" height="4" fill="#ffe14d" />
          <rect x="6" y="6" width="2" height="2" fill="#ffffff" />
          <rect x="3" y="3" width="2" height="2" fill="#ffe14d" />
          <rect x="11" y="11" width="2" height="2" fill="#4dff88" />
        </svg>
      )

    case 'beee':
      // 3D Pixel Lightning Bolt
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="7" y="1" width="5" height="2" fill={k} />
          <rect x="5" y="3" width="6" height="3" fill={k} />
          <rect x="3" y="6" width="10" height="3" fill={k} />
          <rect x="6" y="9" width="5" height="3" fill={k} />
          <rect x="4" y="12" width="5" height="3" fill={k} />
          {/* Fill */}
          <rect x="8" y="2" width="3" height="2" fill="#fffdf7" />
          <rect x="6" y="4" width="4" height="2" fill="#ffe14d" />
          <rect x="4" y="7" width="8" height="1" fill="#ffe14d" />
          <rect x="7" y="8" width="3" height="3" fill="#ffe14d" />
          <rect x="5" y="11" width="3" height="2" fill="#ff9f1c" />
        </svg>
      )

    case 'cfet':
      // 3D Pixel Retro CPU Microchip
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          {/* Pins */}
          <rect x="5" y="1" width="1" height="2" fill={k} />
          <rect x="8" y="1" width="1" height="2" fill={k} />
          <rect x="11" y="1" width="1" height="2" fill={k} />
          <rect x="5" y="13" width="1" height="2" fill={k} />
          <rect x="8" y="13" width="1" height="2" fill={k} />
          <rect x="11" y="13" width="1" height="2" fill={k} />
          <rect x="1" y="5" width="2" height="1" fill={k} />
          <rect x="1" y="8" width="2" height="1" fill={k} />
          <rect x="1" y="11" width="2" height="1" fill={k} />
          <rect x="13" y="5" width="2" height="1" fill={k} />
          <rect x="13" y="8" width="2" height="1" fill={k} />
          <rect x="13" y="11" width="2" height="1" fill={k} />
          {/* Die */}
          <rect x="3" y="3" width="10" height="10" fill={k} />
          <rect x="4" y="4" width="8" height="8" fill="#2b2154" />
          <rect x="5" y="5" width="6" height="6" fill="#4dff88" />
          <rect x="6" y="6" width="2" height="2" fill="#fffdf7" />
        </svg>
      )

    case 'uhv':
      // 3D Pixel Glowing Heart
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="3" y="3" width="4" height="2" fill={k} />
          <rect x="9" y="3" width="4" height="2" fill={k} />
          <rect x="2" y="5" width="12" height="4" fill={k} />
          <rect x="3" y="9" width="10" height="2" fill={k} />
          <rect x="5" y="11" width="6" height="2" fill={k} />
          <rect x="7" y="13" width="2" height="1" fill={k} />
          {/* Fill */}
          <rect x="4" y="4" width="2" height="1" fill="#ff4d6d" />
          <rect x="10" y="4" width="2" height="1" fill="#ff4d6d" />
          <rect x="3" y="5" width="10" height="4" fill="#ff4d6d" />
          <rect x="4" y="9" width="8" height="1" fill="#d91e36" />
          <rect x="6" y="10" width="4" height="2" fill="#d91e36" />
          <rect x="4" y="5" width="2" height="2" fill="#fffdf7" />
        </svg>
      )

    case 'physics-lab':
      // 3D Pixel Rainbow Prism
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="6" y="3" width="2" height="2" fill={k} />
          <rect x="5" y="5" width="4" height="2" fill={k} />
          <rect x="4" y="7" width="6" height="2" fill={k} />
          <rect x="3" y="9" width="8" height="2" fill={k} />
          <rect x="2" y="11" width="10" height="2" fill={k} />
          <rect x="6" y="5" width="2" height="2" fill="#fffdf7" />
          <rect x="5" y="7" width="4" height="2" fill="#fffdf7" />
          <rect x="4" y="9" width="6" height="2" fill="#d9ecff" />
          {/* Incoming & rainbow rays */}
          <rect x="0" y="8" width="4" height="1" fill={k} />
          <rect x="10" y="6" width="6" height="1" fill="#ff4d6d" />
          <rect x="11" y="8" width="5" height="1" fill="#ffe14d" />
          <rect x="12" y="10" width="4" height="1" fill="#47d1ff" />
        </svg>
      )

    case 'beee-lab':
      // 3D Pixel Oscilloscope (CRO)
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="1" y="3" width="14" height="10" fill={k} />
          <rect x="2" y="4" width="12" height="8" fill="#fffdf7" />
          <rect x="3" y="5" width="7" height="6" fill={k} />
          <rect x="4" y="8" width="1" height="1" fill="#4dff88" />
          <rect x="5" y="6" width="1" height="2" fill="#4dff88" />
          <rect x="6" y="8" width="1" height="2" fill="#4dff88" />
          <rect x="7" y="7" width="1" height="1" fill="#4dff88" />
          <rect x="8" y="8" width="1" height="1" fill="#4dff88" />
          <rect x="11" y="5" width="2" height="2" fill="#ffe14d" />
          <rect x="11" y="8" width="2" height="2" fill="#ff4d9d" />
        </svg>
      )

    case 'pps-lab':
      // 3D Pixel Terminal Prompt >_
      return (
        <svg viewBox="0 0 16 16" className={`pixel-art ${className}`} aria-hidden="true">
          <rect x="1" y="2" width="14" height="12" fill={k} />
          <rect x="2" y="3" width="12" height="2" fill="#47d1ff" />
          <rect x="2" y="5" width="12" height="8" fill="#18122b" />
          <rect x="3" y="6" width="1" height="1" fill="#4dff88" />
          <rect x="4" y="7" width="1" height="1" fill="#4dff88" />
          <rect x="5" y="8" width="1" height="1" fill="#4dff88" />
          <rect x="4" y="9" width="1" height="1" fill="#4dff88" />
          <rect x="3" y="10" width="1" height="1" fill="#4dff88" />
          <rect x="7" y="10" width="4" height="1" fill="#ffe14d" />
        </svg>
      )
  }
}

export function HeroDeskScene() {
  return <VoxelHeroWorld />
}
