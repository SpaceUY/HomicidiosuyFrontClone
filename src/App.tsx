import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { HomicidiosDashboardView } from '@/views/dashboard/HomicidiosDashboardView'
import { LoginView } from '@/modules/auth/views/LoginView'
import { CommunityPostView } from '@/modules/dashboard/views/CommunityPostView'
import { adminRoutes } from '@/modules/admin/routes'

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomicidiosDashboardView />,
  },
  {
    path: '/community/post/:id',
    element: <CommunityPostView />,
  },
  {
    path: '/login',
    element: <LoginView />,
  },
  adminRoutes,
])

function ThemeSync() {
  const theme = useDashboardStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return null
}

function App() {
  return (
    <>
      <ThemeSync />
      <RouterProvider router={router} />
    </>
  )
}

export default App
