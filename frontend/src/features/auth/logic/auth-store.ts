let authToken: string | null = null

export function getAuth(): string | null {
  return authToken
}

export function setAuth(token: string): void {
  authToken = token
}

export function clearAuth(): void {
  authToken = null
}
