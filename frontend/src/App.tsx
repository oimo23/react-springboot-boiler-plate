import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { Toaster } from '@/shared/ui/sonner'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App
