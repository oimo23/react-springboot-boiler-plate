import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { clearAuth, getAuth } from '@/features/auth/logic/auth-store'
import { fetchMe } from '@/features/auth/api/fetchMe'
import type { MeResponse } from '@/shared/types/api'
import { getApiBaseUrl } from '@/shared/lib/env'
import { DEFAULT_USERS_PAGE_SIZE, normalizeUsersSearchParams } from '@/features/users/logic/users-search-params'
import { useUsersQuery } from '@/features/users/hooks/useUsersQuery'
import UsersSearchForm from '@/features/users/components/UsersSearchForm'
import UsersTable from '@/features/users/components/UsersTable'
import UsersPagination from '@/features/users/components/UsersPagination'

function UsersPage() {
  const [me, setMe] = useState<MeResponse | null>(null)
  const [searchName, setSearchName] = useState('')
  const [queryName, setQueryName] = useState('')
  const [page, setPage] = useState(0)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const usersQuery = useUsersQuery(
    normalizeUsersSearchParams({
      name: queryName,
      page,
      size: DEFAULT_USERS_PAGE_SIZE,
    }),
  )

  useEffect(() => {
    const auth = getAuth()
    if (!auth) {
      navigate('/login')
      return
    }

    void fetchMe(auth)
      .then(setMe)
      .catch(() => {
        clearAuth()
        navigate('/login')
      })
  }, [navigate])

  const onSearch = async () => {
    setPage(0)
    setQueryName(searchName)
  }

  const onPrev = async () => {
    setPage((prev) => Math.max(prev - 1, 0))
  }

  const onNext = async () => {
    if (!usersQuery.data) return
    setPage((prev) => (prev + 1 >= usersQuery.data.totalPages ? prev : prev + 1))
  }

  const onLogout = () => {
    clearAuth()
    queryClient.clear()
    navigate('/login')
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>users/search</CardTitle>
              <CardDescription>name search + paging</CardDescription>
            </div>
            <Button variant="outline" onClick={onLogout}>Logout</Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {me && (
            <Alert>
              <AlertTitle>Logged in</AlertTitle>
              <AlertDescription>
                username: {me.username}
                <br />
                roles: {me.authorities.map((a) => a.authority).join(', ')}
              </AlertDescription>
            </Alert>
          )}

          <UsersSearchForm
            value={searchName}
            loading={usersQuery.isFetching}
            onChange={setSearchName}
            onSubmit={onSearch}
          />

          {usersQuery.isError && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {usersQuery.error instanceof Error ? usersQuery.error.message : 'Failed to load users'}
              </AlertDescription>
            </Alert>
          )}

          {usersQuery.isFetching && <p className="text-sm">Loading...</p>}

          {usersQuery.data && (
            <div className="space-y-3">
              <UsersTable items={usersQuery.data.items} />
              <UsersPagination
                page={usersQuery.data.page}
                totalPages={usersQuery.data.totalPages}
                totalElements={usersQuery.data.totalElements}
                loading={usersQuery.isFetching}
                onPrev={onPrev}
                onNext={onNext}
              />
            </div>
          )}

          <p className="text-muted-foreground text-xs">
            API Base URL: <code>{getApiBaseUrl()}</code>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default UsersPage
