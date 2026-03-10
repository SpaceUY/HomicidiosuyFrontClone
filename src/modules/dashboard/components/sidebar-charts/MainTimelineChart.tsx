import type { TimelinePoint } from '../../data/sidebarCharts'

interface MainTimelineChartProps {
  data: TimelinePoint[]
}

export function MainTimelineChart({ data }: MainTimelineChartProps) {
  if (data.length === 0) return null

  const max = Math.max(...data.map((d) => d.count))
  const width = 280
  const height = 120
  const padX = 16
  const padTop = 12
  const padBottom = 20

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
      aria-label="Timeline chart showing homicide trend over time"
    >
      <defs>
        <linearGradient id="timelineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#timelineGrad)" />
      <polyline
        points={line}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle key={data[i].label} cx={p.x} cy={p.y} r="2.5" fill="#22d3ee" />
      ))}
      {data.map((d, i) => {
        // Show every other label to avoid crowding
        if (i % 2 !== 0 && i !== data.length - 1) return null
        const x = padX + (i / (data.length - 1)) * chartW
        return (
          <text
            key={d.label}
            x={x}
            y={height - 4}
            textAnchor="middle"
            className="fill-muted-foreground text-[7px]"
          >
            {d.label}
          </text>
        )
      })}
    </svg>
  )
}
