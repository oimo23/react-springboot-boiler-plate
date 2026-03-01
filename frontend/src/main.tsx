import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import AppProviders from '@/app/providers'
import '@/index.css'

async function bootstrap() {
  if (import.meta.env.VITE_USE_MSW === 'true') {
    const { worker } = await import('./shared/test/msw/browser')
    await worker.start({ onUnhandledRequest: 'bypass' })
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppProviders>
        <App />
      </AppProviders>
    </StrictMode>,
  )
}

void bootstrap()
