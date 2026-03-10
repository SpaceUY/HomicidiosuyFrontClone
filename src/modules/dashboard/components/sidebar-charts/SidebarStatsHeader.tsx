import { BarChart3, ChevronRight } from 'lucide-react'

export function SidebarStatsHeader() {
  return (
    <div className="flex items-center justify-between rounded-xl bg-card p-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
          <BarChart3 className="size-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-bold">Estadisticas HomicidiosUY</h3>
          <p className="text-xs text-muted-foreground">Datos actualizados</p>
        </div>
      </div>
      <ChevronRight className="size-4 text-muted-foreground" />
    </div>
  )
}
