import { Link } from 'react-router-dom'
import { TrendingUp, Building2, Users, Calendar, Crosshair } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useShallow } from 'zustand/react/shallow'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { useAuthStore } from '@/common/store/authStore'
import { useCurrentHomicides, useHistoricalHomicides } from '../hooks/useHomicidesQueries'
import {
  SidebarStatsHeader,
  SidebarChartCard,
  MainTimelineChart,
  TopDepartmentsChart,
  AgeDistributionChart,
  WeekdayChart,
  WeaponTypeDonutChart,
} from './sidebar-charts'
import {
  timelineData,
  topDepartments,
  ageDistribution,
  weekdayData,
  weaponTypes,
} from '../data/sidebarCharts'
import type { YearFilter } from '../types'

const YEAR_OPTIONS: { label: string; value: YearFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: '2026', value: '2026' },
  { label: '2025', value: '2025' },
]

const STATUS_COLORS: Record<string, string> = {
  Homicidio: 'bg-red-500/20 text-red-400',
  Rapiña: 'bg-orange-500/20 text-orange-400',
  'Ajuste de cuentas': 'bg-yellow-500/20 text-yellow-400',
  Femicidio: 'bg-purple-500/20 text-purple-400',
}

export function LeftSidebar() {
  const isAdmin = useAuthStore((s) => s.isAdmin)

  const { selectedYear, setSelectedYear, toggleTheme, theme, selectedCaseId, setSelectedCaseId } =
    useDashboardStore(
      useShallow((s) => ({
        selectedYear: s.selectedYear,
        setSelectedYear: s.setSelectedYear,
        toggleTheme: s.toggleTheme,
        theme: s.theme,
        selectedCaseId: s.selectedCaseId,
        setSelectedCaseId: s.setSelectedCaseId,
      })),
    )

  const currentQuery = useCurrentHomicides()
  const yearNum = selectedYear !== 'all' ? Number(selectedYear) : null
  const historicalQuery = useHistoricalHomicides(yearNum)

  const isLoading = selectedYear === 'all' ? currentQuery.isLoading : historicalQuery.isLoading
  const isError = selectedYear === 'all' ? currentQuery.isError : historicalQuery.isError

  const cases = selectedYear === 'all'
    ? (currentQuery.data?.cases ?? [])
    : (historicalQuery.data?.cases ?? [])

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight">HomicidiosUY</h2>
          <p className="text-xs text-muted-foreground">Estadisticas en tiempo real</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
          >
            {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to={isAdmin ? '/admin' : '/login'}>
              {isAdmin ? 'Admin' : 'Login'}
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex gap-1">
        {YEAR_OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            variant={selectedYear === opt.value ? 'default' : 'secondary'}
            size="sm"
            className="flex-1"
            onClick={() => setSelectedYear(opt.value)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      {isError && (
        <p className="text-center text-xs text-red-400">Error al cargar datos.</p>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Ultimos Casos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-48 px-4 pb-4">
            {isLoading ? (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-16 animate-pulse rounded-lg bg-muted" />
                ))}
              </div>
            ) : cases.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                No hay casos para este periodo.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {cases.slice(0, 6).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`rounded-lg border p-2 text-left transition-colors hover:bg-accent ${
                      selectedCaseId === c.id ? 'border-primary bg-accent' : 'border-border'
                    }`}
                    onClick={() => setSelectedCaseId(c.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{c.date}</span>
                      <Badge
                        variant="secondary"
                        className={STATUS_COLORS[c.status] ?? ''}
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium">{c.title}</p>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Statistics section */}
      <SidebarStatsHeader />

      <SidebarChartCard icon={TrendingUp} iconColor="text-cyan-400" title="Tendencia de Casos" subtitle="Ultimos 12 meses">
        <MainTimelineChart data={timelineData} />
      </SidebarChartCard>

      <SidebarChartCard icon={Building2} iconColor="text-orange-400" title="Top 5 Departamentos">
        <TopDepartmentsChart data={topDepartments} />
      </SidebarChartCard>

      <SidebarChartCard icon={Users} iconColor="text-blue-400" title="Distribucion por Edad">
        <AgeDistributionChart data={ageDistribution} />
      </SidebarChartCard>

      <SidebarChartCard icon={Calendar} iconColor="text-red-400" title="Dias de la Semana">
        <WeekdayChart data={weekdayData} />
      </SidebarChartCard>

      <SidebarChartCard icon={Crosshair} iconColor="text-purple-400" title="Tipo de Arma">
        <WeaponTypeDonutChart data={weaponTypes} />
      </SidebarChartCard>
    </div>
  )
}
