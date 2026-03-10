import type { WeaponTypeStat } from '../../data/sidebarCharts'

interface WeaponTypeDonutChartProps {
  data: WeaponTypeStat[]
}

export function WeaponTypeDonutChart({ data }: WeaponTypeDonutChartProps) {
  if (data.length === 0) return null

  const total = data.reduce((sum, d) => sum + d.count, 0)
  const size = 100
  const cx = size / 2
  const cy = size / 2
  const outerR = 40
  const innerR = 24

  // Build arc segments using reduce to avoid mutable variable
  const segments = data.reduce<
    (WeaponTypeStat & { startAngle: number; endAngle: number })[]
  >((acc, d) => {
    const prevEnd = acc.length > 0 ? acc[acc.length - 1].endAngle : -90
    const angle = (d.count / total) * 360
    return [...acc, { ...d, startAngle: prevEnd, endAngle: prevEnd + angle }]
  }, [])

  function polarToXY(angleDeg: number, r: number) {
    const rad = (angleDeg * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  function arcPath(startAngle: number, endAngle: number) {
    const outerStart = polarToXY(startAngle, outerR)
    const outerEnd = polarToXY(endAngle, outerR)
    const innerEnd = polarToXY(endAngle, innerR)
    const innerStart = polarToXY(startAngle, innerR)
    const largeArc = endAngle - startAngle > 180 ? 1 : 0

    return [
      `M ${outerStart.x} ${outerStart.y}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
      `L ${innerEnd.x} ${innerEnd.y}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
      'Z',
    ].join(' ')
  }

  return (
    <div className="flex items-center gap-3">
      <svg viewBox={`0 0 ${size} ${size}`} className="size-20 shrink-0">
        {segments.map((seg) => (
          <path key={seg.weapon} d={arcPath(seg.startAngle, seg.endAngle)} fill={seg.color} />
        ))}
        <text x={cx} y={cy - 2} textAnchor="middle" className="fill-foreground text-[12px] font-bold">
          {total}
        </text>
        <text x={cx} y={cy + 9} textAnchor="middle" className="fill-muted-foreground text-[7px]">
          Total
        </text>
      </svg>
      <div className="flex flex-col gap-1">
        {data.map((d) => (
          <div key={d.weapon} className="flex items-center gap-1.5">
            <div className="size-2 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-[10px] text-muted-foreground">{d.weapon}</span>
            <span className="ml-auto text-[10px] font-medium">{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
