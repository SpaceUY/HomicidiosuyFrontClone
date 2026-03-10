---
name: 002_homicidios-backend-integration.md
overview: Connect the HomicidiosUY React frontend to the homicidios-back backend API (see `../homicidios-back/docs/api-reference.yml`) using Axios + TanStack React Query, replacing mock data in the dashboard with live homicide and GeoJSON data.
todos:
  - id: read-api-reference-and-context
    content: Read `../homicidios-back/docs/api-reference.yml` and existing frontend architecture/rules to understand available endpoints, types, and where the dashboard UI will consume data.
    status: pending
  - id: setup-api-env-and-axios-instance
    content: Define API base URL env variables and create a shared Axios instance with interceptors under `src/common/services/api`.
    status: pending
  - id: define-shared-api-types
    content: Create TypeScript types in `src/common/types/api/homicides.ts` mirroring the backend schemas (HomicideData, HistoricalData, Incident, Demographics, DepartmentCrimes, BarrioData, GeoJsonData, CounterResponse, ExtractionResult, ApiEndpoint).
    status: pending
  - id: implement-homicides-api-client
    content: Implement typed API client functions in `src/common/services/homicidesApi.ts` for all homicides module endpoints.
    status: pending
  - id: implement-scraper-api-client
    content: Implement typed API client functions in `src/common/services/scraperApi.ts` for `/scraper/extract-apis`.
    status: pending
  - id: setup-react-query-provider
    content: Ensure a global React Query `QueryClientProvider` is configured at the app root with sane defaults and devtools in dev mode.
    status: pending
  - id: create-react-query-hooks
    content: Create React Query hooks in `src/features/dashboard/hooks` that wrap homicides and scraper API calls with loading/error/empty handling.
    status: pending
  - id: wire-dashboard-ui-to-api
    content: Replace dashboard mock data (incidents, department stats, demographics, GeoJSON, counter) with real data from the API hooks, keeping UI/UX consistent.
    status: pending
  - id: handle-edge-cases-and-resilience
    content: Add robust error states, retry policies, and empty-state UX for all key queries, following project data-fetching rules.
    status: pending
  - id: tests-and-feature-docs
    content: Add basic tests for hooks/services and document the new integration in `docs/features.md` (feature entry for frontend–backend integration).
    status: pending
isProject: false
---

## Objetivo

Connect the HomicidiosUY frontend dashboard to the homicidios-back backend so that all key visualizations and maps use **live data** instead of mocks, using:

- **Backend API reference**: `../homicidios-back/docs/api-reference.yml`
- **Frontend stack rules**: React + TypeScript + Vite, Axios, TanStack React Query, Zustand, Tailwind, Shadcn (see `.cursor/rules/frontend.mdc` and `.cursor/rules/data-fetching-and-api.mdc`)
- **Claude agents**: primarily `.claude/agents/frontend-developer.md` (and optionally `typescript-pro` for types)

The result should be a clean, typed API layer, React Query hooks, and a dashboard wired to real homicide and GeoJSON data.

## API y modelos de datos (según `api-reference.yml`)

- **Base URL**
  - `baseUrl: "/"` (the final base host/port should come from env, e.g. `VITE_API_BASE_URL`).
- **Módulo `homicides`**
  - `GET /homicides/current` → `HomicideData`
    - `crimes: Record<string, DepartmentCrimes>`
    - `demographics: Demographics`
    - `incidents: Incident[]`
    - `lastUpdate: string`
  - `GET /homicides/historical/:year` → `HistoricalData`
    - `incidents: Incident[]`
    - `year` comes from route param.
  - `GET /homicides/geo/departments` → `GeoJsonData`
  - `GET /homicides/geo/barrios` → `GeoJsonData`
  - `GET /homicides/counter` → `CounterResponse`
- **Módulo `scraper`**
  - `POST /scraper/extract-apis` (body `ExtractApisDto`) → `ExtractionResult`
- **Tipos clave** (a map for TS interfaces)
  - `Incident` (id, lat, lon, dept, address, date, desc, source?, gender, age, weapon)
  - `Demographics` (men, women, minors)
  - `DepartmentCrimes` (total, barrios: BarrioData[])
  - `BarrioData` (name, count)
  - `GeoJsonData` / `GeoJsonFeature` (FeatureCollection, features geometry/properties)
  - `CounterResponse` (status, count)
  - `ExtractionResult` (sourceUrl, endpoints: ApiEndpoint[], extractedAt, javascriptFilesAnalyzed, metadata?)
  - `ApiEndpoint` (method, url, headers?, bodySchema?, queryParams?, description?)

Claude debe usar este archivo como **fuente de verdad** para los tipos y rutas.

## Arquitectura de integración frontend–backend

