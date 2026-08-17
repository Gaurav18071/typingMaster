import { apiClient, setStoredToken } from './client'
import type { AuthResponseDto, UserDto } from './types'

export const authApi = {
  async register(data: { displayName: string; email: string; password: string }): Promise<AuthResponseDto> {
    const res = await apiClient<AuthResponseDto>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    if (res.token) {
      setStoredToken(res.token)
    }
    return res
  },

  async login(data: { email: string; password: string }): Promise<AuthResponseDto> {
    const res = await apiClient<AuthResponseDto>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    if (res.token) {
      setStoredToken(res.token)
    }
    return res
  },

  async getMe(): Promise<UserDto> {
    return await apiClient<UserDto>('/api/auth/me')
  },

  logout(): void {
    setStoredToken(null)
  },
}
