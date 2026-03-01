import { describe, expect, it } from 'vitest'
import { normalizeUsersSearchParams } from '@/features/users/logic/users-search-params'

describe('normalizeUsersSearchParams', () => {
  it('trims name and normalizes invalid page/size', () => {
    expect(
      normalizeUsersSearchParams({ name: '  ali ', page: -1, size: 0 }),
    ).toEqual({ name: 'ali', page: 0, size: 2 })
  })

  it('keeps valid params', () => {
    expect(
      normalizeUsersSearchParams({ name: '', page: 2, size: 5 }),
    ).toEqual({ name: '', page: 2, size: 5 })
  })
})
