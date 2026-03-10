import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMapEvents, Marker } from 'react-leaflet'
import L from 'leaflet'
import type { HomicidePoint, Incident } from '@/common/types/api/homicides'

// Fix default marker icon for Leaflet + bundlers
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

interface AdminMapProps {
  points: HomicidePoint[]
  incidents?: Incident[]
  onMapClick?: (coords: { lat: number; lng: number }) => void
  selectedCoords?: { lat: number; lng: number } | null
}

function MapClickHandler({ onClick }: { onClick: (coords: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onClick({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

export function AdminMap({ points, incidents = [], onMapClick, selectedCoords }: AdminMapProps) {
  return (
    <MapContainer
      center={[-33.0, -56.0]}
      zoom={7}
      className="h-full w-full rounded-xl"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {onMapClick && <MapClickHandler onClick={onMapClick} />}
      {selectedCoords && (
        <Marker position={[selectedCoords.lat, selectedCoords.lng]} icon={defaultIcon} />
      )}
      {/* General incidents (from /homicides/current) - red markers */}
      {incidents.map((inc) => (
        <CircleMarker
          key={`inc-${inc.id}`}
          center={[inc.lat, inc.lon]}
          radius={5}
          pathOptions={{
            color: '#ef4444',
            fillColor: '#ef4444',
            fillOpacity: 0.5,
            weight: 1,
          }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            <div className="text-sm">
              <p className="font-semibold">{inc.dept}</p>
              <p className="text-xs">{inc.date}</p>
              <p className="text-xs">{inc.weapon}</p>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
      {/* Admin-created points - purple markers */}
      {points.map((point) => (
        <CircleMarker
          key={`pt-${point.id}`}
          center={[point.lat, point.lng]}
          radius={7}
          pathOptions={{
            color: '#a855f7',
            fillColor: '#a855f7',
            fillOpacity: 0.7,
            weight: 2,
          }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            <div className="text-sm">
              <p className="font-semibold">{point.department}</p>
              <p className="text-xs">{point.address}</p>
              <p className="text-xs">{point.date} - {point.weapon}</p>
              <p className="text-xs">{point.gender}, {point.age} anios</p>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
