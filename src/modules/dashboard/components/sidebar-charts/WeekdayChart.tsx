import type { WeekdayStat } from '../../data/sidebarCharts'

interface WeekdayChartProps {
  data: WeekdayStat[]
}

export function WeekdayChart({ data }: WeekdayChartProps) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.count))
  const width = 240
  const height = 80
  const padX = 12
  const padTop = 8
  const padBottom = 16

  const chartW = width - padX * 2
  const chartH = height - padTop - padBottom

  const points = data.map((d, i) => {
    const x = padX + (i / (data.length - 1)) * chartW
    const y = padTop + chartH - (d.count / max) * chartH
    return { x, y }
  })

  const line = points.map((p) => `${p.x},${p.y}`).join(' ')
  const area = `${padX},${padTop + chartH} ${line} ${padX + chartW},${padTop + chartH}`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label="Weekday distribution chart"
    >
      <defs>
        <linearGradient id="weekdayGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#weekdayGrad)" />
      <polyline
        points={line}
        fill="none"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle key={data[i].weekday} cx={p.x} cy={p.y} r="3" fill="#ef4444" />
      ))}
      {data.map((d, i) => {
        const x = padX + (i / (data.length - 1)) * chartW
        return (
          <text
            key={d.weekday}
            x={x}
            y={height - 2}
            textAnchor="middle"
            className="fill-muted-foreground text-[8px]"
          >
            {d.weekday}
          </text>
        )
      })}
    </svg>
  )
}
