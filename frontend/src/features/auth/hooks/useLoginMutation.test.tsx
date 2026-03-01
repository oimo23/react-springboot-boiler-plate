import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { clearAuth, getAuth } from '@/features/auth/logic/auth-store'
import { useLoginMutation } from '@/features/auth/hooks/useLoginMutation'
import type { MeResponse } from '@/shared/types/api'

const fetchMeMock = vi.fn<(token: string) => Promise<MeResponse>>()

vi.mock('@/features/auth/api/fetchMe', () => ({
  fetchMe: (token: string) => fetchMeMock(token),
}))

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe('useLoginMutation', () => {
  afterEach(() => {
    clearAuth()
    fetchMeMock.mockReset()
  })

  it('stores auth token on success', async () => {
    fetchMeMock.mockResolvedValue({
      username: 'admin',
      authorities: [{ authority: 'ROLE_USER' }],
    })

    const { result } = renderHook(() => useLoginMutation(), { wrapper })

    await result.current.mutateAsync({ username: 'admin', password: 'password' })

    expect(fetchMeMock).toHaveBeenCalledOnce()
    expect(getAuth()).toBe(btoa('admin:password'))
  })

  it('does not store auth token on failure', async () => {
    fetchMeMock.mockRejectedValue(new Error('Login failed: 401'))

    const { result } = renderHook(() => useLoginMutation(), { wrapper })

    await expect(
      result.current.mutateAsync({ username: 'admin', password: 'bad' }),
    ).rejects.toThrow('Login failed: 401')

    await waitFor(() => {
      expect(getAuth()).toBeNull()
    })
  })
})
