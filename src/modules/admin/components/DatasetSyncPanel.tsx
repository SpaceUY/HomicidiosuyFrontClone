import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  useSyncAllDatasetsMutation,
  useSyncDatasetMutation,
} from '../hooks/useAdminQueries'
import type { DatasetKey, SyncAllResult } from '@/common/types/api/homicides'

const DATASETS: { key: DatasetKey; label: string }[] = [
  { key: 'current', label: 'Actual' },
  { key: 'historical-2025', label: 'Historico 2025' },
  { key: 'departments', label: 'Departamentos' },
  { key: 'barrios', label: 'Barrios' },
]

function statusBadge(status: 'ok' | 'error') {
  if (status === 'ok') {
    return <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-xs text-emerald-400">ok</span>
  }
  return <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-xs text-red-400">error</span>
}

export function DatasetSyncPanel() {
  const syncAll = useSyncAllDatasetsMutation()
  const syncOne = useSyncDatasetMutation()

  const result = syncAll.data as SyncAllResult | undefined

  return (
    <div className="rounded-xl bg-white/5 p-5">
      <h4 className="mb-3 text-sm font-semibold text-white/80">Sincronizacion de Datasets</h4>

      <Button
        onClick={() => syncAll.mutate()}
        disabled={syncAll.isPending}
        className="mb-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white"
      >
        <RefreshCw className={`size-4 ${syncAll.isPending ? 'animate-spin' : ''}`} />
        Sincronizar todos
      </Button>

      {syncAll.isError && (
        <p className="mb-3 text-xs text-red-400">
          Error al sincronizar: {syncAll.error.message}
        </p>
      )}

      {result && (
        <div className="mb-4 space-y-1">
          {DATASETS.map((ds) => (
            <div key={ds.key} className="flex items-center justify-between text-xs text-white/70">
              <span>{ds.label}</span>
              {statusBadge(result[ds.key])}
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {DATASETS.map((ds) => (
          <Button
            key={ds.key}
            variant="outline"
            size="sm"
            onClick={() => syncOne.mutate(ds.key)}
            disabled={syncOne.isPending}
            className="border-white/10 text-white/70 hover:text-white text-xs"
          >
            <RefreshCw className={`size-3 ${syncOne.isPending ? 'animate-spin' : ''}`} />
            {ds.label}
          </Button>
        ))}
      </div>

      {syncOne.isSuccess && (
        <p className="mt-2 text-xs text-emerald-400">Dataset sincronizado correctamente.</p>
      )}
      {syncOne.isError && (
        <p className="mt-2 text-xs text-red-400">Error: {syncOne.error.message}</p>
      )}
    </div>
  )
}