- **Capas propuestas**
  - `src/common/services/api.ts`
    - Shared Axios instance (`api`) with `baseURL` and interceptors.
  - `src/common/types/api/homicides.ts`
    - TS types que reflejan los esquemas del backend (derive directly from `api-reference.yml`).
  - `src/common/services/homicidesApi.ts`
    - Thin, typed wrappers over Axios for the `homicides` module endpoints.
  - `src/common/services/scraperApi.ts`
    - Thin, typed wrappers for the `scraper` module (`/scraper/extract-apis`).
  - `src/common/providers/QueryClientProvider.tsx` (o similar)
    - Encapsula `QueryClient` y `QueryClientProvider` con configuración global.
  - `src/features/dashboard/hooks/useHomicidesQueries.ts`
    - React Query hooks oriented to UI needs (current, by year, geo data, counter).
  - `src/features/dashboard/hooks/useScraperQuery.ts`
    - Hook para el endpoint de scraper, si se expone en UI.
- **Integración con UI existente**
  - Si ya existe `src/features/dashboard/data/*.ts` con mocks, el objetivo es:
    - Mantener la misma **forma de datos** donde tenga sentido.
    - Reemplazar la fuente de datos por los hooks de React Query.
  - Componentes relevantes (según planes previos):
    - `LeftSidebar` → stats por departamento, últimos casos, tendencia.
    - `MapSection` → markers e información geoespacial.
    - `RightSidebar` → puede usar el contador o endpoints derivados más adelante.

## Pasos de implementación

### 1. Leer contexto y API

- Revisar:
  - `../homicidios-back/docs/api-reference.yml` (ya cargado en esta sesión).
  - `.cursor/rules/frontend.mdc` y `.cursor/rules/data-fetching-and-api.mdc`.
  - Estructura actual de `src/` (en especial `features/dashboard`, `common`, `views`).
- Confirmar si ya existe:
  - Algún Axios instance global.
  - Algún `QueryClientProvider` y hooks basados en React Query.

### 2. Configurar entorno y Axios

- **Env**
  - Añadir variables (no exponer secretos):
    - `VITE_API_BASE_URL` (ejemplo `http://localhost:3000` o similar).
  - Asegurarse de que el backend acepte CORS en dev.
- **Instancia Axios (`src/common/services/api.ts`)**
  - Crear instancia `api` con:
    - `baseURL: import.meta.env.VITE_API_BASE_URL ?? "/"`.
    - `timeout` razonable.
  - Interceptor de request:
    - Inyectar `Authorization` si en el futuro se usa auth (por ahora opcional y preparado).
  - Interceptor de response:
    - Manejar 401/403 (log, redirección futura a `/login`).
    - Normalizar errores (por ejemplo, devolver un objeto con `message`, `status`, `details`).

### 3. Definir tipos compartidos

- Crear `src/common/types/api/homicides.ts` con interfaces alineadas al YAML:
  - `HomicideData`, `HistoricalData`, `Incident`, `Demographics`,
    `DepartmentCrimes`, `BarrioData`, `GeoJsonData`, `GeoJsonFeature`,
    `CounterResponse`, `ExtractApisDto`, `ExtractionResult`, `ApiEndpoint`.
- Usar tipos estrictos:
  - `age` como `string | number`.
  - `GeoJsonFeature.geometry` como objeto con `type` y `coordinates` (puede ser genérico si no se necesita el detalle exacto).
- Exportar estos tipos para uso en servicios y hooks.

### 4. Implementar clientes de API

- **`src/common/services/homicidesApi.ts`**
  - Implementar funciones:
    - `getCurrentHomicides(): Promise<HomicideData>`
      - GET `/homicides/current`.
    - `getHistoricalHomicides(year: number): Promise<HistoricalData>`
      - GET `/homicides/historical/${year}`.
    - `getDepartmentsGeo(): Promise<GeoJsonData>`
      - GET `/homicides/geo/departments`.
    - `getBarriosGeo(): Promise<GeoJsonData>`
      - GET `/homicides/geo/barrios`.
    - `getCounter(): Promise<CounterResponse>`
      - GET `/homicides/counter`.
  - Todas deben:
    - Usar la instancia `api`.
    - Tipar correctamente `response.data`.
    - Manejar errores a nivel de React Query (dejar throw, no swal/alert aquí).
- **`src/common/services/scraperApi.ts`**
  - Implementar:
    - `extractApis(payload: ExtractApisDto): Promise<ExtractionResult>`
      - POST `/scraper/extract-apis`.
  - Idem, usando Axios instance y tipos definidos.

### 5. Configurar React Query global

