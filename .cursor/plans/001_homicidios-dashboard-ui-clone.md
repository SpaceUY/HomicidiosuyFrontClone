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

## Goal

Clone the HomicidiosUY dashboard UI as closely as possible to the provided image, using React + TypeScript + Vite, TailwindCSS and Shadcn/ui, with an interactive map (Leaflet) and basic global state for filters and theme, following the `frontend.mdc` rules.

## Architecture and folder structure

- **Keep the Vite entry** in `[homicidios-front/src/main.tsx](homicidios-front/src/main.tsx)` but evolve it to mount a tree of providers (theme, Zustand, etc.).
- **Reorganize components** into a light modular structure:
  - `src/common/layout/AppLayout.tsx` — 3-column layout (left sidebar, center map, right sidebar) and responsiveness.
  - `src/features/dashboard/components/LeftSidebar.tsx` — header, year selector, light/dark mode button, lists and charts.
  - `src/features/dashboard/components/MapSection.tsx` — map container with `react-leaflet`, markers and tooltips.
  - `src/features/dashboard/components/RightSidebar.tsx` — community block, login, topic tabs and post cards.
  - `src/features/dashboard/types.ts` — types for cases, clusters and community topics.
  - `src/views/dashboard/HomicidiosDashboardView.tsx` — page view that composes the three sections.
  - (Optional later) `src/routes/index.tsx` if routing is introduced.
- **Global state** in `src/common/store/dashboardStore.ts` using Zustand (year filters, theme mode, active case/topic selection).

High-level representation:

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



## Stack and base configuration

- **TailwindCSS**:
  - Add Tailwind, PostCSS and Autoprefixer dependencies (via `pnpm`) and create `tailwind.config.ts` and `postcss.config.cjs` following the official guide.
  - Configure `content` to point to `./index.html` and `./src/**/*.{ts,tsx}`.
  - Replace the contents of `[homicidios-front/src/index.css](homicidios-front/src/index.css)` with Tailwind base imports (`@tailwind base; @tailwind components; @tailwind utilities;`) and, if needed, a few minimal custom utilities.
  - Remove the use of `[homicidios-front/src/App.css](homicidios-front/src/App.css)` and migrate styles to Tailwind classes.
- **Shadcn/ui**:
  - Initialize Shadcn using its CLI (conceptually for this plan): theme configuration and `tailwind.config.ts`.
  - Add needed components: `button`, `card`, `scroll-area`, `badge`, `tabs`, `switch` or `toggle`, `input`, `avatar` if helpful for the community UI.
  - Reuse these components in the sidebars (buttons, tags, case/topic cards, etc.).
- **Interactive map**:
  - Add `leaflet` and `react-leaflet` as dependencies.
  - Import Leaflet CSS styles in `index.css` or a common file (`@import 'leaflet/dist/leaflet.css';`).
  - Implement a map centered on Montevideo with zoom level similar to the screenshot.
- **React Compiler / React 19** (per rules):
  - Update React/ReactDOM versions to React 19 if they are not yet.
  - Add and configure `babel-plugin-react-compiler` in Vite config following official docs (avoiding manual `useMemo`, `useCallback`, `React.memo` unless profiling clearly justifies it).

## UI design (as close as possible)

- **Main layout** in `AppLayout`:
  - Full screen (`min-h-screen`) with dark background (`bg-slate-950` or similar) and modern typography (`font-sans`).
  - Three columns on desktop: fixed width for left and right sidebars, flexible center area for the map.
  - Responsive behavior: on small screens, sidebars stack above/below and the map appears in the middle or at the end, preserving content hierarchy.
