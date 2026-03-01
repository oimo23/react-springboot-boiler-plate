import { getAuth } from './auth-store'

export function hasAuth(): boolean {
  return getAuth() != null
}
