import type { NewObservation, Observation } from '../../types'
import type { ObservationRepository } from './repository'

const KEY = 'bioatlas.observations.v1'

function read(): Observation[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Observation[]) : []
  } catch {
    return []
  }
}

/** Keeps submissions in this browser's localStorage. Nothing leaves the device. */
export function createLocalRepository(): ObservationRepository {
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((l) => l())

  window.addEventListener('storage', (e) => {
    if (e.key === KEY) emit()
  })

  return {
    kind: 'local',
    async list() {
      return read()
    },
    async create(input: NewObservation) {
      const obs: Observation = { ...input, id: `local-${crypto.randomUUID()}`, source: 'local' }
      const next = [obs, ...read()]
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        throw new Error('This browser has no room left to store the observation. Try a smaller photo.')
      }
      emit()
      return obs
    },
    async remove(id: string) {
      localStorage.setItem(KEY, JSON.stringify(read().filter((o) => o.id !== id)))
      emit()
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
