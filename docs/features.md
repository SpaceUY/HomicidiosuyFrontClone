# Features

## Homicides Dashboard

### Context and goal

Visualize homicide statistics in Uruguay in near real time, with an interactive map,
trend charts and filters by year.

### Functional scope

- Interactive map (Leaflet) with circular markers per incident, colored by weapon type.
- GeoJSON layer with department boundaries.
- Left sidebar: demographics, visit counter, year filters, latest cases list,
  monthly trend chart, ranking of top 5 departments.
- Right sidebar: community area with topics organized by category (area, justice, others).
- Dark/light theme toggle.

### Technical impact

- **State management**: Zustand (`useDashboardStore`) para filtros, tema, caso seleccionado.
- **Data fetching**: React Query hooks (`useCurrentHomicidesQuery`, `useHistoricalHomicidesQuery`,
  `useDepartmentsGeoQuery`, `useVisitCounterQuery`).
- **Componentes**: `LeftSidebar`, `MapSection`, `RightSidebar`, `TrendChart`, `TopDepartmentsChart`, `CaseList`.
- **Layout**: `AppLayout` con grid de 3 columnas (responsive, oculta sidebars en < lg).

### UI/UX

- ShadCN/UI (Card, Badge, Button, ScrollArea, Tabs).
- Tailwind CSS with a mobile-first approach.
- Dark theme by default with a toggle.
- Map markers with tooltips and interactive selection.

---

## Integration with API Scraper

### Context and goal

Allow analyzing web pages to discover API endpoints using AI-based analysis.

### Functional scope

- Submit the URL of a web page.
- Configure maximum analysis depth (1–5).
- Receive a list of discovered endpoints with method, URL, headers, body schema.

### Technical impact

- **Hook**: `useExtractApisMutation` (useMutation de React Query).
- **Endpoint**: POST `/scraper/extract-apis` con body `ExtractApisDto`.
- **Tipos**: `ExtractionResult`, `ApiEndpoint`.

---

## API codegen

### Context and goal

Keep TypeScript types and the HTTP client in sync with the backend spec
(`api-reference.yml`) via automatic code generation.

### Functional scope

- Script in `tools/generate-api/index.mjs` that reads the YAML and generates:
  - `src/api/generated/types.ts` — TypeScript interfaces.
  - `src/api/generated/client.ts` — typed functions per endpoint.
- `--check` mode to validate in CI that the generated files are up to date.

### Technical impact

- Los hooks importan desde `generated/client` en vez de construir paths manualmente.
- `src/api/types.ts` re-exporta desde los tipos generados para compatibilidad de imports.
- El script `pnpm generate:api` se ejecuta antes de `build`.
- Cualquier cambio en `api-reference.yml` se propaga automaticamente a errores de TypeScript.

---

## Administration panel

### Context and goal

Allow moderators to create and manage homicide data from an integrated admin panel
with dark theme and navigation independent from the public dashboard.

### Functional scope

- Routes: `/admin` with its own layout, nested routes for Alerts, Users, Homicides, Staff/Mods, Logs.
- Admin layout: fixed left sidebar with navigation, header with system status, main area with Outlet.
- Homicides view: summary (Total Homicides, Server status), creation form (Department, Address,
  Date, Age, Sex, Weapon, Source URL, Description), Leaflet map, “Publish homicide” button,
  “Latest added” list with data from the current API.
- Placeholder views for Alerts, Users, Staff/Mods, Logs.

### Technical impact

- **Routing**: `react-router-dom` con `createBrowserRouter`. Dashboard publico en `/`, admin en `/admin`.
- **Modulo**: `src/modules/admin/` con componentes, vistas y hooks propios.
- **API**: `createIncident(body)` en `homicidesApi.ts` con tipo `CreateIncidentDto`. Stub si el backend
  no expone POST /homicides.
- **Componentes reutilizados**: Button, Card, Input, Select, Label, Textarea (ShadCN/UI), Leaflet map.

### UI/UX

- Fixed dark theme (background `#131620`, sidebar `#1a1d2e`).
- Active sidebar item with purple background (`bg-purple-600`).
- Full-width purple “Publish homicide” button.
- “System online” indicator in the header.
