import L from 'leaflet'
import { categorySvg } from './categorySvg'
import type { CategoryId, ObservationSource } from '../../types'

const cache = new Map<string, L.DivIcon>()

export function markerIcon(category: CategoryId, source: ObservationSource, active = false) {
  const key = `${category}:${source}:${active}`
  const hit = cache.get(key)
  if (hit) return hit
  const svg = categorySvg(category, 16)
  const cls = ['marker', source === 'local' ? 'marker-local' : '', active ? 'marker-active' : ''].join(' ')
  const bg = source === 'local' ? '' : `background: var(--color-cat-${category});`
  const icon = L.divIcon({
    className: '',
    html: `<span class="${cls}" style="${bg}">${svg}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -16],
  })
  cache.set(key, icon)
  return icon
}

export const pinIcon = L.divIcon({ className: '', html: '<span class="pin"></span>', iconSize: [22, 22], iconAnchor: [11, 11] })
