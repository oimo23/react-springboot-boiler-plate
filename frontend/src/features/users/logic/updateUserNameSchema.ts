import { z } from 'zod'

export const updateUserNameSchema = z.object({
  id: z
    .string()
    .trim()
    .min(1, 'id is required')
    .regex(/^\d+$/, 'id must be a positive integer'),
  name: z
    .string()
    .trim()
    .min(1, 'name must not be blank')
    .max(100, 'name must be less than or equal to 100 characters'),
})

export type UpdateUserNameFormInput = z.infer<typeof updateUserNameSchema>
