'use client'

import React, { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { typingApi } from '@/lib/api/typing'
import type { TypingSessionDto } from '@/lib/api/types'
import { X, LogOut, Trophy, Target, Clock, Zap, History, Calendar } from 'lucide-react'

export function UserProfileModal() {
  const { activeModal, closeModals, user, progress, logout } = useAuth()
  const [sessions, setSessions] = useState<TypingSessionDto[]>([])
  const [loadingSessions, setLoadingSessions] = useState(false)

  useEffect(() => {
    if (activeModal === 'profile' && user) {
      setLoadingSessions(true)
      typingApi
        .getSessions(0, 5)
        .then((res) => {
          if (Array.isArray(res)) {
            setSessions(res)
          } else if ((res as any)?.content) {
            setSessions((res as any).content)
          }
        })
        .catch((err) => console.error('Failed to load recent sessions', err))
        .finally(() => setLoadingSessions(false))
    }
  }, [activeModal, user])

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal === 'profile') {
        closeModals()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeModal, closeModals])

  if (activeModal !== 'profile' || !user) return null

  const formattedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently'

  return (
    <div
      className="modal-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={closeModals}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-pop steel-frame relative w-full max-w-lg p-6 sm:p-8 text-left border border-panel-edge bg-panel rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeModals}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-panel-edge bg-tile/50 text-muted hover:text-foreground hover:bg-tile transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* User Identity Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="flex size-12 items-center justify-center rounded-full border border-amber/40 bg-amber/15 font-mono text-lg font-bold text-amber">
            {user.displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 id="profile-title" className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {user.displayName}
            </h3>
            <div className="flex items-center gap-3 font-mono text-xs text-muted mt-0.5">
              <span>{user.email}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Calendar className="size-3" />
                Member since {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Performance Highlights Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 font-mono">
          <div className="flex flex-col items-center justify-center rounded-md border border-amber/30 bg-amber/5 p-3 text-center">
            <Trophy className="size-4 text-amber mb-1" />
            <span className="text-xl font-bold tabular-nums text-amber">
              {progress?.bestWpm || 0}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">Best WPM</span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge bg-tile/40 p-3 text-center">
            <Zap className="size-4 text-foreground/70 mb-1" />
            <span className="text-xl font-bold tabular-nums text-foreground">
              {progress?.avgWpm ? progress.avgWpm.toFixed(1) : '0'}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">Avg WPM</span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge bg-tile/40 p-3 text-center">
            <Target className="size-4 text-emerald-400 mb-1" />
            <span className="text-xl font-bold tabular-nums text-emerald-400">
              {progress?.avgAccuracy ? `${progress.avgAccuracy.toFixed(1)}%` : '0%'}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">Accuracy</span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge bg-tile/40 p-3 text-center">
            <Clock className="size-4 text-foreground/70 mb-1" />
            <span className="text-xl font-bold tabular-nums text-foreground">
              {progress?.totalTests || 0}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">Tests Taken</span>
          </div>
        </div>

        {/* Recent Session History */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5 font-mono text-xs text-muted mb-2.5">
            <History className="size-3.5" />
            <span className="uppercase tracking-wider">Recent Cloud Sessions</span>
          </div>

          {loadingSessions ? (
            <div className="rounded border border-panel-edge bg-tile/20 p-4 text-center font-mono text-xs text-muted">
              Loading recent sessions...
            </div>
          ) : sessions.length === 0 ? (
            <div className="rounded border border-panel-edge bg-tile/20 p-4 text-center font-mono text-xs text-muted">
              No typing tests completed yet. Start typing to record your first run!
            </div>
          ) : (
            <div className="space-y-2 font-mono text-xs">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded border border-panel-edge/70 bg-tile/40 px-3.5 py-2 hover:border-amber/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-amber">{s.wpm} WPM</span>
                    <span className="text-emerald-400">{s.accuracy.toFixed(1)}%</span>
                    <span className="text-[10px] uppercase text-muted bg-panel px-1.5 py-0.5 rounded">
                      {s.mode.replace('_', ' ')}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted">
                    {new Date(s.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between border-t border-panel-edge pt-4">
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-tile border border-error/40 bg-error/10 px-4 py-2 font-mono text-xs font-semibold text-error hover:bg-error/20 transition-colors"
          >
            <LogOut className="size-3.5" />
            <span>Sign Out</span>
          </button>

          <button
            type="button"
            onClick={closeModals}
            className="rounded-tile bg-tile px-5 py-2 font-mono text-xs font-bold uppercase text-foreground hover:bg-tile-edge transition-colors border border-panel-edge"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
