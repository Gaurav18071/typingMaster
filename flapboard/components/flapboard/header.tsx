'use client'

import React from 'react'
import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { SoundToggle } from './sound-toggle'
import { useAuth } from '@/hooks/use-auth'
import { User, LogIn, Sparkles } from 'lucide-react'

export function Header() {
  const { user, isAuthenticated, openLoginModal, openRegisterModal, openProfileModal } = useAuth()

  return (
    <header className="flex w-full items-center justify-between py-2 border-b border-panel-edge/60 mb-4">
      {/* Brand & Product Title */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-tile border border-tile-edge bg-tile font-mono text-base font-bold text-amber shadow-sm"
          >
            F
          </span>
          <h1 className="font-display text-xl font-extrabold tracking-tight">
            Flap<span className="text-amber">board</span>
          </h1>
        </div>

        {/* Product Navigation Shell */}
        <nav className="hidden md:flex items-center gap-1.5 font-mono text-xs">
          <Link
            href="/"
            className="rounded-tile bg-amber/10 border border-amber/30 px-3 py-1 text-amber font-semibold hover:bg-amber/20 transition-colors"
          >
            Test
          </Link>
          <Link
            href="/progress"
            className="rounded-tile px-3 py-1 text-muted hover:text-foreground hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
          >
            Progress
            <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded font-bold">New</span>
          </Link>
        </nav>
      </div>

      {/* Control Actions & User Auth */}
      <div className="flex items-center gap-2.5">
        {isAuthenticated && user ? (
          <button
            type="button"
            onClick={openProfileModal}
            className="flex items-center gap-2 rounded-tile border border-amber/40 bg-amber/10 px-3 py-1.5 font-mono text-xs text-foreground hover:bg-amber/20 transition-colors"
            title="View profile & statistics"
          >
            <div className="flex size-5 items-center justify-center rounded-full bg-amber text-[10px] font-bold text-background">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            <span className="font-bold hidden sm:inline max-w-[120px] truncate">
              {user.displayName}
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <button
              type="button"
              onClick={openLoginModal}
              className="rounded-tile px-3 py-1.5 text-muted hover:text-foreground transition-colors flex items-center gap-1"
            >
              <LogIn className="size-3.5" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={openRegisterModal}
              className="rounded-tile border border-amber/40 bg-amber px-3 py-1.5 font-bold text-background hover:bg-amber/90 transition-transform active:scale-[0.98] hidden sm:flex items-center gap-1"
            >
              <Sparkles className="size-3.5" />
              <span>Join</span>
            </button>
          </div>
        )}

        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}

