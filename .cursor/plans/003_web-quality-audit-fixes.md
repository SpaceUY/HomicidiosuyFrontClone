---
name: web-quality-audit-fixes
overview: Fix the 21 findings from the web-quality-audit (accessibility, performance, SEO, best practices and security), prioritizing critical and high ones, in the optimal order for implementation.
todos:
  - id: mobile-nav
    content: Añadir navegación móvil (hamburger + drawer/sheet) para acceder a sidebars en pantallas < lg. Archivos: AppLayout.tsx, opcional Sheet de Shadcn.
    status: pending
  - id: historical-query-enabled
    content: Evitar petición histórica cuando selectedYear === 'all'. Añadir enabled: yearNum > 0 en useHistoricalHomicides y aceptar year number | null. Archivos: MapSection.tsx, LeftSidebar.tsx, hook de historical.
    status: pending
  - id: seo-meta-og
    content: Añadir meta description y Open Graph + Twitter en index.html (og:title, og:description, og:image, og:url, twitter:card).
    status: pending
  - id: theme-persist
    content: Persistir tema en localStorage con zustand persist y inicializar desde prefers-color-scheme en primera visita. Archivo: dashboardStore.ts.
    status: pending
  - id: lazy-map
    content: Lazy-load MapSection con React.lazy() y Suspense en la vista que lo renderiza.
    status: pending
  - id: a11y-svg-chart
    content: Añadir role="img" y aria-label al SVG del gráfico de tendencia en LeftSidebar.tsx (línea ~41).
    status: pending
  - id: devtools-dev-only
    content: Cargar ReactQueryDevtools solo en import.meta.env.DEV (conditional import / React.lazy). Archivo: QueryProvider.tsx.
    status: pending
  - id: error-boundary
    content: Añadir Error Boundary que envuelva la app (o secciones principales) y muestre fallback UI. Archivo: main.tsx y componente en common.
    status: pending
  - id: semantics-h1-main
    content: Mover h1 al área main (o vista), sidebar izquierda con h2. Archivos: MapSection.tsx (o vista), LeftSidebar.tsx.
    status: pending
  - id: zustand-useshallow
    content: Reemplazar múltiples useDashboardStore en LeftSidebar por un solo selector con useShallow. Archivo: LeftSidebar.tsx líneas ~76-81.
    status: pending
  - id: robots-preconnect
    content: Añadir public/robots.txt y <link rel="preconnect" href="https://basemaps.cartocdn.com" crossorigin> en index.html.
    status: pending
  - id: env-safety
    content: Verificar .env en .gitignore y crear .env.example con variables necesarias (sin valores).
    status: pending
  - id: spanish-accents
    content: Corregir tildes en LeftSidebar (ej. Últimos, Estadísticas donde corresponda). Archivo: LeftSidebar.tsx.
    status: pending
  - id: doc-token-security
    content: Documentar en docs/features.md (o comentario en api.ts) el riesgo de token en localStorage y la intención de migrar a httpOnly cuando el backend lo soporte. Sin cambio de código de auth en este plan.
    status: pending
isProject: false
---

## Goal

Apply the fixes from the web-quality-audit report (skill) in an order that minimizes regressions and maximizes impact: critical and high first, then medium and low. Each todo is an implementation unit that can be executed and validated (lint/tests) separately.

## Recommended execution order

Follow the `todos` in the order of the frontmatter. Brief dependencies:
- `mobile-nav` is independent.
- `historical-query-enabled` touches existing hooks and components.
- `seo-meta-og` and `robots-preconnect` only touch `index.html` and `public/`.
- `theme-persist` requires `dashboardStore.ts` and possibly a hydration effect.
- `lazy-map` can affect the route/view that imports `MapSection`; use `Suspense` with a fallback (e.g. skeleton or message).
- The rest are localized changes in 1–2 files each.

## Quick reference by audit finding

| # | Prioridad | Todo id | Archivo(s) principal |
|---|-----------|----------|------------------------|
| 2 | Critical | mobile-nav | AppLayout.tsx |
| 6 | High | historical-query-enabled | MapSection, LeftSidebar, hook historical |
| 3,4 | High | seo-meta-og | index.html |
| 10 | High | theme-persist | dashboardStore.ts |
| 5 | High | lazy-map | Vista dashboard, MapSection |
| 7 | High | a11y-svg-chart | LeftSidebar.tsx |
| 9 | High | devtools-dev-only | QueryProvider.tsx |
| 15 | Medium | error-boundary | main.tsx, common component |
| 17 | Medium | semantics-h1-main | MapSection / vista, LeftSidebar |
| 16 | Medium | zustand-useshallow | LeftSidebar.tsx |
| 11,20 | Medium/Low | robots-preconnect | public/robots.txt, index.html |
| 18 | Low | env-safety | .gitignore, .env.example |
| 21 | Low | spanish-accents | LeftSidebar.tsx |
| 1 | Critical (doc) | doc-token-security | docs/features.md o api.ts |

