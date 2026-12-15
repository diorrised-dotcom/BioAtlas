/**
 * GBIF (Global Biodiversity Information Facility) public API client.
 * Read-only, no key needed. https://techdocs.gbif.org/en/openapi/
 * This is the one live external dataset in the prototype: it shows real,
 * published occurrence counts beside the sample data.
 */
const API = 'https://api.gbif.org/v1'

export interface GbifMatch {
  usageKey?: number
  scientificName?: string
  canonicalName?: string
  rank?: string
  matchType: 'EXACT' | 'FUZZY' | 'HIGHERRANK' | 'NONE'
  confidence?: number
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`GBIF responded ${res.status}`)
  return (await res.json()) as T
}

export function matchSpecies(name: string, signal?: AbortSignal) {
  return getJson<GbifMatch>(`${API}/species/match?name=${encodeURIComponent(name)}`, signal)
}

/** Count of published occurrence records for a taxon, optionally in one country. */
export async function occurrenceCount(taxonKey: number, opts: { country?: string } = {}, signal?: AbortSignal) {
  const q = new URLSearchParams({ taxonKey: String(taxonKey), limit: '0' })
  if (opts.country) q.set('country', opts.country)
  const r = await getJson<{ count: number }>(`${API}/occurrence/search?${q}`, signal)
  return r.count
}

export function gbifSpeciesUrl(taxonKey: number) {
  return `https://www.gbif.org/species/${taxonKey}`
}

/** Count of occurrence records for an arbitrary GBIF occurrence query. */
export async function occurrenceCountWhere(params: Record<string, string>, signal?: AbortSignal) {
  const q = new URLSearchParams({ ...params, limit: '0' })
  const r = await getJson<{ count: number }>(`${API}/occurrence/search?${q}`, signal)
  return r.count
}

/** Rectangle covering the prototype's sample sites (Oldenburg, Ammerland, Oldenburg district). */
export const STUDY_AREA_WKT = 'POLYGON((8.0 52.88,8.46 52.88,8.46 53.23,8.0 53.23,8.0 52.88))'
