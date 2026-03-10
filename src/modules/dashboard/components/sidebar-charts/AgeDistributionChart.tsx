import type { AgeRangeStat } from '../../data/sidebarCharts'

const BAR_COLORS: Record<string, string> = {
  '0-17': '#3b82f6',
  '18-29': '#22d3ee',
  '30-49': '#eab308',
  '50-69': '#a855f7',
  'N/A': '#6b7280',
}

interface AgeDistributionChartProps {
  data: AgeRangeStat[]
}

export function AgeDistributionChart({ data }: AgeDistributionChartProps) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.count))

  return (
    <div className="flex items-end justify-between gap-1" style={{ height: 80 }}>
      {data.map((d) => {
        const heightPct = (d.count / max) * 100
        return (
          <div key={d.ageRange} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] font-medium">{d.count}</span>
            <div className="w-full flex justify-center" style={{ height: 60 }}>
              <div
                className="w-3/4 rounded-t"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: BAR_COLORS[d.ageRange] ?? '#6b7280',
                  marginTop: 'auto',
                }}
              />
            </div>
            <span className="text-[9px] text-muted-foreground">{d.ageRange}</span>
          </div>
        )
      })}
    </div>
  )
}