Not included as todos (optional or out of scope for this plan): #8 keyboard-accessible map markers (leaflet-a11y or complementary list), #14 shapes/patterns in addition to color on markers, #19 JSON-LD, #12 dynamic title per route (when routing exists).

## Todo details

### mobile-nav
- In `src/common/layout/AppLayout.tsx` the `<aside>` elements use `hidden lg:flex`; on viewport &lt; lg there is no way to open sidebars.
- Add a hamburger button (visible only on &lt; lg) that opens a drawer/sheet or sliding panel with the left sidebar content (and optionally the right one, or tabs Left/Right).
- Use Shadcn’s Sheet component (or similar) if available; otherwise a panel with open/close state and overlay.
- Ensure the map remains the main content on mobile when the drawer is closed.

### historical-query-enabled
- In `MapSection.tsx` and `LeftSidebar.tsx` `useHistoricalHomicides` is used; when `selectedYear === 'all'` year 0 is passed and `/homicides/historical/0` is fired.
- In the hook that defines the query (e.g. in `src/features/dashboard/hooks`), add `enabled: year != null && year > 0` (or equivalent).
- Adjust the hook signature to accept `year: number | null` and not execute the query when it is `null` or 0.

### seo-meta-og
- In `index.html` &lt;head&gt;: add `<meta name="description" content="Homicide statistics dashboard for Uruguay. Updated data, interactive map and trends by department.">`.
- Add og:title, og:description, og:image, og:url and twitter:card (and twitter:title/description if desired). og:image can be a path to an image in `public/` (e.g. `/og-image.png`).

### theme-persist
- In `src/common/store/dashboardStore.ts`: use Zustand’s `persist` middleware for the theme key (and optionally other preferences).
- When initializing the store, if there is no persisted value, read `window.matchMedia('(prefers-color-scheme: dark)').matches` to define the default value.
- Keep hydration in mind (avoid SSR mismatch if SSR is added later).

### lazy-map
- Wherever `MapSection` is imported (dashboard view), replace the import with `const MapSection = React.lazy(() => import('./MapSection'))` (correct relative path).
- Wrap `<MapSection />` usage in `<Suspense fallback={...}>`. The fallback can be a div with minimum height or a skeleton to avoid CLS.

### a11y-svg-chart
- In `LeftSidebar.tsx` on the trend chart &lt;svg&gt; (~line 41): add `role="img"` and `aria-label="Trend chart of cases for the last 6 months"` (or equivalent text).

### devtools-dev-only
- In `src/common/providers/QueryProvider.tsx`: do not import ReactQueryDevtools statically. Use conditional import so the component only loads in `import.meta.env.DEV` (e.g. with `React.lazy` and rendered inside a conditional).

### error-boundary
- Create an error boundary component in `src/common/components/` (or similar) that captures errors, shows a message and a retry option.
- In `src/main.tsx` wrap the app tree (inside the necessary providers) with this boundary.

### semantics-h1-main
- The &lt;h1&gt; should not live only in the aside. Move the main page title to &lt;main&gt; (or to the view that contains the map) as &lt;h1&gt; (it can be visually hidden if the design requires it). In the left sidebar change the title to &lt;h2&gt;.

### zustand-useshallow
- In `LeftSidebar.tsx` there are several calls to `useDashboardStore(...)`. Replace them with a single call using Zustand’s `useShallow`: `useDashboardStore(useShallow(s => ({ selectedYear: s.selectedYear, setSelectedYear: s.setSelectedYear, ... })))` with all needed properties.

### robots-preconnect
- Create `public/robots.txt` with basic rules (User-agent, Allow/Disallow as needed).
- In `index.html` &lt;head&gt; add `<link rel="preconnect" href="https://basemaps.cartocdn.com" crossorigin>`.

### env-safety
- Verify that `.env` is in `.gitignore`. Create `.env.example` with the variables used (e.g. `VITE_API_BASE_URL=`) without sensitive values.

### spanish-accents
- In `LeftSidebar.tsx` double-check texts: "Últimos" (not "Ultimos"), "Estadísticas" where applicable, and others according to the audit copy (line ~106, ~138).

### doc-token-security
- Add an entry in `docs/features.md` that describes that the auth token is stored in localStorage and the associated risk (XSS); document the intention to migrate to httpOnly cookies when the backend allows it. Alternatively, a clear comment in `src/common/services/api.ts` next to where the token is read.

## Validation

- After each todo (or block of related todos): run linter and tests according to `.cursor/rules/development-flow.mdc` (Phase 5).
- Update `docs/features.md` with a "Web Quality Audit Fixes" feature entry according to the project’s documentation rule.