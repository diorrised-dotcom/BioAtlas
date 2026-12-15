export type CategoryId = 'birds' | 'insects' | 'plants' | 'wildlife'

export type HabitatId = 'woodland' | 'wetland' | 'grassland' | 'gardens' | 'water'

export interface Photo {
  /** Hotlinked Wikimedia Commons thumbnail. */
  url: string
  /** Commons file page, linked from the credit. */
  page: string
  author: string
  license: string
}

export interface Species {
  slug: string
  commonName: string
  commonNameDe: string
  scientificName: string
  category: CategoryId
  habitats: HabitatId[]
  /** Our own short description, written for this prototype. */
  summary: string
  habitatNote: string
  /** Months (1 to 12) when it is most often seen or in flower. */
  season: number[]
  identification: string
  /** IUCN Red List category, global assessment. */
  iucn: 'LC' | 'NT' | 'VU' | 'EN' | 'CR'
}

export type ObservationSource = 'sample' | 'local'

export interface Observation {
  id: string
  source: ObservationSource
  speciesSlug?: string
  /** Free-text name as entered; matches a species when speciesSlug is set. */
  speciesName: string
  category: CategoryId
  date: string // ISO yyyy-mm-dd
  lat: number
  lng: number
  place: string
  observer: string
  notes: string
  /** Data URL for a user's own photo. Sample records use the species photo. */
  imageDataUrl?: string
}

export type NewObservation = Omit<Observation, 'id' | 'source'>
