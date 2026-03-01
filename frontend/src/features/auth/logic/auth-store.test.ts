import { afterEach, describe, expect, it } from 'vitest'
import { clearAuth, getAuth, setAuth, subscribeAuth } from '@/features/auth/logic/auth-store'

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

  it('notifies subscribers on auth changes', () => {
    let callCount = 0
    const unsubscribe = subscribeAuth(() => {
      callCount += 1
    })

    setAuth('token-123')
    clearAuth()
    unsubscribe()

    expect(callCount).toBe(2)
  })
})
