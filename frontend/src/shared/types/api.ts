export type MeResponse = {
  username: string
  authorities: Array<{ authority: string }>
}

export type UserSummary = {
  id: number
  name: string
  username: string
  enabled: boolean
  role: string
}

export type UsersPageResponse = {
  items: UserSummary[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export type UserNameUpdateResponse = {
  id: number
  name: string
}

export type ApiFieldErrorResponse = {
  field: string
  message: string
}

export type ApiErrorResponse = {
  code: string
  message: string
  errors: ApiFieldErrorResponse[]
}
