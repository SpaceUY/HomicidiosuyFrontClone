import { lazy, Suspense } from 'react'
import { AppLayout } from '@/common/layout/AppLayout'
import { LeftSidebar } from '@/features/dashboard/components/LeftSidebar'
import { RightSidebar } from '@/features/dashboard/components/RightSidebar'

const MapSection = lazy(() => import('@/features/dashboard/components/MapSection'))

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
