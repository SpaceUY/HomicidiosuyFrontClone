---
name: 006_admin-panel-backend-integration
overview: Connect the admin panel module to the homicidios backend API (data-store and homicide-points) so moderators can create, list, edit, delete homicide points and trigger dataset syncs from the UI.
todos:
  - id: api-types-admin
    content: Define/extend TypeScript API types for homicide-points CRUD and data-store endpoints based on docs/api-reference.yml.
    status: pending
  - id: api-client-admin
    content: Add an admin API client (or extend homicidesApi) with typed functions for homicide-points and data-store endpoints, using a shared base URL config.
    status: pending
  - id: hooks-admin-queries
    content: Create React Query hooks in the admin module for listing, creating, updating, deleting homicide points and triggering dataset syncs.
    status: pending
  - id: wire-form-to-create
    content: Wire the Homicidios admin form (Gestión de Puntos) to POST /homicide-points, including validation and success/error UI states.
    status: pending
  - id: wire-list-and-map
    content: Connect Últimos Agregados and AdminMap to backend data (GET /homicide-points and/or /homicides/current) so they reflect real server state.
    status: pending
  - id: dataset-sync-actions
    content: Expose UI actions in the admin panel to call /data-store/sync and /data-store/sync/:dataset with clear feedback.
    status: pending
  - id: edit-delete-admin-points
    content: Add basic edit/delete flows for homicide points using PATCH/DELETE /homicide-points/:id.
    status: pending
  - id: docs-and-validation
    content: Document the admin–backend integration in docs/features.md and ensure lint/build/tests pass.
    status: pending
isProject: false
---

## Goal

Connect the **admin panel** (`src/modules/admin/`) with the backend described in `HomicidiosUY/homicidios-back/docs/api-reference.yml`, using the `data-store` and `homicide-points` endpoints. The result must allow moderators to:

- Create homicide points from the **Gestión de Puntos (Mapa 2026)** section.
- See those points on the map and in the **Últimos Agregados** list.
- Edit and delete points created by admin.
- Trigger dataset syncs (`/data-store/sync`) directly from the panel.

Authentication is not required in this phase (the backend exposes endpoints without auth).

## Functional scope

- **Backend base URL**:
  - Configurable via environment variable (e.g. `VITE_API_BASE_URL` or similar) and centralized in a shared helper/config.
- **Homicide points (homicide-points module)**:
  - **List**: consume `GET /homicide-points` to populate:
    - **Últimos Agregados** list (sorted by `createdAt` descending or incident date).
    - Point layers in the admin map (use `lat`/`lng` and point metadata).
  - **Create**: use `POST /homicide-points` with `CreateHomicidePointDto`:
    - Fields mapped from the form: `department`, `address`, `date (dd/mm/yyyy)`, `gender`, `age`, `weapon`, `sourceUrl`, `description`, `lat`, `lng`.
    - Show feedback (loading, success, error) and clear form on successful create.
  - **Edit**: `PATCH /homicide-points/:id` with `UpdateHomicidePointDto` (all properties optional).
  - **Delete**: `DELETE /homicide-points/:id`.
- **Data-store (base datasets)**:
  - **Global sync**: admin button/action for `POST /data-store/sync` that shows the `SyncAllResult` (`current`, `historical-2025`, `departments`, `barrios`).
  - **Individual sync**: actions for `POST /data-store/sync/:dataset` (for example only `current` or `departments`).
  - **Read** (optional in this iteration): `GET /data-store/:dataset` for more technical views or debugging.
  - **Granular editing** (future): `PATCH /data-store/:dataset/incidents/:id`, `DELETE /data-store/:dataset/incidents/:id`, `PATCH /data-store/:dataset/features/:index` for advanced changes in synced data.
- **UI/UX**:
  - Keep the current admin module design (sidebar, header, form, map, list).
  - Add **loading**, **success** and **error** states for network actions.
  - Non-intrusive feedback (toasts, status badges, or subtle banners at the top of the view).

## Architecture

