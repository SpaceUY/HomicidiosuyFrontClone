import type { RouteObject } from 'react-router-dom'
import { RequireAdmin } from '@/common/components/auth/RequireAdmin'
import { AdminLayout } from './components/AdminLayout'
import { AdminHomicidiosView } from './views/AdminHomicidiosView'
import { AdminUsuariosView } from './views/AdminUsuariosView'
import { AdminStaffView } from './views/AdminStaffView'
import { AdminLogsView } from './views/AdminLogsView'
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
    { path: 'usuarios', element: <AdminUsuariosView /> },
    { path: 'homicidios', element: <AdminHomicidiosView /> },
    { path: 'staff', element: <AdminStaffView /> },
    { path: 'logs', element: <AdminLogsView /> },
  ],
}
