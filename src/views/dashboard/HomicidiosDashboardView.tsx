import { AppLayout } from '@/common/layout/AppLayout'
import { LeftSidebar } from '@/features/dashboard/components/LeftSidebar'
import { MapSection } from '@/features/dashboard/components/MapSection'
import { RightSidebar } from '@/features/dashboard/components/RightSidebar'

export function HomicidiosDashboardView() {
  return (
    <AppLayout
      leftSidebar={<LeftSidebar />}
      center={<MapSection />}
      rightSidebar={<RightSidebar />}
    />
  )
}
