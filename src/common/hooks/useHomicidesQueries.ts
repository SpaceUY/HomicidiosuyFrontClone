import { useQuery } from '@tanstack/react-query'
import {
  getCurrentHomicides,
  getHistoricalHomicides,
  getDepartmentsGeo,
  getBarriosGeo,
  getCounter,
} from '@/common/services/homicidesApi'
import type { HomicideData, Incident } from '@/common/types/api/homicides'

export interface HomicideCase {
  id: string
  date: string
  title: string
  description: string
  status: 'Homicidio' | 'Rapiña' | 'Ajuste de cuentas' | 'Femicidio'
  department: string
  coordinates: [number, number]
}

/** Map a backend Incident to the frontend HomicideCase shape used by UI components. */
function toHomicideCase(incident: Incident): HomicideCase {
  return {
    id: incident.id,
    date: incident.date,
    title: `${incident.desc.slice(0, 60)}${incident.desc.length > 60 ? '...' : ''}`,
    description: incident.desc,
    status: mapWeaponToStatus(incident.weapon),
    department: incident.dept,
    coordinates: [incident.lat, incident.lon],
  }
}

function mapWeaponToStatus(weapon: string): HomicideCase['status'] {
  const lower = weapon.toLowerCase()
  if (lower.includes('femicidio')) return 'Femicidio'
  if (lower.includes('rapiña') || lower.includes('rapina')) return 'Rapiña'
  if (lower.includes('ajuste')) return 'Ajuste de cuentas'
  return 'Homicidio'
}

/** Derive top departments sorted by total crimes descending. */
function deriveDepartmentStats(data: HomicideData) {
  return Object.entries(data.crimes)
    .map(([department, crimes]) => ({ department, count: crimes.total }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
}

/** Derive monthly trend data from incidents (last 6 months). */
function deriveTrendData(incidents: Incident[]) {
  const MONTH_NAMES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
  const counts = new Map<string, number>()

  for (const inc of incidents) {
    const d = new Date(inc.date)
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, '0')}`
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  return Array.from(counts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, count]) => {
      const month = Number(key.split('-')[1])
      return { month: MONTH_NAMES[month], count }
    })
}

export function useCurrentHomicides() {
  return useQuery({
    queryKey: ['homicides', 'current'],
    queryFn: getCurrentHomicides,
    select: (data) => ({
      raw: data,
      cases: data.incidents.map(toHomicideCase),
      departmentStats: deriveDepartmentStats(data),
      trendData: deriveTrendData(data.incidents),
      demographics: data.demographics,
      lastUpdate: data.lastUpdate,
    }),
  })
}

export function useHistoricalHomicides(year: number | null) {
  return useQuery({
    queryKey: ['homicides', 'historical', year],
    queryFn: () => getHistoricalHomicides(year!),
    enabled: year != null && year > 0,
    select: (data) => ({
      cases: data.incidents.map(toHomicideCase),
      trendData: deriveTrendData(data.incidents),
    }),
  })
}

export function useDepartmentsGeo() {
  return useQuery({
    queryKey: ['homicides', 'geo', 'departments'],
    queryFn: getDepartmentsGeo,
  })
}

export function useBarriosGeo() {
  return useQuery({
    queryKey: ['homicides', 'geo', 'barrios'],
    queryFn: getBarriosGeo,
  })
}

export function useCounter() {
  return useQuery({
    queryKey: ['homicides', 'counter'],
    queryFn: getCounter,
  })
}
