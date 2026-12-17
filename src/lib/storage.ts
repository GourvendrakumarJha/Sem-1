const DB_NAME = 'sem1-survival-quest-db'
const STORE_NAME = 'saves'
const PRIMARY_KEY = 'primary'
const CODE_PREFIX = 'SEM1-'

function openSaveDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null)
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1)
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME)
        }
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => resolve(null)
    } catch {
      resolve(null)
    }
  })
}

export async function readIdbBackup(): Promise<unknown | null> {
  const db = await openSaveDb()
  if (!db) return null
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const req = tx.objectStore(STORE_NAME).get(PRIMARY_KEY)
      req.onsuccess = () => resolve(req.result ?? null)
      req.onerror = () => resolve(null)
      tx.oncomplete = () => db.close()
      tx.onerror = () => db.close()
    } catch {
      db.close()
      resolve(null)
    }
  })
}

export async function writeIdbBackup(payload: unknown): Promise<void> {
  const db = await openSaveDb()
  if (!db) return
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).put(payload, PRIMARY_KEY)
      tx.oncomplete = () => {
        db.close()
        resolve()
      }
      tx.onerror = () => {
        db.close()
        resolve()
      }
    } catch {
      db.close()
      resolve()
    }
  })
}

export async function clearIdbBackup(): Promise<void> {
  const db = await openSaveDb()
  if (!db) return
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).delete(PRIMARY_KEY)
      tx.oncomplete = () => {
        db.close()
        resolve()
      }
      tx.onerror = () => {
        db.close()
        resolve()
      }
    } catch {
      db.close()
      resolve()
    }
  })
}

export type StorageDurability = 'persistent' | 'standard' | 'unknown'

export async function checkStoragePersistence(): Promise<StorageDurability> {
  try {
    if (!navigator.storage?.persisted) return 'unknown'
    return (await navigator.storage.persisted()) ? 'persistent' : 'standard'
  } catch {
    return 'unknown'
  }
}

export async function requestStoragePersistence(): Promise<StorageDurability> {
  try {
    if (!navigator.storage?.persist) return 'unknown'
    const granted = await navigator.storage.persist()
    if (granted) return 'persistent'
    return checkStoragePersistence()
  } catch {
    return 'unknown'
  }
}

export function encodeSaveCode(data: unknown): string {
  const json = JSON.stringify({ app: 'sem1-survival-quest', v: 1, data })
  const bytes = new TextEncoder().encode(json)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  return `${CODE_PREFIX}${b64}`
}

export function decodeSavePayload(raw: string): Record<string, unknown> {
  const trimmed = raw.trim()
  if (!trimmed) throw new Error('Paste a save code or choose a backup file first.')

  let parsed: unknown
  if (trimmed.startsWith('{')) {
    parsed = JSON.parse(trimmed)
  } else {
    const body = trimmed.startsWith(CODE_PREFIX) ? trimmed.slice(CODE_PREFIX.length) : trimmed
    const normalized = body.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4))
    const bin = atob(normalized + pad)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    parsed = JSON.parse(new TextDecoder().decode(bytes))
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Save data is not a valid object.')
  }
  const obj = parsed as Record<string, unknown>
  if (obj.app === 'sem1-survival-quest' && obj.data && typeof obj.data === 'object') {
    return obj.data as Record<string, unknown>
  }
  if (obj.app === 'sem1-survival-quest' && obj.state && typeof obj.state === 'object') {
    return obj.state as Record<string, unknown>
  }
  if (Array.isArray(obj.solvedTSOs) || Array.isArray(obj.signedLabs) || Array.isArray(obj.clearedUnits)) {
    return obj
  }
  throw new Error('This does not look like a SEM-1! save backup.')
}
