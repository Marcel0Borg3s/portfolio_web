import type { ChatAnswer, Portfolio, SessionHistory } from '../types/portfolio'

export const API_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://127.0.0.1:8010'

export class ApiError extends Error {
  status: number
  code?: string

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    })
  } catch {
    throw new ApiError('Não foi possível falar com a API. Ela está rodando?', 0, 'network')
  }

  if (!response.ok) {
    let detail = `Falha na requisição (${response.status}).`
    let code: string | undefined
    try {
      const payload = (await response.json()) as { detail?: string; code?: string }
      detail = payload.detail ?? detail
      code = payload.code
    } catch {
      // resposta sem JSON: mantém a mensagem padrão
    }
    throw new ApiError(detail, response.status, code)
  }

  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}

export const api = {
  portfolio: () => request<Portfolio>('/api/v1/portfolio/'),
  chat: (question: string, sessionId: string | null) =>
    request<ChatAnswer>('/api/v1/knowledge/chat/', {
      method: 'POST',
      body: JSON.stringify({ question, session_id: sessionId }),
    }),
  history: (sessionId: string) => request<SessionHistory>(`/api/v1/knowledge/chat/${sessionId}/`),
  clearSession: (sessionId: string) =>
    request<void>(`/api/v1/knowledge/chat/${sessionId}/`, { method: 'DELETE' }),
  health: () => request<{ status: string }>('/api/health/'),
}
