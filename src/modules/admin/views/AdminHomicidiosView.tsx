import { lazy, Suspense, useState, useCallback } from 'react'
import { Activity, AlertCircle, CheckCircle } from 'lucide-react'
import {
  useHomicidePointsQuery,
  useCreateHomicidePointMutation,
  useUpdateHomicidePointMutation,
  useDeleteHomicidePointMutation,
} from '../hooks/useAdminQueries'
import { useCurrentHomicides } from '@/common/hooks/useHomicidesQueries'
import { HomicidiosForm } from '../components/HomicidiosForm'
import { UltimosAgregadosList } from '../components/UltimosAgregadosList'
import { EditPointSheet } from '../components/EditPointSheet'
import { DatasetSyncPanel } from '../components/DatasetSyncPanel'
import type { HomicidePoint, CreateHomicidePointDto, UpdateHomicidePointDto } from '@/common/types/api/homicides'

const AdminMap = lazy(() =>
  import('../components/AdminMap').then((m) => ({ default: m.AdminMap })),
)

export function AdminHomicidiosView() {
  const { data: points = [], isLoading, error, refetch } = useHomicidePointsQuery()
  const { data: currentData } = useCurrentHomicides()
  const incidents = currentData?.raw.incidents ?? []

  const createMutation = useCreateHomicidePointMutation()
  const updateMutation = useUpdateHomicidePointMutation()
  const deleteMutation = useDeleteHomicidePointMutation()

  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [editingPoint, setEditingPoint] = useState<HomicidePoint | null>(null)
  const [editOpen, setEditOpen] = useState(false)

  const handleMapClick = useCallback((coords: { lat: number; lng: number }) => {
    setSelectedCoords(coords)
  }, [])

  function handleCreate(dto: CreateHomicidePointDto) {
    createMutation.mutate(dto, {
      onSuccess: () => setSelectedCoords(null),
    })
  }

  function handleEdit(point: HomicidePoint) {
    setEditingPoint(point)
    setEditOpen(true)
  }

  function handleSaveEdit(id: string, data: UpdateHomicidePointDto) {
    updateMutation.mutate({ id, data }, {
      onSuccess: () => {
        setEditOpen(false)
        setEditingPoint(null)
      },
    })
  }

  function handleDelete(id: string) {
    if (!window.confirm('Eliminar este punto? Esta accion no se puede deshacer.')) return
    deleteMutation.mutate(id)
  }

  return (
    <div className="space-y-6">
      {/* Mutation feedback */}
      {createMutation.isSuccess && (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400" role="alert">
          <CheckCircle className="size-4 shrink-0" />
          Homicidio publicado correctamente.
        </div>
      )}
      {createMutation.isError && (
        <div className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400" role="alert">
          <AlertCircle className="size-4 shrink-0" />
          Error al publicar: {createMutation.error.message}
        </div>
      )}
      {deleteMutation.isError && (
        <div className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400" role="alert">
          <AlertCircle className="size-4 shrink-0" />
          Error al eliminar: {deleteMutation.error.message}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-600/20">
              <Activity className="size-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{points.length}</p>
              <p className="text-xs text-white/60">Puntos Admin</p>
            </div>
          </div>
        </div>

        <DatasetSyncPanel />
      </div>

      {/* Gestion de Puntos */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-white/90">
          Gestion de Puntos (Mapa 2026)
        </h3>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-xl bg-white/5 p-5">
            <HomicidiosForm
              onSubmit={handleCreate}
              isSubmitting={createMutation.isPending}
              initialCoords={selectedCoords}
            />
          </div>
          <div className="h-[400px] rounded-xl overflow-hidden xl:h-auto xl:min-h-[400px]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center bg-white/5 rounded-xl">
                  <p className="text-sm text-white/60">Cargando mapa...</p>
                </div>
              }
            >
              <AdminMap
                points={points}
                incidents={incidents}
                onMapClick={handleMapClick}
                selectedCoords={selectedCoords}
              />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Ultimos Agregados */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-white/90">
          Ultimos Agregados
        </h3>
        <div aria-live="polite">
          <UltimosAgregadosList
            points={points}
            isLoading={isLoading}
            error={error}
            onRefetch={() => refetch()}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Edit Sheet */}
      <EditPointSheet
        point={editingPoint}
        open={editOpen}
        onOpenChange={setEditOpen}
        onSave={handleSaveEdit}
        isSaving={updateMutation.isPending}
      />
    </div>
  )
}
