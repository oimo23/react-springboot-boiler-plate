import { getApiBaseUrl } from '@/shared/lib/env'
import { fetchJson } from '@/shared/lib/http'
import type { UsersPageResponse } from '@/shared/types/api'
import type { UsersSearchParams } from '@/features/users/logic/users-search-params'

export function fetchUsers(params: UsersSearchParams, basicAuth: string): Promise<UsersPageResponse> {
  const query = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  })
  if (params.name !== '') {
    query.set('name', params.name)
  }

  return fetchJson<UsersPageResponse>(`${getApiBaseUrl()}/api/users?${query.toString()}`, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${basicAuth}`,
    },
  })
}
