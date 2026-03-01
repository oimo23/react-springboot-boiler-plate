export const DEFAULT_USERS_PAGE_SIZE = 2

export type UsersSearchParams = {
  name: string
  page: number
  size: number
}

export function normalizeUsersSearchParams(input: UsersSearchParams): UsersSearchParams {
  return {
    name: input.name.trim(),
    page: Math.max(input.page, 0),
    size: input.size <= 0 ? DEFAULT_USERS_PAGE_SIZE : input.size,
  }
}
