import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { cases } from '../data/cases'

const STATUS_COLORS: Record<string, string> = {
  Homicidio: '#ef4444',
  Rapiña: '#f97316',
  'Ajuste de cuentas': '#eab308',
  Femicidio: '#a855f7',
}

export function MapSection() {
  const selectedYear = useDashboardStore((s) => s.selectedYear)
  const selectedCaseId = useDashboardStore((s) => s.selectedCaseId)
  const setSelectedCaseId = useDashboardStore((s) => s.setSelectedCaseId)

  const filteredCases = cases.filter((c) => {
    if (selectedYear === 'all') return true
    return c.date.startsWith(selectedYear)
  })

  return (
    <section className="relative flex h-full w-full items-center justify-center p-2">
      <MapContainer
        center={[-33.0, -56.0]}
        zoom={7}
        className="h-full w-full rounded-xl shadow-lg"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {filteredCases.map((c) => (
          <CircleMarker
            key={c.id}
            center={c.coordinates}
            radius={selectedCaseId === c.id ? 12 : 8}
            pathOptions={{
              color: STATUS_COLORS[c.status] ?? '#ef4444',
              fillColor: STATUS_COLORS[c.status] ?? '#ef4444',
              fillOpacity: selectedCaseId === c.id ? 0.9 : 0.6,
              weight: selectedCaseId === c.id ? 3 : 1,
            }}
            eventHandlers={{
              click: () => setSelectedCaseId(c.id),
            }}
          >
            <Tooltip direction="top" offset={[0, -10]}>
              <div className="text-sm">
                <p className="font-semibold">{c.title}</p>
                <p className="text-xs text-muted-foreground">{c.date}</p>
                <p className="text-xs">{c.status}</p>
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </section>
  )
}
