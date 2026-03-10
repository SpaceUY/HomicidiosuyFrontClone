---
name: 004_admin-panel-homicidios
overview: Add an admin panel module for moderators to manage homicide data, with UI matching the provided reference images (dark theme, sidebar nav, Gestión de Puntos with form + map, Últimos Agregados). Integrated via React Router with the existing dashboard.
todos:
  - id: router-setup
    content: Add react-router-dom and configure root routes (/) dashboard and (/admin) admin layout with nested routes.
    status: pending
  - id: admin-layout
    content: Build AdminLayout with fixed left sidebar (ADMIN PANEL, Alertas, Usuarios, Homicidios, Staff/Mods, Logs), top header (Dashboard, Sistema Online), and main content area; dark blue/purple theme matching images.
    status: pending
  - id: admin-homicidios-page
    content: Implement Admin Homicidios view with Total Homicidios count, Estado Server, Gestión de Puntos form (Departamento, Dirección, Fecha, Edad, Sexo, Arma, Fuente URL, Descripción), map, Publicar Homicidio button, and Últimos Agregados list.
    status: pending
  - id: admin-placeholder-views
    content: Add placeholder views for Alertas, Usuarios, Staff/Mods, Logs so navigation works and design is consistent.
    status: pending
  - id: admin-api-and-types
    content: Extend homicidesApi and types for create/update incident (stub or real endpoints); use existing getCurrentHomicides for Últimos Agregados and counter.
    status: pending
  - id: docs-and-polish
    content: Document admin panel and homicide management in docs/features.md; ensure linter and build pass.
    status: pending
isProject: false
---

## Objetivo

Build an **administration panel** integrated into the current app where moderators can create and manage homicide data. The UI should be as close as possible to the reference images: dark theme (blue/gray with purple accents), fixed sidebar on the left, “Homicidios” section with creation form, map and “Latest added” list.

## Functional scope

- **Routes**: `/` = current public dashboard; `/admin` = admin layout with nested routes: `/admin`, `/admin/alertas`, `/admin/usuarios`, `/admin/homicidios`, `/admin/staff`, `/admin/logs`.
- **Admin layout**:
  - Left sidebar: title "ADMIN PANEL", items Alerts, Users, Homicidios (active with purple background), Staff/Mods, Logs; avatar "Admin" and logout button at the bottom.
  - Main area: header with "Dashboard" and "System Online" (green); content depending on route.
- **Homicidios view (admin)**:
  - Summary: "Total Homicidios" (number), "Server status" (Synchronized with icon).
  - "Gestión de Puntos (Mapa 2026)" section: form (Department dropdown, Address/Street with search, Date, Age, Sex, Weapon, Source URL, Description) + Leaflet map on the right; "Publish homicide" button.
  - "Últimos Agregados" section: list/table of recent incidents (reusing current API data).
- **Other sections**: Alerts, Users, Staff/Mods, Logs as placeholder views (title + short text) so the menu is usable and design remains consistent.

## Architecture

- **Module**: `src/modules/admin/` (per architecture-and-folders.mdc).
  - `components/`: AdminSidebar, AdminHeader, HomicidiosForm, AdminMap, UltimosAgregadosList, etc.
  - `views/`: AdminHomicidiosView, AdminAlertasView, AdminUsuariosView, AdminStaffView, AdminLogsView.
  - `routes.tsx`: nested routes under `/admin`.
  - `types.ts`: admin-specific types if needed.
- **Global routes**: `src/routes/` or in `App.tsx`: `createBrowserRouter` with `/` → dashboard, `/admin` → AdminLayout with `Outlet` and child routes.
- **API**: Reuse `homicidesApi` (getCurrentHomicides, getCounter) for counter and "Últimos Agregados". Add a `createIncident` function (and optionally `updateIncident`, `deleteIncident`) in `homicidesApi` and types, with DTO matching the backend; if the backend does not yet expose POST, leave a stub that shows success/error in the UI and document it in features.md.
- **Theme**: Use existing dark theme (`.dark`); Tailwind classes for admin sidebar: dark background (#1E212B style), active item with `bg-primary`/purple accent, primary purple buttons.

## Visual reference (images)

- Sidebar: dark blue background, white text, active item (Homicidios) with light purple background.
- Header: "Dashboard" on the left, "System Online" on the right in a green pill.
- Form: dark inputs, placeholders like "Type to search...", "dd/mm/yyyy", "e.g. 30", dropdowns (Department, Sex, Weapon).
- Weapon: options Arma de Fuego, Arma Blanca, Objeto, Otras, Desconocido (keep labels as per backend/domain if required, but UI can add translations).
- Map: Leaflet with +/- controls and OSM/CARTO attribution.
- "Publicar Homicidio" button: full-width, purple, with icon.

## Implementation steps

1. **Router**: Install `react-router-dom`, create router in App or `src/routes/` with `BrowserRouter`/`createBrowserRouter`, route `/` → `HomicidiosDashboardView`, route `/admin` → admin layout with `Outlet`, child routes for homicidios, alertas, usuarios, staff, logs. Wrap app in `RouterProvider` or `BrowserRouter`.
2. **Admin layout**: Component that renders sidebar + header + `<Outlet />`. Sidebar with NavLink to `/admin`, `/admin/alertas`, etc. Styles to match the images (dark, purple active state).
3. **Admin Homicidios**: View with summary (Total, Status), creation form (fields as in reference), map (reuse MapSection/Leaflet styling), Publish button, Latest Added list using `useCurrentHomicides` (or 2026 historical) with table or cards.
4. **Placeholders**: A generic view or per section with titles like "Gestión de Alertas" / "Gestión de Usuarios" / etc. and a descriptive subtitle.
5. **API**: In `homicides.ts` (types) add `CreateIncidentDto` or equivalent. In `homicidesApi.ts` add `createIncident(body)`. If the backend has no endpoint, call a function that returns a rejected Promise or simulates success and document it.
6. **Documentation**: Entry in `docs/features.md` for the Admin panel and homicide management by moderators.
7. **Validation**: `pnpm run lint` and `pnpm run build` without errors.

## Acceptance criteria

- At `/admin` the layout with sidebar and all menu options is visible; "Homicidios" leads to the management view.
- The Homicidios view shows Total Homicidios, Server status, form with all fields, map and latest added list.
- Look & feel aligned with the images: dark theme, sidebar with purple active item, coherent buttons and inputs.
- The current app at `/` keeps working the same (public dashboard).
- Code lives under `src/modules/admin/`, without duplicating logic already in common/features; reuse UI components (Button, Card, Input, etc.) and data hooks where applicable.
