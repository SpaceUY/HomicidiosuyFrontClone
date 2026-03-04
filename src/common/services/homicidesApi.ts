import { api } from './api'
import type {
  HomicideData,
  HistoricalData,
  GeoJsonData,
  CounterResponse,
} from '@/common/types/api/homicides'

export async function getCurrentHomicides(): Promise<HomicideData> {
  const { data } = await api.get<HomicideData>('/homicides/current')
  return data
}

export async function getHistoricalHomicides(year: number): Promise<HistoricalData> {
  const { data } = await api.get<HistoricalData>(`/homicides/historical/${year}`)
  return data
}

export async function getDepartmentsGeo(): Promise<GeoJsonData> {
  const { data } = await api.get<GeoJsonData>('/homicides/geo/departments')
  return data
}

export async function getBarriosGeo(): Promise<GeoJsonData> {
  const { data } = await api.get<GeoJsonData>('/homicides/geo/barrios')
  return data
}

export async function getCounter(): Promise<CounterResponse> {
  const { data } = await api.get<CounterResponse>('/homicides/counter')
  return data
}
