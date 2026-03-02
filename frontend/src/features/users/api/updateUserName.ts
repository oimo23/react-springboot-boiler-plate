import { getApiBaseUrl } from '@/shared/lib/env'
import { fetchJson } from '@/shared/lib/http'
import type { UserNameUpdateResponse } from '@/shared/types/api'

export function updateUserName(params: {
  id: number
  name: string
  basicAuth: string
}): Promise<UserNameUpdateResponse> {
  return fetchJson<UserNameUpdateResponse>(`${getApiBaseUrl()}/api/users/${params.id}/name`, {
    method: 'PUT',
    headers: {
      Authorization: `Basic ${params.basicAuth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: params.name,
    }),
  })
}
