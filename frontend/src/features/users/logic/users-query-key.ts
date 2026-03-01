import type { UsersSearchParams } from './users-search-params'

export function usersQueryKey(params: UsersSearchParams) {
  return ['users', params] as const
}
