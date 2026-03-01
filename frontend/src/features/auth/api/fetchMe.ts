import { getApiBaseUrl } from '@/shared/lib/env'
import { fetchJson } from '@/shared/lib/http'
import type { MeResponse } from '@/shared/types/api'

export function fetchMe(basicAuth: string): Promise<MeResponse> {
  return fetchJson<MeResponse>(`${getApiBaseUrl()}/api/me`, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${basicAuth}`,
    },
  })
}
