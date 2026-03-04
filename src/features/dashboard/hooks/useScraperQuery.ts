import { useMutation } from '@tanstack/react-query'
import { extractApis } from '@/common/services/scraperApi'

export function useExtractApisMutation() {
  return useMutation({
    mutationFn: extractApis,
  })
}
