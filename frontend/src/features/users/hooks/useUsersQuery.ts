import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from '@/features/users/api/fetchUsers'
import { normalizeUsersSearchParams, type UsersSearchParams } from '@/features/users/logic/usersSearchParams'
import { usersQueryKey } from '@/features/users/logic/usersQueryKey'

export function useUsersQuery(params: UsersSearchParams, auth: string | null) {
  const normalized = normalizeUsersSearchParams(params)

  return useQuery({
    queryKey: usersQueryKey(normalized),
    queryFn: () => {
      if (!auth) {
        throw new Error('Not authenticated')
      }
      return fetchUsers(normalized, auth)
    },
    enabled: auth != null,
  })
}
