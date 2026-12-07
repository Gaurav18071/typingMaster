'use client'

import React, { useRef, useEffect } from 'react'
import { Header } from '@/components/flapboard/header'
import { Hero } from '@/components/flapboard/hero'
import { TypingConsole } from '@/components/flapboard/typing-console'
import { PersonalBestCard } from '@/components/flapboard/personal-best-card'
import { FeaturesOverview } from '@/components/flapboard/features-overview'
import { SaveProgressSection } from '@/components/flapboard/save-progress-section'
import { preloadSounds } from '@/lib/sound'

export default function Page() {
  const consoleRef = useRef<HTMLDivElement>(null)

  // Preload custom audio files on mount
  useEffect(() => {
    preloadSounds()
  }, [])

  const handleStartTyping = () => {
    consoleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    const focusTarget = consoleRef.current?.querySelector('[role="textbox"]') as HTMLElement | null
    focusTarget?.focus()
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col px-4 py-6 sm:px-6 sm:py-8">
      {/* Product Shell Header */}
      <Header />

      {/* Hero Section */}
      <Hero onStartTyping={handleStartTyping} />

      {/* Main Split-Flap Typing Experience */}
      <div ref={consoleRef} className="my-6 w-full scroll-mt-6">
        <React.Suspense fallback={<div className="h-64 w-full animate-pulse rounded-lg bg-panel" />}>
          <TypingConsole />
        </React.Suspense>
      </div>

      {/* Session Personal Best Tracker */}
      <PersonalBestCard onStartTest={handleStartTyping} />

      {/* Product Differentiation Overview */}
      <FeaturesOverview />

      {/* Cloud Progress & Account Teaser */}
      <SaveProgressSection />

      {/* Footer */}
      <footer className="mt-8 flex flex-col items-center justify-center border-t border-panel-edge pt-6 pb-4 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          Flapboard · Mechanical Split-Flap Typing Engine
        </p>
        <p className="font-mono text-[10px] text-muted/60 mt-1">
          Designed for speed, precision, and typing behavior analytics.
        </p>
      </footer>
    </main>
  )
}
