---
name: homicidios-dashboard-ui-clone
overview: Implement a React + TypeScript dashboard that closely clones the HomicidiosUY UI screenshot, using Vite, Tailwind, and Shadcn, with an interactive map and basic global state.
todos:
  - id: setup-tailwind-shadcn
    content: Set up TailwindCSS and Shadcn/ui in the existing Vite + React + TypeScript project, cleaning old CSS files.
    status: pending
  - id: configure-react-compiler
    content: Update React to v19 and configure React Compiler in Vite according to project rules.
    status: pending
  - id: create-architecture
    content: Create modular folder structure (common/layout, features/dashboard, views/dashboard) and move root UI into a dashboard view and layout.
    status: pending
  - id: implement-map-section
    content: Integrate react-leaflet with a styled map section and markers based on mock homicide case data.
    status: pending
  - id: implement-left-sidebar
    content: Build the left sidebar UI (header, year selector, recent cases, trend chart, top 5 departments) using Tailwind and Shadcn components.
    status: pending
  - id: implement-right-sidebar
    content: Build the right sidebar community UI (header filters, CTA, recent topics list with cards and scroll area).
    status: pending
  - id: wire-zustand-state
    content: Introduce a Zustand store to coordinate filters, theme, and selections across sidebars and map.
    status: pending
  - id: responsiveness-accessibility
    content: Refine responsive behavior, visual polish, and basic accessibility (contrast, semantics, keyboard nav).
    status: pending
isProject: false
---

## Objetivo

Clonar la UI del dashboard HomicidiosUY lo más parecido posible a la imagen dada, usando React + TypeScript + Vite, TailwindCSS y Shadcn/ui, con un mapa interactivo (Leaflet) y estado global básico para filtros y tema, siguiendo las reglas de `frontend.mdc`.

## Arquitectura y estructura de carpetas

- **Mantener entrada Vite** en `[homicidios-front/src/main.tsx](homicidios-front/src/main.tsx)` pero evolucionarla para montar un árbol de providers (tema, Zustand, etc.).
- **Reorganizar componentes** en una estructura modular ligera:
  - `src/common/layout/AppLayout.tsx` — layout de 3 columnas (sidebar izquierda, mapa central, sidebar derecha) y responsividad.
  - `src/features/dashboard/components/LeftSidebar.tsx` — encabezado, selector de año, botón de modo claro/oscuro, listas y gráficos.
  - `src/features/dashboard/components/MapSection.tsx` — contenedor del mapa con `react-leaflet`, markers y tooltips.
  - `src/features/dashboard/components/RightSidebar.tsx` — bloque de comunidad, login, tabs de temas y tarjetas de posts.
  - `src/features/dashboard/types.ts` — tipos para casos, clusters y temas de comunidad.
  - `src/views/dashboard/HomicidiosDashboardView.tsx` — vista de página que compone las 3 secciones.
  - (Opcional futuro) `src/routes/index.tsx` si más adelante se introduce enrutador.
- **Estado global** en `src/common/store/dashboardStore.ts` usando Zustand (filtros de año, modo de tema, selección de caso/tema activo).

Representación de alto nivel:

```mermaid
flowchart LR
  root[Root] --> view[HomicidiosDashboardView]
  view --> leftSidebar[LeftSidebar]
  view --> mapSection[MapSection]
  view --> rightSidebar[RightSidebar]
  leftSidebar --> store[ZustandStore]
  mapSection --> store
  rightSidebar --> store
```



## Stack y configuración base

- **TailwindCSS**:
  - Añadir dependencias de Tailwind, PostCSS y Autoprefixer (vía `pnpm`) y crear `tailwind.config.ts` y `postcss.config.cjs` siguiendo la guía oficial.
  - Configurar `content` para apuntar a `./index.html` y `./src/**/*.{ts,tsx}`.
  - Reemplazar el contenido de `[homicidios-front/src/index.css](homicidios-front/src/index.css)` por los imports base de Tailwind (`@tailwind base; @tailwind components; @tailwind utilities;`) y, si hace falta, algunas utilidades personalizadas mínimas.
  - Eliminar el uso de `[homicidios-front/src/App.css](homicidios-front/src/App.css)` y migrar estilos a clases Tailwind.
- **Shadcn/ui**:
  - Inicializar Shadcn siguiendo la CLI (sin ejecutarlo en este paso, solo contemplado): configuración de temas y `tailwind.config.ts`.
  - Añadir componentes necesarios: `button`, `card`, `scroll-area`, `badge`, `tabs`, `switch` o `toggle`, `input`, `avatar` si son útiles para la UI de comunidad.
  - Reutilizar estos componentes en los sidebars (botones, tags, tarjetas de casos/temas, etc.).
- **Mapa interactivo**:
  - Añadir `leaflet` y `react-leaflet` como dependencias.
  - Importar los estilos CSS de Leaflet en `index.css` o en un fichero común (`@import 'leaflet/dist/leaflet.css';`).
  - Implementar un mapa centrado en Montevideo con nivel de zoom similar al de la captura.
- **React Compiler / React 19** (según reglas):
  - Actualizar versiones de React/ReactDOM a React 19 si aún no lo están.
  - Añadir y configurar `babel-plugin-react-compiler` en la configuración de Vite siguiendo la documentación oficial (evitando manualmente `useMemo`, `useCallback`, `React.memo` salvo necesidad demostrada).

## Diseño de la UI (lo más parecido posible)

