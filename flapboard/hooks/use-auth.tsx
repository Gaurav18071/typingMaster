'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { authApi } from '@/lib/api/auth'
import { typingApi } from '@/lib/api/typing'
import { getStoredToken } from '@/lib/api/client'
import type { UserDto, UserProgressDto } from '@/lib/api/types'

interface AuthContextType {
  user: UserDto | null
  progress: UserProgressDto | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (data: { email: string; password: string }) => Promise<void>
  register: (data: { name?: string; displayName?: string; email: string; password: string }) => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
  refreshProgress: () => Promise<void>
  openLoginModal: () => void
  openRegisterModal: () => void
  openProfileModal: () => void
  closeModals: () => void
  activeModal: 'login' | 'register' | 'profile' | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserDto | null>(null)
  const [progress, setProgress] = useState<UserProgressDto | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeModal, setActiveModal] = useState<'login' | 'register' | 'profile' | null>(null)

  const refreshUser = useCallback(async () => {
    const token = getStoredToken()
    if (!token) {
      setUser(null)
      setProgress(null)
      setIsLoading(false)
      return
    }

    try {
      const userData = await authApi.getMe()
      setUser(userData)
      try {
        const progressData = await typingApi.getUserProgress()
        setProgress(progressData)
      } catch {
        // Progress fetch error shouldn't invalidate user
      }
    } catch {
      // Invalid/expired token
      authApi.logout()
      setUser(null)
      setProgress(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refreshProgress = useCallback(async () => {
    if (!user) return
    try {
      const progressData = await typingApi.getUserProgress()
      setProgress(progressData)
    } catch (e) {
      console.error('Failed to refresh progress', e)
    }
  }, [user])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const login = async (data: { email: string; password: string }) => {
    const res = await authApi.login(data)
    setUser(res.user)
    await refreshProgress()
    setActiveModal(null)
  }

  const register = async (data: { name?: string; displayName?: string; email: string; password: string }) => {
    const res = await authApi.register(data)
    setUser(res.user)
    await refreshProgress()
    setActiveModal(null)
  }

  const logout = () => {
    authApi.logout()
    setUser(null)
    setProgress(null)
    setActiveModal(null)
  }

  const openLoginModal = () => setActiveModal('login')
  const openRegisterModal = () => setActiveModal('register')
  const openProfileModal = () => setActiveModal('profile')
  const closeModals = () => setActiveModal(null)

  return (
    <AuthContext.Provider
      value={{
        user,
        progress,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
        refreshProgress,
        openLoginModal,
        openRegisterModal,
        openProfileModal,
        closeModals,
        activeModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
