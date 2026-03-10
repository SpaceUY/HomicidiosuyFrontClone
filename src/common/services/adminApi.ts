import { api } from './api'
import type {
  HomicidePoint,
  CreateHomicidePointDto,
  UpdateHomicidePointDto,
  SyncAllResult,
  DatasetKey,
} from '@/common/types/api/homicides'

// --- Homicide Points CRUD ---

export async function getHomicidePoints(): Promise<HomicidePoint[]> {
  const { data } = await api.get<HomicidePoint[]>('/homicide-points')
  return data
}

export async function getHomicidePoint(id: string): Promise<HomicidePoint> {
  const { data } = await api.get<HomicidePoint>(`/homicide-points/${id}`)
  return data
}

export async function createHomicidePoint(
  body: CreateHomicidePointDto,
): Promise<HomicidePoint> {
  const { data } = await api.post<HomicidePoint>('/homicide-points', body)
  return data
}

export async function updateHomicidePoint(
  id: string,
  body: UpdateHomicidePointDto,
): Promise<HomicidePoint> {
  const { data } = await api.patch<HomicidePoint>(
    `/homicide-points/${id}`,
    body,
  )
  return data
}

export async function deleteHomicidePoint(id: string): Promise<void> {
  await api.delete(`/homicide-points/${id}`)
}

// --- Data Store Sync ---

export async function syncAllDatasets(): Promise<SyncAllResult> {
  const { data } = await api.post<SyncAllResult>('/data-store/sync')
  return data
}

export async function syncDataset(dataset: DatasetKey): Promise<void> {
  await api.post(`/data-store/sync/${dataset}`)
}
