/* eslint-disable react-refresh/only-export-components */
import { Navigate, createBrowserRouter } from 'react-router-dom'
import type { ReactNode } from 'react'
import LoginPage from '@/features/auth/pages/LoginPage'
import UsersPage from '@/features/users/pages/UsersPage'
import { hasAuth } from '@/features/auth/logic/auth-selectors'

function HomeRedirect() {
  return <Navigate to={hasAuth() ? '/users' : '/login'} replace />
}

function GuestOnly({ children }: { children: ReactNode }) {
  return hasAuth() ? <Navigate to="/users" replace /> : <>{children}</>
}

function RequireAuth({ children }: { children: ReactNode }) {
  return hasAuth() ? <>{children}</> : <Navigate to="/login" replace />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeRedirect />,
  },
  {
    path: '/login',
    element: (
      <GuestOnly>
        <LoginPage />
      </GuestOnly>
    ),
  },
  {
    path: '/users',
    element: (
      <RequireAuth>
        <UsersPage />
      </RequireAuth>
    ),
  },
  {
    path: '*',
    element: <HomeRedirect />,
  },
])
