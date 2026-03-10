import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface SidebarChartCardProps {
  icon: LucideIcon
  iconColor?: string
  title: string
  subtitle?: string
  children: ReactNode
}

export function SidebarChartCard({
  icon: Icon,
  iconColor = 'text-purple-400',
  title,
  subtitle,
  children,
}: SidebarChartCardProps) {
  return (
    <div className="rounded-xl bg-card p-4">
      <div className="mb-3 flex items-center gap-2">
        <Icon className={`size-4 ${iconColor}`} />
        <div>
          <h4 className="text-xs font-semibold">{title}</h4>
          {subtitle && (
            <p className="text-[10px] text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="rounded-lg bg-muted/50 p-3">{children}</div>
    </div>
  )
}
