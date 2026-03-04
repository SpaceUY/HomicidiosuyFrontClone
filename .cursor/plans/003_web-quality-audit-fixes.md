---
name: web-quality-audit-fixes
overview: Corregir los 21 hallazgos del web-quality-audit (accesibilidad, rendimiento, SEO, buenas prácticas y seguridad), priorizando críticos y high, en el orden óptimo para implementación por Claude.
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

## Objetivo

Aplicar las correcciones del informe del web-quality-audit (skill) en el orden que minimice regresiones y maximice impacto: primero críticos y high, luego medium y low. Cada todo es una unidad de implementación que Claude puede ejecutar y validar (lint/tests) por separado.

## Orden de ejecución recomendado

Seguir los `todos` en el orden del frontmatter. Dependencias breves:
- `mobile-nav` es independiente.
- `historical-query-enabled` toca hooks y componentes que ya existen.
- `seo-meta-og` y `robots-preconnect` solo tocan `index.html` y `public/`.
- `theme-persist` requiere `dashboardStore.ts` y posiblemente un efecto de hidratación.
- `lazy-map` puede afectar la ruta/vista que importa `MapSection`; usar `Suspense` con fallback (ej. skeleton o mensaje).
- El resto son cambios localizados en 1–2 archivos cada uno.

## Referencia rápida por hallazgo del audit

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

No incluidos como todos (opcional o fuera de alcance en este plan): #8 marcadores del mapa por teclado (leaflet-a11y o lista complementaria), #14 formas/patrones además de color en markers, #19 JSON-LD, #12 título dinámico por ruta (cuando exista routing).

## Detalle por todo (para Claude)

### mobile-nav
- En `src/common/layout/AppLayout.tsx` los `<aside>` usan `hidden lg:flex`; en viewport &lt; lg no hay forma de abrir sidebars.
- Añadir un botón hamburger (visible solo en &lt; lg) que abra un drawer/sheet o panel deslizante con el contenido del sidebar izquierdo (y opcionalmente derecho, o tabs Left/Right).
- Usar componente Sheet (o similar) de Shadcn si está disponible; si no, un panel con estado open/close y overlay.
- Asegurar que el mapa siga siendo el contenido principal en móvil cuando el drawer esté cerrado.

### historical-query-enabled
- En `MapSection.tsx` y `LeftSidebar.tsx` se usa `useHistoricalHomicides`; cuando `selectedYear === 'all'` se pasa año 0 y se dispara `/homicides/historical/0`.
- En el hook que define la query (p. ej. en `src/features/dashboard/hooks`), añadir `enabled: year != null && year > 0` (o equivalente).
- Ajustar firma del hook para aceptar `year: number | null` y no ejecutar la query cuando sea `null` o 0.

### seo-meta-og
- En `index.html` &lt;head&gt;: añadir `<meta name="description" content="Dashboard de estadísticas de homicidios en Uruguay. Datos actualizados, mapa interactivo y tendencias por departamento.">`.
- Añadir og:title, og:description, og:image, og:url y twitter:card (y twitter:title/description si se desea). og:image puede ser una ruta a una imagen en `public/` (ej. `/og-image.png`).

### theme-persist
- En `src/common/store/dashboardStore.ts`: usar el middleware `persist` de Zustand para la clave de tema (y opcionalmente otras preferencias).
- Al inicializar el store, si no hay valor persistido, leer `window.matchMedia('(prefers-color-scheme: dark)').matches` para definir el valor por defecto.
- Tener en cuenta hidratación (evitar mismatch SSR si en el futuro hay SSR).

### lazy-map
- Donde se importe `MapSection` (vista del dashboard), reemplazar el import por `const MapSection = React.lazy(() => import('./MapSection'))` (ruta relativa correcta).
- Envolver el uso de `<MapSection />` en `<Suspense fallback={...}>`. El fallback puede ser un div con altura mínima o un skeleton para evitar CLS.

### a11y-svg-chart
- En `LeftSidebar.tsx` en el &lt;svg&gt; del gráfico de tendencia (~línea 41): añadir `role="img"` y `aria-label="Gráfico de tendencia de casos de los últimos 6 meses"` (o texto equivalente).

### devtools-dev-only
- En `src/common/providers/QueryProvider.tsx`: no importar estáticamente ReactQueryDevtools. Usar import condicional: solo en `import.meta.env.DEV` cargar el componente (p. ej. con `React.lazy` y mostrarlo dentro de un condicional).

### error-boundary
- Crear un componente de error boundary en `src/common/components/` (o similar) que capture errores, muestre un mensaje y opción de reintentar.
- En `src/main.tsx` envolver el árbol de la app (dentro de los providers necesarios) con este boundary.

### semantics-h1-main
- El &lt;h1&gt; no debe estar solo en el aside. Mover el título principal de la página al &lt;main&gt; (o a la vista que contiene el mapa) como &lt;h1&gt; (puede ser visualmente oculto si el diseño lo requiere). En el sidebar izquierdo cambiar el título a &lt;h2&gt;.

### zustand-useshallow
- En `LeftSidebar.tsx` hay varias llamadas a `useDashboardStore(...)`. Sustituir por una sola llamada usando `useShallow` de Zustand: `useDashboardStore(useShallow(s => ({ selectedYear: s.selectedYear, setSelectedYear: s.setSelectedYear, ... })))` con todas las propiedades necesarias.

### robots-preconnect
- Crear `public/robots.txt` con reglas básicas (User-agent, Allow/Disallow según necesidad).
- En `index.html` &lt;head&gt; añadir `<link rel="preconnect" href="https://basemaps.cartocdn.com" crossorigin>`.

### env-safety
- Comprobar que `.env` está en `.gitignore`. Crear `.env.example` con las variables usadas (p. ej. `VITE_API_BASE_URL=`) sin valores sensibles.

### spanish-accents
- En `LeftSidebar.tsx` revisar textos: "Últimos" (no "Ultimos"), "Estadísticas" donde corresponda, y otros según el copy del audit (línea ~106, ~138).

### doc-token-security
- Añadir en `docs/features.md` una entrada que describa que el token de auth se guarda en localStorage y el riesgo asociado (XSS); documentar la intención de migrar a cookies httpOnly cuando el backend lo permita. Alternativamente, un comentario claro en `src/common/services/api.ts` junto a donde se lee el token.

## Validación

- Tras cada todo (o bloque de todos relacionados): ejecutar linter y tests del proyecto según `.cursor/rules/development-flow.mdc` (Fase 5).
- Actualizar `docs/features.md` con una entrada de feature "Correcciones Web Quality Audit" según la regla de documentación del proyecto.