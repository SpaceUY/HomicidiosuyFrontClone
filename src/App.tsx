import { useEffect } from 'react'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { HomicidiosDashboardView } from '@/views/dashboard/HomicidiosDashboardView'

function App() {
  const theme = useDashboardStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return <HomicidiosDashboardView />
}

export default App
