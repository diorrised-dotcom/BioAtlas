import type { Marker as LMarker } from 'leaflet'
import L from 'leaflet'
import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { OLDENBURG_CENTER } from '../../data/observations'
import type { Observation } from '../../types'
import { markerIcon } from './markerIcon'
import { ObservationCard } from './ObservationCard'

export const OSM_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
export const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

interface Props {
  observations: Observation[]
  selectedId?: string | null
  onSelect?: (id: string | null) => void
  className?: string
  scrollWheelZoom?: boolean
  zoom?: number
  label: string
  fit?: boolean
}

function FitBounds({ points, enabled }: { points: [number, number][]; enabled: boolean }) {
  const map = useMap()
  const key = points.map((p) => p.join(',')).join('|')
  useEffect(() => {
    if (!enabled || points.length === 0) return
    if (points.length === 1) map.setView(points[0], 13)
    else map.fitBounds(L.latLngBounds(points), { padding: [48, 48], maxZoom: 13 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map])
  return null
}

function FocusSelected({ obs, markers }: { obs?: Observation; markers: React.RefObject<Map<string, LMarker>> }) {
  const map = useMap()
  useEffect(() => {
    if (!obs) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target: [number, number] = [obs.lat, obs.lng]
    const z = Math.max(map.getZoom(), 13)
    const open = () => markers.current?.get(obs.id)?.openPopup()
    map.once('moveend', open)
    if (reduce) map.setView(target, z)
    else map.flyTo(target, z, { duration: 0.6 })
    return () => {
      map.off('moveend', open)
    }
  }, [obs, map, markers])
  return null
}

export function ObservationMap({ observations, selectedId, onSelect, className = '', scrollWheelZoom = true, zoom = 11, label, fit = true }: Props) {
  const markers = useRef(new Map<string, LMarker>())
  const selected = useMemo(() => observations.find((o) => o.id === selectedId), [observations, selectedId])
  const points = useMemo(() => observations.map((o) => [o.lat, o.lng] as [number, number]), [observations])

  return (
    <div className={className} role="region" aria-label={label}>
      <MapContainer center={OLDENBURG_CENTER} zoom={zoom} scrollWheelZoom={scrollWheelZoom} className="h-full w-full">
        <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} maxZoom={19} />
        <FitBounds points={points} enabled={fit} />
        <FocusSelected obs={selected} markers={markers} />
        {observations.map((o) => (
          <Marker
            key={o.id}
            position={[o.lat, o.lng]}
            icon={markerIcon(o.category, o.source, o.id === selectedId)}
            title={`${o.speciesName}, ${o.place}`}
            alt={`${o.speciesName}, ${o.place}`}
            zIndexOffset={o.id === selectedId ? 1000 : o.source === 'local' ? 500 : 0}
            ref={(m) => {
              if (m) markers.current.set(o.id, m)
              else markers.current.delete(o.id)
            }}
            eventHandlers={{
              click: () => onSelect?.(o.id),
              popupclose: () => onSelect?.(null),
            }}
          >
            <Popup maxWidth={300} minWidth={260} autoPanPadding={[24, 24]}>
              <ObservationCard obs={o} />
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
