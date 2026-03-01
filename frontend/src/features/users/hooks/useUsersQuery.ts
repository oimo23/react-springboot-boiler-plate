import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from '@/features/users/api/fetchUsers'
import { getAuth } from '@/features/auth/logic/auth-store'
import { normalizeUsersSearchParams, type UsersSearchParams } from '@/features/users/logic/users-search-params'
import { usersQueryKey } from '@/features/users/logic/users-query-key'

export function useUsersQuery(params: UsersSearchParams) {
  const auth = getAuth()
  const normalized = normalizeUsersSearchParams(params)

  return useQuery({
    queryKey: usersQueryKey(normalized),
    queryFn: () => fetchUsers(normalized, auth as string),
    enabled: auth != null,
  })
}
