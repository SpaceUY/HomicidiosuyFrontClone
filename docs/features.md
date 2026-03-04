# Features

## Dashboard de Homicidios

### Contexto y Objetivo

Visualizar estadisticas de homicidios en Uruguay en tiempo real, con mapa interactivo,
graficos de tendencia y filtros por anio.

### Alcance Funcional

- Mapa interactivo (Leaflet) con marcadores circulares por incidente, coloreados por tipo de arma.
- Capa GeoJSON con limites departamentales.
- Panel lateral izquierdo: demografias, contador de visitas, filtros por anio, lista de ultimos casos,
  grafico de tendencia mensual, ranking de top 5 departamentos.
- Panel lateral derecho: comunidad con temas organizados por categoria (area, justicia, otros).
- Toggle de tema oscuro/claro.

### Impacto Tecnico

- **State management**: Zustand (`useDashboardStore`) para filtros, tema, caso seleccionado.
- **Data fetching**: React Query hooks (`useCurrentHomicidesQuery`, `useHistoricalHomicidesQuery`,
  `useDepartmentsGeoQuery`, `useVisitCounterQuery`).
- **Componentes**: `LeftSidebar`, `MapSection`, `RightSidebar`, `TrendChart`, `TopDepartmentsChart`, `CaseList`.
- **Layout**: `AppLayout` con grid de 3 columnas (responsive, oculta sidebars en < lg).

### UI/UX

- ShadCN/UI (Card, Badge, Button, ScrollArea, Tabs).
- Tailwind CSS con mobile-first approach.
- Tema oscuro por defecto con toggle.
- Marcadores del mapa con tooltips y seleccion interactiva.

---

## Integracion con Scraper de APIs

### Contexto y Objetivo

Permitir analizar paginas web para descubrir endpoints de API usando analisis con IA.

### Alcance Funcional

- Enviar URL de una pagina web.
- Configurar profundidad maxima de analisis (1-5).
- Recibir lista de endpoints descubiertos con metodo, URL, headers, body schema.

### Impacto Tecnico

- **Hook**: `useExtractApisMutation` (useMutation de React Query).
- **Endpoint**: POST `/scraper/extract-apis` con body `ExtractApisDto`.
- **Tipos**: `ExtractionResult`, `ApiEndpoint`.

---

## Codegen de API

### Contexto y Objetivo

Mantener los tipos TypeScript y el cliente HTTP sincronizados con el spec del backend
(`api-reference.yml`) mediante generacion automatica de codigo.

### Alcance Funcional

- Script en `tools/generate-api/index.mjs` que lee el YAML y genera:
  - `src/api/generated/types.ts` -- interfaces TypeScript.
  - `src/api/generated/client.ts` -- funciones tipadas por endpoint.
- Modo `--check` para validar en CI que los archivos estan actualizados.

### Impacto Tecnico

- Los hooks importan desde `generated/client` en vez de construir paths manualmente.
- `src/api/types.ts` re-exporta desde los tipos generados para compatibilidad de imports.
- El script `pnpm generate:api` se ejecuta antes de `build`.
- Cualquier cambio en `api-reference.yml` se propaga automaticamente a errores de TypeScript.
