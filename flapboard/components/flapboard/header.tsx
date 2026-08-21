'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './theme-toggle'
import { SoundToggle } from './sound-toggle'
import { useAuth } from '@/hooks/use-auth'
import { LogIn, Sparkles, Activity, Gauge } from 'lucide-react'

export function Header() {
  const pathname = usePathname()
  const { user, isAuthenticated, openLoginModal, openRegisterModal, openProfileModal } = useAuth()

  const isTestActive = pathname === '/'
  const isProgressActive = pathname === '/progress'

  return (
    <header className="flex w-full items-center justify-between py-3 border-b border-panel-edge/60 mb-5" role="banner">
      {/* Brand & Product Title */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2 rounded" aria-label="Flapboard Home">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-tile border border-tile-edge bg-tile font-mono text-base font-bold text-amber shadow-sm group-hover:border-amber/50 transition-colors"
          >
            F
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight">
            Flap<span className="text-amber">board</span>
          </span>
        </Link>

        {/* Product Navigation */}
        <nav className="flex items-center gap-1 font-mono text-xs" aria-label="Main Navigation">
          <Link
            href="/"
            aria-current={isTestActive ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-tile px-3 py-1.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-amber ${
              isTestActive
                ? 'bg-amber/15 border border-amber/30 text-amber'
                : 'text-muted hover:text-foreground hover:bg-tile/70 border border-transparent'
            }`}
          >
            <Gauge className="size-3.5" />
            <span>Test</span>
          </Link>
          <Link
            href="/progress"
            aria-current={isProgressActive ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-tile px-3 py-1.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-amber ${
              isProgressActive
                ? 'bg-amber/15 border border-amber/30 text-amber'
                : 'text-muted hover:text-foreground hover:bg-tile/70 border border-transparent'
            }`}
          >
            <Activity className="size-3.5" />
            <span>Intelligence</span>
          </Link>
        </nav>
      </div>

      {/* Control Actions & User Auth */}
      <div className="flex items-center gap-2">
        {isAuthenticated && user ? (
          <button
            type="button"
            onClick={openProfileModal}
            className="flex items-center gap-2 rounded-tile border border-amber/40 bg-amber/10 px-3 py-1.5 font-mono text-xs text-foreground hover:bg-amber/20 transition-colors focus-visible:outline-2 focus-visible:outline-amber cursor-pointer"
            title="View profile & statistics"
            aria-label={`Open profile for ${user.displayName}`}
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
              className="rounded-tile px-3 py-1.5 text-muted hover:text-foreground transition-colors flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-amber cursor-pointer"
            >
              <LogIn className="size-3.5" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={openRegisterModal}
              className="rounded-tile border border-amber/40 bg-amber px-3 py-1.5 font-bold text-background hover:bg-amber/90 transition-transform active:scale-[0.98] hidden sm:flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-amber cursor-pointer"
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
