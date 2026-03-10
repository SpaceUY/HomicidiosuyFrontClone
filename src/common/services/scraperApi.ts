import { api } from './api'
import type { ExtractApisDto, ExtractionResult } from '@/common/types/api/homicides'

export async function extractApis(payload: ExtractApisDto): Promise<ExtractionResult> {
  const { data } = await api.post<ExtractionResult>('/scraper/extract-apis', payload)
  return data
}
