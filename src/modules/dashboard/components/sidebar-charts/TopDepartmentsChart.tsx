import type { DepartmentStat } from '../../data/sidebarCharts'

interface TopDepartmentsChartProps {
  data: DepartmentStat[]
}

export function TopDepartmentsChart({ data }: TopDepartmentsChartProps) {
  if (data.length === 0) return null
  const max = data[0].count

  return (
    <div className="flex flex-col gap-2">
      {data.map((d) => (
        <div key={d.department} className="flex items-center gap-2">
          <span className="w-20 truncate text-xs text-muted-foreground">
            {d.department}
          </span>
          <div className="flex-1">
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all"
                style={{ width: `${(d.count / max) * 100}%` }}
              />
            </div>
          </div>
          <span className="w-6 text-right text-xs font-medium">{d.count}</span>
        </div>
      ))}
    </div>
  )
}
