'use client'

import React from 'react'
import { ThemeToggle } from './theme-toggle'
import { SoundToggle } from './sound-toggle'

export function Header() {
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
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
          <span className="rounded-tile bg-amber/10 border border-amber/30 px-3 py-1 text-amber font-semibold">
            Test
          </span>
          <span className="px-3 py-1 text-muted/50 cursor-not-allowed flex items-center gap-1" title="Practice drills coming in Sprint 4">
            Practice
            <span className="text-[9px] bg-panel-edge/80 px-1 py-0.5 rounded text-muted">Soon</span>
          </span>
          <span className="px-3 py-1 text-muted/50 cursor-not-allowed flex items-center gap-1" title="Analytics dashboard coming in Sprint 3">
            Analytics
            <span className="text-[9px] bg-panel-edge/80 px-1 py-0.5 rounded text-muted">Soon</span>
          </span>
        </nav>
      </div>

      {/* Control Actions */}
      <div className="flex items-center gap-2">
        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}