- **Layout principal** en `AppLayout`:
  - Pantalla completa (`min-h-screen`) con fondo oscuro (`bg-slate-950` o similar) y tipografía moderna (`font-sans`).
  - Tres columnas en desktop: ancho fijo para sidebars izquierda y derecha, área central flexible para el mapa.
  - Comportamiento responsive: en pantallas pequeñas, sidebars apiladas arriba/abajo y mapa en medio o al final, respetando jerarquía de contenido.
- **Sidebar izquierda (`LeftSidebar`)**:
  - Sección de título con texto similar a "Estadísticas HomicidiosUY" usando un `Card` o `div` con tipografía destacada.
  - Bloque de selección de año de visualización: botones/tabs "Todos", "2026", "2025" con estados activos claramente diferenciados.
  - Botón de "Modo Claro" conectado al estado de tema (aunque por ahora el diseño principal sea dark; el modo claro puede estar implementado).
  - Sección "Últimos Casos": lista vertical de tarjetas compactas con fecha, etiqueta de situación (p.ej. "Homicidio"), resumen y quizás icono.
  - Gráfico de tendencia de casos: por ahora un componente estilizado con fondo degradado y polyline SVG simple o barras que visualmente imite la captura (sin necesidad de librería de gráficos completa para esta fase).
  - Sección "Top 5 Departamentos": lista ordenada con barra horizontal de intensidad (Tailwind `bg-gradient-to-r`), número de casos y nombre.
- **Mapa central (`MapSection`)**:
  - Configurar `MapContainer` de `react-leaflet` ocupando todo el espacio central, con bordes redondeados y sombra suave.
  - Mock de datos de ubicaciones con tipos definidos (`HomicideCase`) y markers agrupados visualmente (círculos rojos con counters para clusters, iconos triangulares de advertencia para áreas calientes), usando iconos personalizados de Leaflet.
  - Asegurar buen contraste de markers sobre fondo oscuro del mapa (oscureciendo tiles o aplicando estilo).
- **Sidebar derecha (`RightSidebar`)**:
  - Encabezado "Comunidad" con contador de áreas/justicia/otros como pequeños botones o badges arriba.
  - Bloque de llamada a la acción con título, texto y botón de "Iniciar con Google" (usando `Button` de Shadcn con variante enfatizada).
  - Sección "Temas Recientes" con tarjetas que incluyan título, pequeñas etiquetas de categoría (badges de colores), chips de estado (p. ej. "Activo", "Cerrado"), y contadores de votos/comentarios.
  - Uso de `ScrollArea` Shadcn para listas largas manteniendo altura fija similar al screenshot.

## Estado global e interacciones

- **Zustand store (`dashboardStore.ts`)**:
  - Estado: `selectedYear`, `theme` (`'dark' | 'light'`), `selectedCaseId`, `activeTopicTab`.
  - Acciones: `setSelectedYear`, `toggleTheme`, `setSelectedCaseId`, `setActiveTopicTab`.
- **Conexión de componentes**:
  - `LeftSidebar` cambia `selectedYear` y esto filtra tanto la lista de casos recientes como los markers en `MapSection`.
  - `MapSection` permite seleccionar un caso (click en marker) y resalta la tarjeta correspondiente en `LeftSidebar` (o muestra un detalle en un pequeño tooltip).
  - `RightSidebar` usa `activeTopicTab` para alternar entre categorías de temas (p. ej. "Área", "Justicia", "Otros").
  - `toggleTheme` cambia clases de Tailwind usando el patrón estándar (`className` en `html/body`), respetando esquema de Shadcn.

## Datos mock

- Crear ficheros de datos estáticos en `src/features/dashboard/data/`:
  - `cases.ts` — array de casos con `id`, `date`, `title`, `description`, `status`, `department`, `coordinates`.
  - `topics.ts` — array de temas de comunidad con `id`, `title`, `category`, `votes`, `comments`, `status`.
- Consumir estos datos directamente en hooks o componentes para esta primera fase (sin React Query/Axios, ya que el foco es la UI).

## Accesibilidad y UX

- Usar semántica adecuada (`aside`, `main`, `nav`, `section`, `h1`–`h3`).
- Asegurar contraste suficiente para texto y badges (usar Tailwind `text-slate-100`, `bg-slate-800`, etc.).
- Añadir `aria-label` en botones de iconos (p. ej. zoom del mapa, toggles de filtros).
- Mantener navegación por teclado en listas y controles de filtros.

## Pasos de implementación

1. **Configurar Tailwind y Shadcn** en el proyecto Vite (`index.css`, `tailwind.config.ts`, inicialización de Shadcn, limpieza de `App.css`).
2. **Configurar React Compiler/React 19** según la guía oficial, ajustando la configuración de Vite.
3. **Integrar Leaflet/react-leaflet** y crear el contenedor de mapa básico en `MapSection` con un par de markers estáticos.
4. **Crear estructura de carpetas** (`common`, `features/dashboard`, `views/dashboard`) y mover la lógica desde `App` a `HomicidiosDashboardView` + `AppLayout`.
5. **Implementar sidebar izquierda** con sus secciones (título, selector de año, lista de casos, gráfico simple, top 5 departamentos).
6. **Implementar sidebar derecha** con bloque de comunidad, CTA de login y lista de temas recientes con scroll.
7. **Conectar estado global con Zustand** para filtros de año, selección de caso y pestañas de comunidad.
8. **Pulir estilos y responsividad**, asegurando que en desktop se parezca mucho a la captura y que en mobile siga siendo usable.
9. **Revisar accesibilidad básica** (roles, labels, orden de tab) y limpiar cualquier warning de TypeScript/linter.

