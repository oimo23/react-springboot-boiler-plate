import { http, HttpResponse } from 'msw'
import { getApiBaseUrl } from '@/shared/lib/env'

const allUsers = [
  { id: 1, name: 'Administrator', username: 'admin', enabled: true, role: 'ROLE_USER' },
  { id: 6, name: 'Alice Tanaka', username: 'alice', enabled: true, role: 'ROLE_USER' },
  { id: 7, name: 'Bob Suzuki', username: 'bob', enabled: true, role: 'ROLE_USER' },
]

const paginate = <T,>(items: T[], page: number, size: number) => {
  const start = page * size
  return items.slice(start, start + size)
}

export const handlers = [
  http.get(`${getApiBaseUrl()}/api/me`, () => {
    return HttpResponse.json({
      username: 'admin',
      authorities: [{ authority: 'ROLE_USER' }],
    })
  }),
  http.get(`${getApiBaseUrl()}/api/users`, ({ request }) => {
    const url = new URL(request.url)
    const name = (url.searchParams.get('name') ?? '').trim().toLowerCase()
    const page = Number(url.searchParams.get('page') ?? '0')
    const size = Number(url.searchParams.get('size') ?? '2')

    const filtered = name === ''
      ? allUsers
      : allUsers.filter((user) => user.name.toLowerCase().includes(name))

    const items = paginate(filtered, Math.max(page, 0), Math.max(size, 1))
    const totalElements = filtered.length
    const totalPages = totalElements === 0 ? 0 : Math.ceil(totalElements / Math.max(size, 1))

    return HttpResponse.json({
      items,
      page: Math.max(page, 0),
      size: Math.max(size, 1),
      totalElements,
      totalPages,
    })
  }),
]
