import type { UsersSearchParams } from './usersSearchParams'

export function usersQueryKey(params: UsersSearchParams) {
  return ['users', params] as const
}
