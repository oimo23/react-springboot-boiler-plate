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
