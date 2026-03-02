export class HttpError extends Error {
  status: number
  kind: 'http' | 'network'
  body: unknown

  constructor(status: number, message: string, body: unknown = null) {
    super(message)
    this.status = status
    this.kind = 'http'
    this.body = body
  }
}

export function resolveHttpErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.body && typeof error.body === 'object' && 'message' in error.body) {
      const message = (error.body as { message?: unknown }).message
      if (typeof message === 'string' && message.trim() !== '') {
        return message
      }
    }
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Unexpected error'
}

export function resolveHttpErrorDetails(error: unknown): string[] {
  if (!(error instanceof HttpError)) {
    return []
  }

  if (!error.body || typeof error.body !== 'object' || !('errors' in error.body)) {
    return []
  }

  const errors = (error.body as { errors?: unknown }).errors
  if (!Array.isArray(errors)) {
    return []
  }

  return errors
    .flatMap((item) => {
      if (!item || typeof item !== 'object') {
        return []
      }
      const field = 'field' in item ? String((item as { field: unknown }).field) : ''
      const message = 'message' in item ? String((item as { message: unknown }).message) : ''
      if (message.trim() === '') {
        return []
      }
      return field.trim() === '' ? [message] : [`${field}: ${message}`]
    })
    .slice(0, 3)
}

export async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(input, init)
  } catch (e) {
    const error = new HttpError(0, e instanceof Error ? e.message : 'Network error')
    error.kind = 'network'
    throw error
  }

  if (!response.ok) {
    let body: unknown = null
    try {
      body = await response.json()
    } catch {
      body = null
    }
    throw new HttpError(response.status, `Request failed: ${response.status}`, body)
  }
  return (await response.json()) as T
}
