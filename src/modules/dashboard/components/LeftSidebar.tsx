import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useShallow } from 'zustand/react/shallow'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { useAuthStore } from '@/common/store/authStore'
import { useCurrentHomicides, useHistoricalHomicides } from '../hooks/useHomicidesQueries'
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

function TrendChart({ data }: { data: { month: string; count: number }[] }) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.count))
  const width = 260
  const height = 100
  const padding = 20

  const points = data
    .map((d, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2)
      const y = height - padding - (d.count / max) * (height - padding * 2)
      return `${x},${y}`
    })
    .join(' ')

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Gráfico de tendencia de casos de los últimos 6 meses">
      <defs>
        <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(239 68 68)" stopOpacity={0.3} />
          <stop offset="100%" stopColor="rgb(239 68 68)" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#trendGradient)" />
      <polyline
        points={points}
        fill="none"
        stroke="rgb(239 68 68)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((d, i) => {
        const x = padding + (i / (data.length - 1)) * (width - padding * 2)
        return (
          <text
            key={d.month}
            x={x}
            y={height - 4}
            textAnchor="middle"
            className="fill-muted-foreground text-[8px]"
          >
            {d.month}
          </text>
        )
      })}
    </svg>
  )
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

  const trendData = selectedYear === 'all'
    ? (currentQuery.data?.trendData ?? [])
    : (historicalQuery.data?.trendData ?? [])

  const departmentStats = currentQuery.data?.departmentStats ?? []
  const maxDeptCount = departmentStats[0]?.count ?? 1

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight">HomicidiosUY</h2>
          <p className="text-xs text-muted-foreground">Estadísticas en tiempo real</p>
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
          <CardTitle className="text-sm font-medium">Últimos Casos</CardTitle>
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

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Tendencia de Casos</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="h-20 animate-pulse rounded bg-muted" />
          ) : (
            <TrendChart data={trendData} />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Top 5 Departamentos</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex flex-col gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-8 animate-pulse rounded bg-muted" />
              ))}
            </div>
          ) : departmentStats.length === 0 ? (
            <p className="py-2 text-center text-xs text-muted-foreground">Sin datos.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {departmentStats.map((d, i) => (
                <div key={d.department} className="flex items-center gap-2">
                  <span className="w-4 text-xs text-muted-foreground">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{d.department}</span>
                      <span className="font-medium">{d.count}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                        style={{ width: `${(d.count / maxDeptCount) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