- Verificar si ya existe un `QueryClient`:
  - Si no existe, crear `src/common/providers/QueryProvider.tsx`:
    - `const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 5 * 60 * 1000, retry: 1 }}});`
    - Exportar componente `AppQueryProvider` que wrappea `QueryClientProvider`.
  - Integrar en `src/main.tsx` (o equivalente) para envolver tu `<App />`:
    - `AppQueryProvider` y, opcionalmente, React Query Devtools en modo dev.

### 6. Crear hooks de React Query para homicidios

- En `src/features/dashboard/hooks/useHomicidesQueries.ts`:
  - `useCurrentHomicides()`
    - `useQuery` con `queryKey: ['homicides', 'current']` y `queryFn: getCurrentHomicides`.
  - `useHistoricalHomicides(year: number)`
    - `queryKey: ['homicides', 'historical', year]`.
  - `useDepartmentsGeo()`
    - `queryKey: ['homicides', 'geo', 'departments']`.
  - `useBarriosGeo()`
    - `queryKey: ['homicides', 'geo', 'barrios']`.
  - `useCounter()`
    - `queryKey: ['homicides', 'counter']`.
- En `src/features/dashboard/hooks/useScraperQuery.ts`:
  - `useExtractApisMutation()`
    - `useMutation` con `mutationFn: extractApis`.
- Cada hook debe exponer:
  - `data`, `isLoading`, `isError`, `error`, y helpers si aplica (por ejemplo, datos transformados para chart/map).

### 7. Cablear la UI del dashboard a los hooks

- **Mapa (`MapSection`)**
  - Reemplazar datos mock de ubicación por:
    - `useDepartmentsGeo()` y/o `useBarriosGeo()` para polígonos.
    - `useCurrentHomicides()` para markers de `Incident`.
  - Transformar `Incident[]` a:
    - Markers con `lat`, `lon`, y popups con `dept`, `date`, `weapon`, etc.
- **Sidebar izquierda (`LeftSidebar`)**
  - `useCurrentHomicides()` o `useHistoricalHomicides(selectedYear)`:
    - Lista de “últimos casos” basada en `incidents` ordenados por fecha.
    - “Top 5 departamentos” usando `crimes: Record<string, DepartmentCrimes>`.
    - Gráfico de tendencia (si el backend no expone series, derivar a partir de `incidents` por mes).
- **Sidebar derecha (`RightSidebar`)**
  - Opcional para este plan:
    - Usar `useCounter()` para mostrar un “visit counter” o métrica destacada.
    - Dejar endpoints de `scraper` listos para futuras herramientas de descubrimiento de APIs (solo hook implementado de momento).
- Asegurar que el estado global (por ejemplo, `selectedYear` via Zustand) alimente los hooks de `useHistoricalHomicides`.

### 8. Manejo de errores, vacíos y UX

- Para cada componente que consuma un hook de React Query:
  - Mostrar skeletons o spinners cuando `isLoading` sea true.
  - Mostrar mensajes de error claros cuando `isError` sea true, sin bloquear toda la UI.
  - Manejar estados vacíos (por ejemplo, sin incidentes para un año dado).
- Configurar políticas de reintento:
  - Para datos críticos (current/historical): `retry` bajo y `refetchOnWindowFocus` según UX deseada.
  - Para GeoJSON, reintentos limitados; si falla, permitir que el resto del dashboard siga funcionando.

### 9. Tests y documentación

- **Tests**
  - Tests de unidad para:
    - `homicidesApi` y `scraperApi` (mockear Axios).
    - Hooks básicos con React Query + testing library (usar `QueryClientProvider` en pruebas).
- **Documentación (`docs/features.md`)**
  - Añadir una nueva sección de feature:
    - Título: “Frontend–Backend integration for Homicidios Dashboard”.
    - Contexto y objetivo (por qué se conecta el dashboard al backend).
    - Alcance funcional (qué vistas y componentes consumen datos reales).
    - Impacto técnico:
      - Nuevos servicios (`homicidesApi`, `scraperApi`), tipos compartidos, configuración de React Query/Axios.
    - UI/UX: pantallas afectadas y componentes principales.
    - Rollout y riesgos (dependencia del backend, manejo de caídas).
    - Testing: resumen de casos clave y cualquier limitación conocida.

## Notas para ejecución con Claude

- Este plan está pensado para que lo ejecute principalmente el agente `frontend-developer` de `.claude`, con apoyo opcional de `typescript-pro` para refinar tipos.
- Respeta siempre las reglas de:
  - `.cursor/rules/frontend.mdc` (stack, estilo, testing).
  - `.cursor/rules/data-fetching-and-api.mdc` (React Query + Axios).
  - `.cursor/rules/feature-documentation.mdc` (entrada obligatoria en `docs/features.md`).
- No modificar el backend; asumir que la API reference es la fuente de verdad para contratos.