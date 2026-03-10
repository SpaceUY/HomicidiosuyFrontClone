export interface TimelinePoint {
  label: string
  count: number
}

export interface DepartmentStat {
  department: string
  count: number
}

export interface AgeRangeStat {
  ageRange: '0-17' | '18-29' | '30-49' | '50-69' | 'N/A'
  count: number
}

export interface WeekdayStat {
  weekday: 'Lun' | 'Mar' | 'Mie' | 'Jue' | 'Vie' | 'Sab' | 'Dom'
  count: number
}

export interface WeaponTypeStat {
  weapon: string
  count: number
  color: string
}

export const timelineData: TimelinePoint[] = [
  { label: 'Abr 25', count: 14 },
  { label: 'May 25', count: 18 },
  { label: 'Jun 25', count: 10 },
  { label: 'Jul 25', count: 22 },
  { label: 'Ago 25', count: 16 },
  { label: 'Sep 25', count: 12 },
  { label: 'Oct 25', count: 20 },
  { label: 'Nov 25', count: 9 },
  { label: 'Dic 25', count: 15 },
  { label: 'Ene 26', count: 11 },
  { label: 'Feb 26', count: 7 },
  { label: 'Mar 26', count: 4 },
]

export const topDepartments: DepartmentStat[] = [
  { department: 'Montevideo', count: 42 },
  { department: 'Canelones', count: 12 },
  { department: 'Durazno', count: 8 },
  { department: 'Salto', count: 7 },
  { department: 'San Jose', count: 5 },
]

export const ageDistribution: AgeRangeStat[] = [
  { ageRange: '0-17', count: 6 },
  { ageRange: '18-29', count: 28 },
  { ageRange: '30-49', count: 22 },
  { ageRange: '50-69', count: 9 },
  { ageRange: 'N/A', count: 5 },
]

export const weekdayData: WeekdayStat[] = [
  { weekday: 'Lun', count: 8 },
  { weekday: 'Mar', count: 12 },
  { weekday: 'Mie', count: 10 },
  { weekday: 'Jue', count: 7 },
  { weekday: 'Vie', count: 15 },
  { weekday: 'Sab', count: 18 },
  { weekday: 'Dom', count: 14 },
]

export const weaponTypes: WeaponTypeStat[] = [
  { weapon: 'Arma de fuego', count: 38, color: '#ef4444' },
  { weapon: 'Arma blanca', count: 14, color: '#f97316' },
  { weapon: 'Objetos contundentes', count: 6, color: '#eab308' },
  { weapon: 'No especificado', count: 8, color: '#6b7280' },
  { weapon: 'Otros', count: 4, color: '#8b5cf6' },
]
