export interface HomicideCase {
  id: string
  date: string
  title: string
  description: string
  status: 'Homicidio' | 'Rapiña' | 'Ajuste de cuentas' | 'Femicidio'
  department: string
  coordinates: [number, number]
}

export interface CommunityTopic {
  id: string
  title: string
  category: 'area' | 'justicia' | 'otros'
  votes: number
  comments: number
  status: 'Activo' | 'Cerrado'
  author: string
  date: string
}

export type YearFilter = 'all' | '2026' | '2025'
export type Theme = 'dark' | 'light'
export type TopicTab = 'area' | 'justicia' | 'otros'
