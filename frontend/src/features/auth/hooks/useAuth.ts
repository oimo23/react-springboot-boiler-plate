import { useSyncExternalStore } from 'react'
import { getAuth, subscribeAuth } from '@/features/auth/logic/auth-store'

export function useAuth() {
  const token = useSyncExternalStore(subscribeAuth, getAuth, getAuth)

  return {
    token,
    isAuthenticated: token != null,
  }
}
