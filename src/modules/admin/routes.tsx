import type { RouteObject } from 'react-router-dom'
import { RequireAdmin } from '@/common/components/auth/RequireAdmin'
import { AdminLayout } from './components/AdminLayout'
import { AdminHomicidiosView } from './views/AdminHomicidiosView'
import { AdminPlaceholderView } from './views/AdminPlaceholderView'

export const adminRoutes: RouteObject = {
  path: '/admin',
  element: <RequireAdmin><AdminLayout /></RequireAdmin>,
  children: [
    { index: true, element: <AdminHomicidiosView /> },
    {
      path: 'alertas',
      element: <AdminPlaceholderView title="Gestion de Alertas" description="Administra las alertas del sistema." />,
    },
    {
      path: 'usuarios',
      element: <AdminPlaceholderView title="Gestion de Usuarios" description="Administra los usuarios registrados." />,
    },
    { path: 'homicidios', element: <AdminHomicidiosView /> },
    {
      path: 'staff',
      element: <AdminPlaceholderView title="Staff / Moderadores" description="Gestiona el equipo de moderacion." />,
    },
    {
      path: 'logs',
      element: <AdminPlaceholderView title="Logs del Sistema" description="Revisa la actividad y eventos del sistema." />,
    },
  ],
}
