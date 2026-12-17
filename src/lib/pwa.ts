import { useEffect, useState } from 'react'

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

interface PwaSnapshot {
  canInstall: boolean
  isInstalled: boolean
  isIos: boolean
  isOnline: boolean
  offlineReady: boolean
  updateReady: boolean
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let waitingWorker: ServiceWorker | null = null
let snapshot: PwaSnapshot = {
  canInstall: false,
  isInstalled: false,
  isIos: false,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  offlineReady: false,
  updateReady: false,
}

const listeners = new Set<() => void>()
function emit() {
  listeners.forEach((fn) => fn())
}

function detectInstalled(): boolean {
  if (typeof window === 'undefined') return false
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  return Boolean(standaloneMedia || iosStandalone)
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  return /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
}

let initialized = false

export function initPwa() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  snapshot = {
    ...snapshot,
    isInstalled: detectInstalled(),
    isIos: detectIos(),
    isOnline: navigator.onLine,
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e as BeforeInstallPromptEvent
    snapshot = { ...snapshot, canInstall: true }
    emit()
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    snapshot = { ...snapshot, canInstall: false, isInstalled: true }
    emit()
  })

  window.addEventListener('online', () => {
    snapshot = { ...snapshot, isOnline: true }
    emit()
  })

  window.addEventListener('offline', () => {
    snapshot = { ...snapshot, isOnline: false }
    emit()
  })

  const mq = window.matchMedia?.('(display-mode: standalone)')
  mq?.addEventListener?.('change', () => {
    snapshot = { ...snapshot, isInstalled: detectInstalled() }
    emit()
  })

  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        if (navigator.serviceWorker.controller || reg.active) {
          snapshot = { ...snapshot, offlineReady: true }
          emit()
        }
        const trackInstalling = (sw: ServiceWorker | null) => {
          if (!sw) return
          sw.addEventListener('statechange', () => {
            if (sw.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                waitingWorker = sw
                snapshot = { ...snapshot, updateReady: true }
              } else {
                snapshot = { ...snapshot, offlineReady: true }
              }
              emit()
            } else if (sw.state === 'activated') {
              snapshot = { ...snapshot, offlineReady: true }
              emit()
            }
          })
        }
        if (reg.waiting) {
          waitingWorker = reg.waiting
          snapshot = { ...snapshot, updateReady: true }
          emit()
        }
        trackInstalling(reg.installing)
        reg.addEventListener('updatefound', () => trackInstalling(reg.installing))
      })
      .catch(() => {
        // Ignore registration errors on unsupported/sandboxed contexts
      })
  }
}

export async function promptInstallApp(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferredPrompt) return 'unavailable'
  const evt = deferredPrompt
  deferredPrompt = null
  await evt.prompt()
  const choice = await evt.userChoice
  snapshot = {
    ...snapshot,
    canInstall: false,
    isInstalled: choice.outcome === 'accepted' ? true : snapshot.isInstalled,
  }
  emit()
  return choice.outcome
}

export function applyAppUpdate() {
  if (waitingWorker) {
    waitingWorker.postMessage({ type: 'SKIP_WAITING' })
  }
  window.location.reload()
}

export function usePwa(): PwaSnapshot {
  const [, setTick] = useState(0)
  useEffect(() => {
    const fn = () => setTick((t) => t + 1)
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  }, [])
  return snapshot
}
