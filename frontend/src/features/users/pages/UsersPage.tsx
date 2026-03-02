import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { getApiBaseUrl } from '@/shared/lib/env'
import UsersSearchForm from '@/features/users/components/UsersSearchForm'
import UsersTable from '@/features/users/components/UsersTable'
import UsersPagination from '@/features/users/components/UsersPagination'
import { useUsersPageController } from '@/features/users/hooks/useUsersPageController'
import { useNavigate } from 'react-router-dom'

function UsersPage() {
  const navigate = useNavigate()
  const {
    me,
    authError,
    searchName,
    setSearchName,
    usersQuery,
    onSearch,
    onPrev,
    onNext,
    onLogout,
  } = useUsersPageController()

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>users/search</CardTitle>
              <CardDescription>name search + paging</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => navigate('/users/name')}>
                Edit Name
              </Button>
              <Button variant="outline" onClick={onLogout}>
                Logout
              </Button>
            </div>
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

          {authError && (
            <Alert variant="destructive">
              <AlertTitle>Auth error</AlertTitle>
              <AlertDescription>{authError}</AlertDescription>
            </Alert>
          )}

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
