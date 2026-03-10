import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getHomicidePoints,
  createHomicidePoint,
  updateHomicidePoint,
  deleteHomicidePoint,
  syncAllDatasets,
  syncDataset,
} from '@/common/services/adminApi'
import type {
  CreateHomicidePointDto,
  UpdateHomicidePointDto,
  DatasetKey,
} from '@/common/types/api/homicides'

const POINTS_KEY = ['homicide-points'] as const

export function useHomicidePointsQuery() {
  return useQuery({
    queryKey: POINTS_KEY,
    queryFn: getHomicidePoints,
  })
}

export function useCreateHomicidePointMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (dto: CreateHomicidePointDto) => createHomicidePoint(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POINTS_KEY })
    },
  })
}

export function useUpdateHomicidePointMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateHomicidePointDto }) =>
      updateHomicidePoint(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POINTS_KEY })
    },
  })
}

export function useDeleteHomicidePointMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteHomicidePoint(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: POINTS_KEY })
    },
  })
}

export function useSyncAllDatasetsMutation() {
  return useMutation({
    mutationFn: syncAllDatasets,
  })
}

export function useSyncDatasetMutation() {
  return useMutation({
    mutationFn: (dataset: DatasetKey) => syncDataset(dataset),
  })
}
