import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { useCurrentHomicides, useHistoricalHomicides } from '../hooks/useHomicidesQueries'

const STATUS_COLORS: Record<string, string> = {
  Homicidio: '#ef4444',
  Rapiña: '#f97316',
  'Ajuste de cuentas': '#eab308',
  Femicidio: '#a855f7',
}

export default function MapSection() {
  const selectedYear = useDashboardStore((s) => s.selectedYear)
  const selectedCaseId = useDashboardStore((s) => s.selectedCaseId)
  const setSelectedCaseId = useDashboardStore((s) => s.setSelectedCaseId)

  const currentQuery = useCurrentHomicides()
  const yearNum = selectedYear !== 'all' ? Number(selectedYear) : null
  const historicalQuery = useHistoricalHomicides(yearNum)

  const cases = selectedYear === 'all'
    ? (currentQuery.data?.cases ?? [])
    : (historicalQuery.data?.cases ?? [])

  const isLoading = selectedYear === 'all' ? currentQuery.isLoading : historicalQuery.isLoading

  return (
    <section className="relative flex h-full w-full items-center justify-center p-2">
      <h1 className="sr-only">HomicidiosUY - Mapa de incidentes</h1>
      {isLoading && (
        <div className="absolute inset-0 z-[1000] flex items-center justify-center bg-background/50">
          <p className="text-sm text-muted-foreground">Cargando mapa...</p>
        </div>
      )}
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
        {cases.map((c) => (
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
