import { SITES } from '../data/observations'
import type { CategoryId, Observation } from '../types'

export interface Summary {
  observations: number
  species: number
  contributors: number
  sites: number
  regions: number
}

const speciesKey = (o: Observation) => o.speciesSlug ?? o.speciesName.trim().toLowerCase()

/** District of the nearest known site within 10 km, or 'Elsewhere'. */
export function regionOf(o: Observation): string {
  let best = { d: Infinity, region: 'Elsewhere' }
  for (const s of Object.values(SITES)) {
    const dy = (s.lat - o.lat) * 111.32
    const dx = (s.lng - o.lng) * 111.32 * Math.cos((o.lat * Math.PI) / 180)
    const d = Math.hypot(dx, dy)
    if (d < best.d) best = { d, region: s.region }
  }
  return best.d <= 10 ? best.region : 'Elsewhere'
}

export function summarise(list: Observation[]): Summary {
  return {
    observations: list.length,
    species: new Set(list.map(speciesKey)).size,
    contributors: new Set(list.map((o) => o.observer)).size,
    sites: new Set(list.map((o) => o.place)).size,
    regions: new Set(list.map(regionOf)).size,
  }
}

/** Counts per calendar month for the twelve months ending with `endMonth` (yyyy-mm). */
export function monthlyCounts(list: Observation[], endMonth: string) {
  const [ey, em] = endMonth.split('-').map(Number)
  const months: { key: string; label: string; count: number; byCategory: Record<CategoryId, number> }[] = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date(ey, em - 1 - i, 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    months.push({
      key,
      label: d.toLocaleString('en-GB', { month: 'short' }),
      count: 0,
      byCategory: { birds: 0, insects: 0, plants: 0, wildlife: 0 },
    })
  }
  const idx = Object.fromEntries(months.map((m, i) => [m.key, i]))
  for (const o of list) {
    const i = idx[o.date.slice(0, 7)]
    if (i === undefined) continue
    months[i].count++
    months[i].byCategory[o.category]++
  }
  return months
}

export function countBy<T extends string>(list: Observation[], key: (o: Observation) => T) {
  const m = new Map<T, number>()
  for (const o of list) m.set(key(o), (m.get(key(o)) ?? 0) + 1)
  return [...m.entries()].sort((a, b) => b[1] - a[1])
}

/** Groups observations into square grid cells of `km` kilometres. */
export function gridCells(list: Observation[], km = 2) {
  const dLat = km / 111.32
  const cells = new Map<string, { south: number; west: number; north: number; east: number; count: number; species: Set<string> }>()
  for (const o of list) {
    const dLng = km / (111.32 * Math.cos((o.lat * Math.PI) / 180))
    const r = Math.floor(o.lat / dLat)
    const c = Math.floor(o.lng / dLng)
    const k = `${r}:${c}`
    const cell = cells.get(k) ?? { south: r * dLat, north: (r + 1) * dLat, west: c * dLng, east: (c + 1) * dLng, count: 0, species: new Set<string>() }
    cell.count++
    cell.species.add(speciesKey(o))
    cells.set(k, cell)
  }
  return [...cells.values()]
}
