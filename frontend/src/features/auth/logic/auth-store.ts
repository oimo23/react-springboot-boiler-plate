let authToken: string | null = null
const listeners = new Set<() => void>()

function notifyListeners() {
  listeners.forEach((listener) => listener())
}

export function getAuth(): string | null {
  return authToken
}

export function setAuth(token: string): void {
  authToken = token
  notifyListeners()
}

export function clearAuth(): void {
  authToken = null
  notifyListeners()
}

export function subscribeAuth(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
