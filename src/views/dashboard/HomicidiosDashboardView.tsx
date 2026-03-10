import { lazy, Suspense } from 'react'
import { AppLayout } from '@/common/layout/AppLayout'
import { LeftSidebar } from '@/modules/dashboard/components/LeftSidebar'
import { RightSidebar } from '@/modules/dashboard/components/RightSidebar'

const MapSection = lazy(() => import('@/modules/dashboard/components/MapSection'))

function MapFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Cargando mapa...</p>
    </div>
  )
}

export function HomicidiosDashboardView() {
  return (
    <AppLayout
      leftSidebar={<LeftSidebar />}
      center={
        <Suspense fallback={<MapFallback />}>
          <MapSection />
        </Suspense>
      }
      rightSidebar={<RightSidebar />}
    />
  )
}
