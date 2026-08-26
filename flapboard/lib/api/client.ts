import type { ApiErrorDto } from './types'

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '')
const TOKEN_STORAGE_KEY = 'flapboard_auth_token'
const DEFAULT_TIMEOUT_MS = 15000

export class ApiError extends Error {
  public status: number
  public fieldErrors?: string[]
  public path?: string
  public raw: ApiErrorDto

  constructor(errorDto: ApiErrorDto) {
    super(errorDto.message || 'API request failed')
    this.name = 'ApiError'
    this.status = errorDto.status
    this.fieldErrors = errorDto.fieldErrors
    this.path = errorDto.path
    this.raw = errorDto
  }
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function setStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }
}

export interface ApiClientOptions extends RequestInit {
  timeoutMs?: number
}

export async function apiClient<T>(
  endpoint: string,
  options: ApiClientOptions = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`
  const token = getStoredToken()
  const { timeoutMs = DEFAULT_TIMEOUT_MS, ...fetchOptions } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      if (response.status === 401 && token) {
        setStoredToken(null)
      }
      let errorData: ApiErrorDto
      try {
        errorData = await response.json()
      } catch {
        errorData = {
          timestamp: new Date().toISOString(),
          status: response.status,
          error: response.statusText,
          message: `Request failed with status ${response.status}`,
          path: endpoint,
        }
      }
      throw new ApiError(errorData)
    }

    if (response.status === 204) {
      return {} as T
    }

    return await response.json()
  } catch (error: any) {
    clearTimeout(timeoutId)

    if (error instanceof ApiError) {
      throw error
    }

    if (error?.name === 'AbortError') {
      throw new ApiError({
        timestamp: new Date().toISOString(),
        status: 408,
        error: 'REQUEST_TIMEOUT',
        message: `Request to ${endpoint} timed out after ${timeoutMs}ms`,
        path: endpoint,
      })
    }

    throw new ApiError({
      timestamp: new Date().toISOString(),
      status: 0,
      error: 'NETWORK_ERROR',
      message: error instanceof Error ? error.message : 'Failed to connect to server',
      path: endpoint,
    })
  }
}
