import { apiClient } from './client'
import type { CreateTypingSessionDto, TypingSessionDto, UserProgressDto } from './types'

export const typingApi = {
  async saveSession(session: CreateTypingSessionDto): Promise<TypingSessionDto> {
    return await apiClient<TypingSessionDto>('/api/typing/sessions', {
      method: 'POST',
      body: JSON.stringify(session),
    })
  },

  async getSessions(page?: number, size: number = 20): Promise<TypingSessionDto[]> {
    const query = page !== undefined ? `?page=${page}&size=${size}` : ''
    const res = await apiClient<TypingSessionDto[] | { content: TypingSessionDto[] }>(`/api/typing/sessions${query}`)
    if (Array.isArray(res)) {
      return res
    }
    if (res && Array.isArray(res.content)) {
      return res.content
    }
    return []
  },

  async getSessionById(id: number): Promise<TypingSessionDto> {
    return await apiClient<TypingSessionDto>(`/api/typing/sessions/${id}`)
  },

  async getUserProgress(): Promise<UserProgressDto> {
    return await apiClient<UserProgressDto>('/api/users/me/progress')
  },
}