- **Existing admin module**:
  - `src/modules/admin/components/`:
    - `HomicidiosForm.tsx` → creation form for points.
    - `AdminMap.tsx` → map that will show points from the backend.
    - `UltimosAgregadosList.tsx` → list of recent points.
    - `AdminHeader.tsx`, `AdminSidebar.tsx`, `AdminLayout.tsx` → keep as is.
  - `src/modules/admin/views/`:
    - `AdminHomicidiosView.tsx` → coordinates form, map, list and summaries.
- **Services and types**:
  - Use the existing **modular architecture**:
    - Types in `src/common/types/api/` (extend `homicides.ts` or create `admin.ts`).
    - API client in `src/common/services/` (extend `homicidesApi.ts` or create specific `adminApi.ts`).
  - Data hooks in:
    - `src/modules/admin/hooks/`:
      - `useHomicidePointsQuery` / `useCreateHomicidePointMutation` / `useUpdateHomicidePointMutation` / `useDeleteHomicidePointMutation`.
      - `useSyncAllDatasetsMutation`, `useSyncDatasetMutation`.
- **Data layer**:
  - Reuse the current fetch strategy (e.g. React Query if already configured on dashboard) for:
    - List cache: `['homicide-points']`.
    - Invalidation after mutations (create/update/delete).
- **Separation of concerns**:
  - UI components (`Input`, `Select`, `Button`, etc.) in `src/common/components/ui/` or similar.
  - Network logic ↔ hooks ↔ components, avoiding direct fetch in components.

## Detalle de implementación

### 1. Tipos TypeScript para endpoints admin (`api-types-admin`)

Basado en `api-reference.yml`:

- **Crear tipos compartidos en `src/common/types/api/`**:
  - `HomicidePoint`:
    - Campos: `id: string`, `department: string`, `address: string`, `date: string`, `gender: "Hombre" | "Mujer" | "Otro"`, `age: number`, `weapon: "Arma de Fuego" | "Arma Blanca" | "Objeto" | "Otras" | "Desconocido"`, `sourceUrl?: string`, `description?: string`, `lat: number`, `lng: number`, `createdAt: string`.
  - `CreateHomicidePointDto`:
    - Igual a `HomicidePoint` sin `id` ni `createdAt`, todos los campos requeridos según el spec (`department`, `address`, `date`, `gender`, `age`, `weapon`, `lat`, `lng`), opcionales `sourceUrl`, `description`.
  - `UpdateHomicidePointDto`:
    - `Partial<CreateHomicidePointDto>` (todas opcionales).
  - `SyncAllResult`:
    - `current: "ok" | "error"`, `historical2025: "ok" | "error"`, `departments: "ok" | "error"`, `barrios: "ok" | "error"`. (manejar la key `historical-2025` de forma segura en TS, por ejemplo `"historical-2025"` como string literal).
  - Enums/aliases para:
    - `HomicideWeaponType`, `HomicideGenderType`, `DatasetKey = "current" | "historical-2025" | "departments" | "barrios"`.

### 2. Configuración de base URL y cliente HTTP (`api-client-admin`)

- **Config global**:
  - Crear/usar archivo de config (`src/common/config/api.ts` por ejemplo) con:
    - Resolución de `API_BASE_URL` desde env (`import.meta.env` o similar).
    - Helper `buildUrl(path: string)` que concatene `baseUrl` + `path` asegurando slashes correctos.
- **Cliente HTTP**:
  - Si ya existe wrapper (fetch/axios) reutilizarlo; si no, crear funciones utilitarias:
    - `apiGet<T>(path: string, options?)`.
    - `apiPost<T, B>(path: string, body: B, options?)`.
    - `apiPatch<T, B>(path: string, body: B, options?)`.
    - `apiDelete<T>(path: string, options?)`.
  - Manejar:
    - `Content-Type: application/json`.
    - Conversión de errores HTTP a excepciones claras para UI (mensaje amigable, logging en consola).

### 3. Funciones de servicio para endpoints admin

En `src/common/services/adminApi.ts` (o extendiendo `homicidesApi.ts`):

