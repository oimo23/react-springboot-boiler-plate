import { afterEach, describe, expect, it } from 'vitest'
import { clearAuth, getAuth, setAuth } from '@/features/auth/logic/auth-store'

describe('auth-store', () => {
  afterEach(() => {
    clearAuth()
  })

  it('is empty by default', () => {
    expect(getAuth()).toBeNull()
  })

  it('stores auth token', () => {
    setAuth('token-123')
    expect(getAuth()).toBe('token-123')
  })

  it('clears auth token', () => {
    setAuth('token-123')
    clearAuth()
    expect(getAuth()).toBeNull()
  })
})
