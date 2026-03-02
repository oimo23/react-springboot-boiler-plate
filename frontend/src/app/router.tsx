import { createBrowserRouter } from 'react-router-dom'
import LoginPage from '@/features/auth/pages/LoginPage'
import UserNameEditPage from '@/features/users/pages/UserNameEditPage'
import UsersPage from '@/features/users/pages/UsersPage'
import { GuestOnly, HomeRedirect, RequireAuth } from '@/app/guards'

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
    path: '/users/name',
    element: (
      <RequireAuth>
        <UserNameEditPage />
      </RequireAuth>
    ),
  },
  {
    path: '*',
    element: <HomeRedirect />,
  },
])
