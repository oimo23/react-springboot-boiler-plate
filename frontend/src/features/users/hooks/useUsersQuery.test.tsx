import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, afterEach } from 'vitest'
import { TestQueryProvider } from '@/shared/test/test-query-client'
import { setAuth, clearAuth } from '@/features/auth/logic/auth-store'
import { useUsersQuery } from '@/features/users/hooks/useUsersQuery'

describe('useUsersQuery', () => {
  afterEach(() => {
    clearAuth()
  })

  it('returns users from msw handler', async () => {
    setAuth('dummy-token')

    const { result } = renderHook(
      () => useUsersQuery({ name: 'ali', page: 0, size: 2 }, 'dummy-token'),
      { wrapper: TestQueryProvider },
    )

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })

    expect(result.current.data?.totalElements).toBe(1)
    expect(result.current.data?.items[0].name).toBe('Alice Tanaka')
  })
})
