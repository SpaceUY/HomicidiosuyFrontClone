import { MapPin, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { HomicidePoint } from '@/common/types/api/homicides'

const MAX_RECENT_ITEMS = 10

interface UltimosAgregadosListProps {
  points: HomicidePoint[]
  isLoading?: boolean
  error?: Error | null
  onRefetch?: () => void
  onEdit?: (point: HomicidePoint) => void
  onDelete?: (id: string) => void
}

export function UltimosAgregadosList({
  points,
  isLoading,
  error,
  onRefetch,
  onEdit,
  onDelete,
}: UltimosAgregadosListProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-lg bg-white/5" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-500/10 p-4 text-sm text-red-400">
        <p>Error loading points: {error.message}</p>
        {onRefetch && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRefetch}
            className="mt-2 text-red-400 hover:text-red-300"
          >
            Retry
          </Button>
        )}
      </div>
    )
  }

  const sorted = [...points]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, MAX_RECENT_ITEMS)

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-white/60">No hay puntos creados aun.</p>
    )
  }

  return (
    <div className="space-y-2">
      {sorted.map((point) => (
        <div
          key={point.id}
          className="flex items-start gap-3 rounded-lg bg-white/5 p-3"
        >
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-purple-600/20">
            <MapPin className="size-4 text-purple-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white/90">
              {point.department} - {point.address}
            </p>
            {point.description && (
              <p className="truncate text-xs text-white/60">
                {point.description}
              </p>
            )}
            <div className="mt-1 flex items-center gap-3 text-xs text-white/60">
              <span>{point.date}</span>
              <span>{point.weapon}</span>
              <span>{point.gender}, {point.age} anios</span>
            </div>
          </div>
          <div className="flex shrink-0 gap-1">
            {onEdit && (
              <Button
                variant="ghost"
                size="sm"
                className="size-8 p-0 text-white/40 hover:text-white"
                onClick={() => onEdit(point)}
              >
                <Pencil className="size-3.5" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                className="size-8 p-0 text-white/40 hover:text-red-400"
                onClick={() => onDelete(point.id)}
              >
                <Trash2 className="size-3.5" />
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