- **Homicide points**:
  - `getHomicidePoints(): Promise<HomicidePoint[]>` → `GET /homicide-points`.
  - `getHomicidePoint(id: string): Promise<HomicidePoint>` → `GET /homicide-points/:id`.
  - `createHomicidePoint(body: CreateHomicidePointDto): Promise<HomicidePoint>` → `POST /homicide-points`.
  - `updateHomicidePoint(id: string, body: UpdateHomicidePointDto): Promise<HomicidePoint>` → `PATCH /homicide-points/:id`.
  - `deleteHomicidePoint(id: string): Promise<void>` → `DELETE /homicide-points/:id`.
- **Data-store**:
  - `syncAllDatasets(): Promise<SyncAllResult>` → `POST /data-store/sync`.
  - `syncDataset(dataset: DatasetKey): Promise<void>` → `POST /data-store/sync/:dataset`.
  - Opcional (para herramientas avanzadas):
    - `getDataset(dataset: DatasetKey): Promise<unknown>` → `GET /data-store/:dataset`.
    - `patchIncident(dataset: "current" | "historical-2025", id: number, body: UpdateIncidentDto): Promise<void>` → `PATCH /data-store/:dataset/incidents/:id`.
    - `deleteIncident(dataset: "current" | "historical-2025", id: number): Promise<void>` → `DELETE /data-store/:dataset/incidents/:id`.
    - `patchGeoFeature(dataset: "departments" | "barrios", index: number, body: UpdateGeoFeatureDto): Promise<void>` → `PATCH /data-store/:dataset/features/:index`.

### 4. Hooks de React Query para admin (`hooks-admin-queries`)

En `src/modules/admin/hooks/`:

- **Query para listar puntos**:
  - `useHomicidePointsQuery()`:
    - `queryKey: ['homicide-points']`.
    - Usa `getHomicidePoints`.
    - Devuelve `data`, `isLoading`, `error`.
- **Mutaciones para CRUD**:
  - `useCreateHomicidePointMutation()`:
    - Usa `createHomicidePoint`.
    - En `onSuccess`, invalidar `['homicide-points']` y mostrar toast de éxito.
  - `useUpdateHomicidePointMutation()`:
    - Requiere `id` y `data` (`UpdateHomicidePointDto`).
    - Invalida `['homicide-points']` y, si aplica, caches puntuales.
  - `useDeleteHomicidePointMutation()`:
    - Confirma en UI antes de llamar a `deleteHomicidePoint`.
    - Invalida `['homicide-points']`.
- **Mutaciones para sync**:
  - `useSyncAllDatasetsMutation()`:
    - Usa `syncAllDatasets`.
    - Expone resultado `SyncAllResult` para mostrar badges de estado por dataset (ok/error).
  - `useSyncDatasetMutation()`:
    - Acepta `DatasetKey`.
    - Feedback específico por dataset.

### 5. Conectar formulario de Homicidios al POST backend (`wire-form-to-create`)

En `HomicidiosForm.tsx`:

- **Mapeo de campos a DTO**:
  - `department` → `department`.
  - `dirección` → `address`.
  - `fecha` (UI) → `date` en formato `dd/mm/yyyy` (el backend lo espera así).
  - `edad` → `age` (number).
  - `sexo` → `gender`.
  - `arma` → `weapon`.
  - `Fuente URL` → `sourceUrl`.
  - `Descripción` → `description`.
  - Coordenadas del mapa → `lat`, `lng`.
- **Wire con hook de mutación**:
  - En `onSubmit`, llamar a `createHomicidePoint` pasando el DTO.
  - Deshabilitar botón "Publicar Homicidio" mientras está cargando.
  - En éxito:
    - Limpiar el formulario (mantener `department`/otros campos si UX lo requiere).
    - Mensaje de éxito visible (toast o badge temporal).
    - Recentrar mapa si aplica.
  - En error:
    - Mensaje claro tipo "No se pudo publicar el homicidio. Intenta de nuevo." con detalles opcionales en consola.
