'use client'

import React from 'react'
import { useAuth } from '@/hooks/use-auth'
import { UserPlus, Sparkles, CheckCircle2, UserCheck, ArrowRight } from 'lucide-react'

export function SaveProgressSection() {
  const { user, progress, isAuthenticated, openRegisterModal, openProfileModal } = useAuth()

  if (isAuthenticated && user) {
    return (
      <section className="w-full rounded-lg border border-panel-edge bg-gradient-to-b from-panel to-tile p-6 sm:p-8 shadow-xl my-6 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-2">
              <CheckCircle2 className="size-3.5" />
              <span>Cloud Sync Active · PostgreSQL Verified</span>
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              PERSISTENT PROFILE READY
            </h3>
            <p className="font-sans text-sm text-muted mt-2 leading-relaxed">
              Welcome back, <span className="font-semibold text-foreground">{user.displayName}</span>. Your typing tests are automatically recorded to your personal account. You have completed{' '}
              <span className="font-mono text-amber font-bold">{progress?.totalTests || 0} tests</span> with a personal best of{' '}
              <span className="font-mono text-amber font-bold">{progress?.bestWpm || 0} WPM</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openProfileModal}
              className="inline-flex items-center gap-2 rounded-tile bg-amber px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <UserCheck className="size-4" />
              <span>View Profile & Analytics</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full rounded-lg border border-panel-edge bg-gradient-to-b from-panel to-tile p-6 sm:p-8 shadow-xl my-6 text-center sm:text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="max-w-lg">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber mb-2">
            <Sparkles className="size-3.5" />
            <span>Sprint 5 · Cloud Diagnostics & Accounts</span>
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            SAVE YOUR PROGRESS
          </h3>
          <p className="font-sans text-sm text-muted mt-2 leading-relaxed">
            Your typing tests become significantly more valuable when recorded over time. Create a free account to persist your test results, calculate accurate historical averages, and track speed gains.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openRegisterModal}
            className="inline-flex items-center gap-2 rounded-tile bg-amber px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <UserPlus className="size-4" />
            <span>Create Free Account</span>
          </button>
        </div>
      </div>
    </section>
  )
}

