import type { NewObservation, Observation } from '../../types'

/**
 * Storage boundary for user observations. The prototype ships a browser-local
 * implementation; a Supabase implementation can replace it without touching
 * any page, because pages only talk to this interface through the hook.
 */
export interface ObservationRepository {
  readonly kind: 'local' | 'supabase'
  list(): Promise<Observation[]>
  create(input: NewObservation): Promise<Observation>
  remove(id: string): Promise<void>
  /** Called whenever the stored list changes. Returns an unsubscribe function. */
  subscribe(listener: () => void): () => void
}
