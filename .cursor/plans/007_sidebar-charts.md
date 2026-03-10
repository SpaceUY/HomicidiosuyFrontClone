---
name: dashboard-sidebar-mini-charts
overview: Recreate the HomicidiosUY sidebar statistics panel (header + four charts) closely matching the provided design, using only mocked homicide data and keeping data and visualization decoupled inside the dashboard module.
todos:
  - id: analyze-current-sidebar
    content: Review the current dashboard view and sidebar components to identify where the statistics header and stacked chart cards will be inserted, ensuring the overall layout matches the reference image.
    status: pending
  - id: define-mocked-sidebar-data
    content: Create typed mocked homicide datasets for the main trend line, Top 5 departments, age distribution, weekdays, and weapon types in a new data file under the dashboard module.
    status: pending
  - id: implement-header-and-chart-cards
    content: Implement the "Estadísticas HomicidiosUY" header and reusable chart card components with dark theme, rounded corners, and icons, mirroring the visual style of the reference sidebar.
    status: pending
  - id: implement-individual-charts
    content: Implement the specific charts (main timeline, Top 5 Departamentos, Distribución por Edad, Días de la Semana, Tipo de Arma) using mocked data and simple SVG/HTML or an existing chart library if available.
    status: pending
  - id: integrate-charts-into-sidebar
    content: Wire the mocked datasets into the sidebar, stacking the cards vertically in the same order and proportions as the reference image.
    status: pending
  - id: polish-ux-and-responsiveness
    content: Refine spacing, typography, colors, and responsive behavior so that the sidebar looks very close to the reference on desktop while remaining readable on smaller widths.
    status: pending
  - id: basic-validation
    content: Manually verify that the sidebar renders all charts correctly with mocked data only, matches the reference layout closely, and does not break existing sections.
    status: pending
isProject: false
---

## Goal

Recreate the HomicidiosUY statistics sidebar shown in the reference image: a dark themed column with a header card ("Estadísticas HomicidiosUY") and a vertical stack of chart cards for **Top 5 Departamentos**, **Distribución por Edad**, **Días de la Semana**, and **Tipo de Arma**, plus a main trend chart, all driven by mocked homicide data and implemented within the dashboard module.

## Architecture and folder structure

- **Stay inside the dashboard module**:
  - Use `src/modules/dashboard/views/` for the main dashboard view that mounts the sidebar.
  - Extend the existing sidebar component under `src/modules/dashboard/components/` (e.g. `DashboardSidebar`, `LeftSidebar`, or similar).
  - Place new mock data alongside existing data in `src/modules/dashboard/data/`.
- **New data file**:
  - Add `src/modules/dashboard/data/sidebarCharts.ts` to contain all mocked datasets for the sidebar charts.
  - Reuse types or patterns already present in `src/modules/dashboard/data/cases.ts` where it makes sense (departments, date ranges, etc.).
- **New components**:
  - Under `src/modules/dashboard/components/`, create a `sidebar-charts/` subfolder to group the new UI:
    - `SidebarStatsHeader.tsx` – header block with icon and title "Estadísticas HomicidiosUY".
    - `SidebarChartCard.tsx` – generic chart card wrapper (icon, title, subtitle, chart slot).
    - `MainTimelineChart.tsx` – large trend chart similar to the one at the top of the image.
    - `TopDepartmentsChart.tsx` – horizontal bar chart card "Top 5 Departamentos".
    - `AgeDistributionChart.tsx` – vertical bar chart card "Distribución por Edad".
    - `WeekdayChart.tsx` – line chart card "Días de la Semana".
    - `WeaponTypeDonutChart.tsx` – donut chart card "Tipo de Arma" with legend.
- **Common vs module scope**:
  - Keep these components module-scoped initially; only move to `src/common/components/` if they become shared across modules.

## Data model and mocking strategy

- **Mocked datasets** in `sidebarCharts.ts`:
  - Main timeline (top chart):
    - Array of `{ date: string; count: number }` or `{ label: string; count: number }` representing months or weeks (e.g. "Abr 25", "Jun 25", etc.).
  - Top 5 departments:
    - Array of `{ department: string; count: number }` for Montevideo, Canelones, Durazno, Salto, San José, mirroring the relative sizes in the image.
  - Age distribution:
    - Array of `{ ageRange: '0-17' | '18-29' | '30-49' | '50-69' | 'N/A'; count: number }` with counts approximating the bar heights in the reference.
  - Weekdays:
    - Array of `{ weekday: 'Lun' | 'Mar' | 'Mié' | 'Jue' | 'Vie' | 'Sáb' | 'Dom'; count: number }` to shape the red line similar to the image.
  - Weapon types:
    - Array of `{ weapon: string; count: number; colorKey?: string }` for categories like "Arma de fuego", "Arma blanca", "Objetos contundentes", "No especificado", "Otros".
- **Typing**:
  - Export explicit TypeScript types/interfaces for each dataset, for example:
    - `TimelinePoint`, `DepartmentStat`, `AgeRangeStat`, `WeekdayStat`, `WeaponTypeStat`.
  - Keep the file pure: only static arrays, no randomization or side effects.
- **Future replacement**:
  - Structure the data exports so that later they can be replaced with:
    - Hooks that fetch from an API, or
    - Selectors that read from a global store,
  without requiring changes to the chart components’ props.

## UI and component behavior

- **General sidebar look & feel**:
  - Dark background similar to the rest of the dashboard (e.g. `bg-slate-950` or equivalent).
  - Sidebar content uses stacked cards with rounded corners, subtle border, and soft drop shadow.
  - Spacing and heights should be tuned to resemble the screenshot (cards tall enough for charts to breathe but not oversized).

- **Header: `SidebarStatsHeader`**:
  - Title: **"Estadísticas HomicidiosUY"**.
  - Left icon with colorful gradient background, similar to the image.
  - Optional small caret/arrow icon on the right (as in the screenshot).
  - Thin top divider line under the header, matching the reference.

- **`SidebarChartCard`**:
  - Props: `icon`, `title`, `subtitle?`, `children`.
  - Layout:
    - Top row with emoji/icon on the left and title text on the right (e.g. "Top 5 Departamentos").
    - Chart area with fixed min-height; background slightly lighter than the sidebar, with inner padding and rounded corners.

- **Individual charts**:
  - `MainTimelineChart`:
    - Shows the main trend line (cyan or light blue) with filled area, X-axis with date labels similar to the top chart in the image.
  - `TopDepartmentsChart`:
    - Horizontal bars with labels on the left (names of departments) and values extending to the right.
    - Long bar for Montevideo and much shorter bars for the rest, per the screenshot.
  - `AgeDistributionChart`:
    - Vertical bars with bright colors for each age segment (e.g. blue, yellow, purple, grey).
    - X-axis labels with age ranges as in the image.
  - `WeekdayChart`:
    - Red line with circular points, over a darker red gradient background.
    - X-axis labels for weekdays (Lun, Mar, Mié, Jue, Vie, Sáb, Dom).
  - `WeaponTypeDonutChart