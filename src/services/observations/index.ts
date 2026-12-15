import { createLocalRepository } from './localRepository'
import type { ObservationRepository } from './repository'
import { createSupabaseRepository } from './supabaseRepository'

export type { ObservationRepository } from './repository'

const backend = import.meta.env.VITE_DATA_BACKEND ?? 'local'

export const observationRepository: ObservationRepository =
  backend === 'supabase' ? createSupabaseRepository() : createLocalRepository()