- **Validación mínima de front**:
  - Campos requeridos (department, address, date, gender, age, weapon, lat, lng).
  - Rango simple para edad (0–120).
  - Validación básica de URL para `sourceUrl` (opcional, complementaria a la del backend).

### 6. Conectar lista y mapa a datos reales (`wire-list-and-map`)

- **`UltimosAgregadosList.tsx`**:
  - Consumir `useHomicidePointsQuery`.
  - Ordenar por `createdAt` o por `date` (descendente).
  - Renderizar información clave: `address`, `department`, `date`, `weapon`, `gender`, etc.
  - Mostrar estados:
    - Loading (skeleton/spinner).
    - Error (mensaje y botón de reintentar que llame a `refetch`).
- **`AdminMap.tsx`**:
  - Recibir la lista de `HomicidePoint` como prop o consumir hook directamente.
  - Generar marcadores por cada punto (`lat`/`lng`).
  - Al hacer click en un marcador, mostrar un popup con información básica (address, date, weapon, etc.).
  - Opcional:
    - Filtros (por year/weapon/gender) reutilizando la misma query con filtrado en cliente.

### 7. Acciones de sincronización de datasets (`dataset-sync-actions`)

En `AdminHomicidiosView` o un subcomponente tipo `DatasetSyncPanel`:

- Botón "Sincronizar todos los datasets":
  - Llama a `useSyncAllDatasetsMutation`.
  - Indica progreso (spinner en botón).
  - Muestra resultado `SyncAllResult` (por ejemplo lista de datasets con badge verde/rojo).
- Botones individuales:
  - Ejemplo: "Sync actual", "Sync histórico 2025", "Sync departamentos", "Sync barrios".
  - Cada uno llama a `syncDataset('current' | 'historical-2025' | 'departments' | 'barrios')`.
- Manejo de errores:
  - Mostrar mensaje si algún sync falla.
  - No bloquear el resto de la UI.

### 8. Flujos de edición y borrado de puntos (`edit-delete-admin-points`)

- **Editar**:
  - En `UltimosAgregadosList` o en el popup del mapa:
    - Botón "Editar" que abre un pequeño formulario (modal, drawer o inline).
    - Campos prellenados desde `HomicidePoint`.
    - Al guardar, usa `updateHomicidePoint`.
    - Refresca lista/mapa a través de invalidación de React Query.
- **Borrar**:
  - Botón "Eliminar" con confirmación.
  - Usa `deleteHomicidePoint`.
  - Manejo de estado (deshabilitar mientras se procesa, mostrar error si falla).

### 9. Documentación y validación (`docs-and-validation`)

- **Documentar** en `docs/features.md`:
  - Qué puede hacer el panel admin ahora:
    - Crear, ver, actualizar y eliminar puntos.
    - Forzar sincronizaciones de datasets.
  - Enumerar endpoints backend utilizados y su propósito.
- **Validar**:
  - Ejecutar `pnpm run lint` y corregir issues relacionados con cambios.
  - Ejecutar `pnpm run build` para asegurarse de que todas las dependencias/tipos están correctos.
  - Probar flujos principales:
    - Crear punto y verlo reflejado en lista y mapa.
    - Editar punto y verificar cambio.
    - Borrar punto y verificar que desaparece.
    - Ejecutar sync global e individual y revisar feedback visual.

## Criterios de aceptación

- El formulario de **Gestión de Puntos** crea efectivamente nuevos registros en el backend (`POST /homicide-points`) y muestra feedback de éxito/error.
- La lista de **Últimos Agregados** y el mapa admin se basan en datos reales de `GET /homicide-points` (no data mockeada).
- Las acciones de **Sync** en el panel admin llaman correctamente a `/data-store/sync` y `/data-store/sync/:dataset`, mostrando el resultado al usuario.
- Los flujos de **editar** y **eliminar** homicide points utilizan `PATCH` y `DELETE` del backend y reflejan los cambios en la UI sin recargar toda la app.
- El código respeta la arquitectura modular (`src/modules/admin/` + `src/common/services/` + `src/common/types/api/`), pasa lint y build, y mantiene el dashboard público funcionando como antes.