import { describe, expect, test } from 'vitest'
import { updateUserNameSchema } from '@/features/users/logic/updateUserNameSchema'

describe('updateUserNameSchema', () => {
  test('accepts valid input and trims values', () => {
    const result = updateUserNameSchema.parse({
      id: ' 6 ',
      name: '  山田 太郎  ',
    })

    expect(result).toEqual({
      id: '6',
      name: '山田 太郎',
    })
  })

  test('rejects invalid values', () => {
    const result = updateUserNameSchema.safeParse({
      id: '0',
      name: '   ',
    })
    expect(result.success).toBe(false)
  })
})