- **Left sidebar (`LeftSidebar`)**:
  - Title section with text similar to "HomicidiosUY statistics" using a `Card` or `div` with prominent typography.
  - Year selection block for the visualization: buttons/tabs "All", "2026", "2025" with clearly differentiated active states.
  - "Light mode" button wired to theme state (even if main design is dark; light mode can still be implemented).
  - "Latest cases" section: vertical list of compact cards with date, status label (e.g. "Homicide"), summary and maybe an icon.
  - Trend chart section: for now a styled component with gradient background and a simple SVG polyline or bars that visually mimics the screenshot (no full chart library needed in this phase).
  - "Top 5 departments" section: ordered list with horizontal intensity bar (Tailwind `bg-gradient-to-r`), case count and name.
- **Center map (`MapSection`)**:
  - Configure `MapContainer` from `react-leaflet` to occupy the entire center area, with rounded corners and soft shadow.
  - Mock location data with defined types (`HomicideCase`) and visually grouped markers (red circles with counters for clusters, triangular warning icons for hot areas), using custom Leaflet icons.
  - Ensure good marker contrast over the dark map background (darkening tiles or adjusting style).
- **Right sidebar (`RightSidebar`)**:
  - "Community" header with counters for area/justice/others as small buttons or badges at the top.
  - Call-to-action block with title, text and "Sign in with Google" button (using Shadcn `Button` with emphasized variant).
  - "Recent topics" section with cards that include title, small category labels (colored badges), status chips (e.g. "Active", "Closed"), and vote/comment counters.
  - Use Shadcn `ScrollArea` for long lists while keeping a fixed height similar to the screenshot.

## Global state and interactions

- **Zustand store (`dashboardStore.ts`)**:
  - State: `selectedYear`, `theme` (`'dark' | 'light'`), `selectedCaseId`, `activeTopicTab`.
  - Actions: `setSelectedYear`, `toggleTheme`, `setSelectedCaseId`, `setActiveTopicTab`.
- **Component wiring**:
  - `LeftSidebar` changes `selectedYear`, which filters both the recent cases list and markers in `MapSection`.
  - `MapSection` lets you select a case (marker click) and highlights the corresponding card in `LeftSidebar` (or shows details in a small tooltip).
  - `RightSidebar` uses `activeTopicTab` to switch between topic categories (e.g. "Area", "Justice", "Others").
  - `toggleTheme` changes Tailwind classes using the standard pattern (`className` on `html/body`), respecting Shadcn’s scheme.

## Mock data

- Create static data files in `src/features/dashboard/data/`:
  - `cases.ts` — array of cases with `id`, `date`, `title`, `description`, `status`, `department`, `coordinates`.
  - `topics.ts` — array of community topics with `id`, `title`, `category`, `votes`, `comments`, `status`.
- Consume this data directly in hooks or components for this first phase (no React Query/Axios yet, since the focus is the UI).

## Accessibility and UX

- Use proper semantics (`aside`, `main`, `nav`, `section`, `h1`–`h3`).
- Ensure sufficient contrast for text and badges (use Tailwind `text-slate-100`, `bg-slate-800`, etc.).
- Add `aria-label` on icon buttons (e.g. map zoom, filter toggles).
- Maintain keyboard navigation across lists and filter controls.

## Implementation steps

1. **Configure Tailwind and Shadcn** in the Vite project (`index.css`, `tailwind.config.ts`, Shadcn init, cleanup of `App.css`).
2. **Configure React Compiler/React 19** according to the official guide, adjusting Vite config.
3. **Integrate Leaflet/react-leaflet** and create the basic map container in `MapSection` with a couple of static markers.
4. **Create folder structure** (`common`, `features/dashboard`, `views/dashboard`) and move logic from `App` to `HomicidiosDashboardView` + `AppLayout`.
5. **Implement left sidebar** with its sections (title, year selector, cases list, simple chart, top 5 departments).
6. **Implement right sidebar** with community block, login CTA and recent topics list with scroll.
7. **Wire global state with Zustand** for year filters, case selection and community tabs.
8. **Polish styles and responsiveness**, ensuring that on desktop it looks very close to the screenshot and that on mobile it remains usable.
9. **Review basic accessibility** (roles, labels, tab order) and clean any TypeScript/linter warnings.

