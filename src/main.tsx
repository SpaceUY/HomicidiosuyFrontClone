import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from '@/common/components/ErrorBoundary'
import { AppQueryProvider } from '@/common/providers/QueryProvider'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <AppQueryProvider>
        <App />
      </AppQueryProvider>
    </ErrorBoundary>
  </StrictMode>,
)
