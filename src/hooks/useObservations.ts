import { useCallback, useEffect, useState } from 'react'
import { SAMPLE_OBSERVATIONS } from '../data/observations'
import { observationRepository } from '../services/observations'
import type { NewObservation, Observation } from '../types'

/** Sample records plus anything this browser has submitted. */
export function useObservations() {
  const [local, setLocal] = useState<Observation[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let alive = true
    const load = () =>
      observationRepository.list().then((list) => {
        if (alive) {
          setLocal(list)
          setLoaded(true)
        }
      })
    load()
    const off = observationRepository.subscribe(load)
    return () => {
      alive = false
      off()
    }
  }, [])

  const create = useCallback((input: NewObservation) => observationRepository.create(input), [])
  const remove = useCallback((id: string) => observationRepository.remove(id), [])

  return { all: [...local, ...SAMPLE_OBSERVATIONS], local, sample: SAMPLE_OBSERVATIONS, loaded, create, remove }
}
