// Types derived from ../homicidios-back/docs/api-reference.yml

export interface Incident {
  id: string
  lat: number
  lon: number
  dept: string
  address: string
  date: string
  desc: string
  source?: string
  gender: string
  age: string | number
  weapon: string
}

export interface Demographics {
  men: number
  women: number
  minors: number
}

export interface BarrioData {
  name: string
  count: number
}

export interface DepartmentCrimes {
  total: number
  barrios: BarrioData[]
}

export interface HomicideData {
  crimes: Record<string, DepartmentCrimes>
  demographics: Demographics
  incidents: Incident[]
  lastUpdate: string
}

export interface HistoricalData {
  incidents: Incident[]
}

export interface GeoJsonFeature {
  type: 'Feature'
  properties: Record<string, unknown>
  geometry: {
    type: string
    coordinates: unknown
  }
}

export interface GeoJsonData {
  type: 'FeatureCollection'
  features: GeoJsonFeature[]
}

export interface CounterResponse {
  status: string
  count: number
}

export interface CreateIncidentDto {
  dept: string
  address: string
  date: string
  age: string
  gender: string
  weapon: string
  source: string
  desc: string
}

// --- Homicide Points (admin CRUD) ---

export type HomicideGender = 'Hombre' | 'Mujer' | 'Otro'

export type HomicideWeapon =
  | 'Arma de Fuego'
  | 'Arma Blanca'
  | 'Objeto'
  | 'Otras'
  | 'Desconocido'

export interface HomicidePoint {
  id: string
  department: string
  address: string
  date: string
  gender: HomicideGender
  age: number
  weapon: HomicideWeapon
  sourceUrl?: string
  description?: string
  lat: number
  lng: number
  createdAt: string
}

export interface CreateHomicidePointDto {
  department: string
  address: string
  date: string
  gender: HomicideGender
  age: number
  weapon: HomicideWeapon
  sourceUrl?: string
  description?: string
  lat: number
  lng: number
}

export type UpdateHomicidePointDto = Partial<CreateHomicidePointDto>

// --- Data Store ---

export type DatasetKey = 'current' | 'historical-2025' | 'departments' | 'barrios'

export interface SyncAllResult {
  current: 'ok' | 'error'
  'historical-2025': 'ok' | 'error'
  departments: 'ok' | 'error'
  barrios: 'ok' | 'error'
}

export interface ExtractApisDto {
  url: string
  maxDepth?: number
}

export interface ApiEndpoint {
  method: string
  url: string
  headers?: Record<string, string>
  bodySchema?: Record<string, unknown>
  queryParams?: Record<string, unknown>
  description?: string
}

export interface ExtractionResult {
  sourceUrl: string
  endpoints: ApiEndpoint[]
  extractedAt: string
  javascriptFilesAnalyzed: number
  metadata?: Record<string, unknown>
}
