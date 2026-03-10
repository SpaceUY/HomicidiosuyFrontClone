---
name: 005_login
overview: Add a simple frontend-only admin login flow with a /login view, auth store and /admin route guard.
todos:
  - id: auth-store
    content: Create a minimal auth store with Zustand to track admin login state and persist it to localStorage.
    status: pending
  - id: login-view-route
    content: Implement the Login view at /login with email/password form and Shadcn UI components.
    status: pending
  - id: require-admin-guard
    content: Add a RequireAdmin route guard wrapping /admin routes and redirecting unauthenticated users to /login.
    status: pending
  - id: dashboard-entry-points
    content: Add entry points from the public dashboard to log in as admin or go to the admin panel when authenticated.
    status: pending
  - id: ux-copy-docs
    content: Polish UX for the test login, validation and documentation of the flow in docs/features.md.
    status: pending
isProject: false
---

## Goal

Introduce a simple, frontend-only admin authentication flow that gates `/admin/*` behind a test login, without changing the backend. This includes a minimal auth store, a login screen at `/login`, and a route guard that only allows access when the admin flag is set.

## High-level approach

You already have `/` → `HomicidiosDashboardView` and `/admin/*` → `AdminLayout`. The plan is to:

- Add a minimal frontend-only auth state with Zustand.
- Add a `LoginView` rendered at `/login`.
- Accept only `admin@admin.com` / `admin` as test credentials.
- On success, flag the user as “logged in as admin” and redirect to the dashboard or admin panel.
- Show admin access (link/button) only when logged in and protect `/admin/*` so it can’t be opened without that flag.

## Implementation details

### 1. Minimal auth state (frontend only)

- Create an auth store (with Zustand, similar to `useDashboardStore`).
- **File suggestion**: `src/common/store/authStore.ts`.
- **State**:
  - `isAdmin: boolean`
  - `email: string | null`
- **Actions**:
  - `loginAsAdmin(email: string)` → sets `isAdmin = true`, stores `email`, optionally syncs to `localStorage`.
  - `logout()` → clears state and `localStorage`.
- On init, read from `localStorage` to restore `isAdmin` so a refresh doesn’t log you out.

### 2. Login view and route

- **New view**:
  - Location (to match the structure): `src/views/auth/LoginView.tsx` (or a new `src/features/auth/views/LoginView.tsx` if you prefer feature-based).
- **UI**:
  - Simple centered card with Shadcn components (`Input`, `Label`, `Button`, `Card` if available).
  - Fields: email, password.
- **On submit**:
  - If `email === 'admin@admin.com'` and `password === 'admin'`:
    - Call `loginAsAdmin(email)` from `useAuthStore`.
    - `navigate('/')` (dashboard) or directly to `/admin/homicidios` depending on the desired main flow.
  - Else: show inline error (“Invalid credentials”).
- **Routing**:
  - In `App.tsx`, extend the router definition and add `{ path: '/login', element: <LoginView /> }` near the root routes array.

### 3. Protect admin routes with a guard

- Create a guard component.
- **File suggestion**: `src/common/components/auth/RequireAdmin.tsx`.
- **Implementation idea**:
  - Use `useAuthStore` to read `isAdmin`.
  - If `!isAdmin`, render `<Navigate to="/login" replace />`.
  - Otherwise, render `children`.
- Wrap `adminRoutes.element`:
  - In the admin routes module (e.g. `src/modules/admin/routes.tsx`), replace:
    - `element: <AdminLayout />`
  - With:
    - `element: <RequireAdmin><AdminLayout /></RequireAdmin>`
- This way any `/admin/*` route automatically redirects to `/login` when not logged in.

### 4. Entry point from the public dashboard

- Add an “Admin access” entry from the dashboard:
  - In whatever component renders the main dashboard header (likely inside `HomicidiosDashboardView` or a header component it uses):
    - If `!isAdmin`: show a “Log in as admin” button linking to `/login` (`<Link to="/login">`).
    - If `isAdmin`: show a “Go to admin panel” button linking to `/admin` (or `/admin/homicidios`) and maybe a small “Logout” button that calls `logout()` and `navigate('/')`.
- Optionally, also add a link to `/login` somewhere in the admin layout when logged out (in case someone bookmarks `/admin` and gets redirected).

### 5. UX details for the test login

- **Validation**:
  - Required fields and basic email format check (frontend only).
- **Feedback**:
  - Loading state on submit (even though there is no backend, just to simulate).
  - Clear error message for wrong credentials.
- **Security note**:
  - Comment (in code or docs) that this is a test-only, non-secure login and must not be used in production.

### 6. Visual cues and docs

- Show logged-in state in the admin UI:
  - In `AdminHeader`, read `email` from `useAuthStore` and show “Logged in as admin@admin.com”.
- Document the flow:
  - In `docs/features.md`, add a short section describing:
    - Login URL `/login`.
    - Test credentials.
    - That access to `/admin/*` requires being logged in.