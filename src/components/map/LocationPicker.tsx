import { useEffect } from 'react'
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import { OLDENBURG_CENTER } from '../../data/observations'
import { pinIcon } from './markerIcon'
import { OSM_ATTRIBUTION, OSM_TILES } from './ObservationMap'

export type LatLng = { lat: number; lng: number }

function ClickToPlace({ onChange }: { onChange: (p: LatLng) => void }) {
  useMapEvents({ click: (e) => onChange({ lat: e.latlng.lat, lng: e.latlng.lng }) })
  return null
}

function Recenter({ value }: { value: LatLng | null }) {
  const map = useMap()
  useEffect(() => {
    if (value && !map.getBounds().pad(-0.1).contains([value.lat, value.lng])) map.setView([value.lat, value.lng], Math.max(map.getZoom(), 14))
  }, [value, map])
  return null
}

export function LocationPicker({ value, onChange, invalid }: { value: LatLng | null; onChange: (p: LatLng) => void; invalid?: boolean }) {
  return (
    <div
      className="h-[360px] w-full"
      role="application"
      aria-label="Observation location map. Click or tap to place the pin, then drag it to adjust."
      style={{ border: `1px solid ${invalid ? 'var(--color-error)' : 'var(--color-muted)'}` }}
    >
      <MapContainer center={OLDENBURG_CENTER} zoom={12} className="h-full w-full" scrollWheelZoom={false}>
        <TileLayer url={OSM_TILES} attribution={OSM_ATTRIBUTION} maxZoom={19} />
        <ClickToPlace onChange={onChange} />
        <Recenter value={value} />
        {value && (
          <Marker
            position={[value.lat, value.lng]}
            icon={pinIcon}
            draggable
            title="Observation location"
            eventHandlers={{
              dragend: (e) => {
                const p = e.target.getLatLng()
                onChange({ lat: p.lat, lng: p.lng })
              },
            }}
          />
        )}
      </MapContainer>
    </div>
  )
}
