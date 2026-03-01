import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { clearAuth, getAuth } from '@/features/auth/logic/auth-store'
import { fetchMe } from '@/features/auth/api/fetchMe'
import { DEFAULT_USERS_PAGE_SIZE, normalizeUsersSearchParams } from '@/features/users/logic/users-search-params'
import { useUsersQuery } from '@/features/users/hooks/useUsersQuery'
import type { MeResponse } from '@/shared/types/api'

export function useUsersPageController() {
  const [me, setMe] = useState<MeResponse | null>(null)
  const [searchName, setSearchName] = useState('')
  const [queryName, setQueryName] = useState('')
  const [page, setPage] = useState(0)
  const [authError, setAuthError] = useState('')
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const auth = getAuth()

  const usersQuery = useUsersQuery(
    normalizeUsersSearchParams({
      name: queryName,
      page,
      size: DEFAULT_USERS_PAGE_SIZE,
    }),
    auth,
  )

  useEffect(() => {
    if (!auth) {
      navigate('/login')
      return
    }

    void fetchMe(auth)
      .then((meResponse) => {
        setAuthError('')
        setMe(meResponse)
      })
      .catch((e) => {
        clearAuth()
        setMe(null)
        setAuthError(e instanceof Error ? e.message : 'Authentication failed')
        navigate('/login')
      })
  }, [auth, navigate])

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

  return {
    me,
    authError,
    searchName,
    setSearchName,
    usersQuery,
    onSearch,
    onPrev,
    onNext,
    onLogout,
  }
}
