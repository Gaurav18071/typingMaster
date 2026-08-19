'use client'

import React from 'react'
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react'

type HeroProps = {
  onStartTyping: () => void
}

export function Hero({ onStartTyping }: HeroProps) {
  return (
    <section className="flex flex-col items-center text-center py-6 sm:py-10 max-w-2xl mx-auto">
      {/* Badge */}
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-amber">
        <Zap className="size-3.5" />
        <span>Split-Flap Departure Engine</span>
      </div>

      {/* Main Headline */}
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.15]">
        HOW FAST CAN YOUR <br className="hidden sm:inline" />
        <span className="text-amber">FINGERS ACTUALLY THINK?</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 font-sans text-sm text-muted sm:text-base max-w-lg leading-relaxed">
        Test your speed. Discover your hesitation keys. Master your mechanical typing fingerprint.
      </p>

      {/* CTA Group */}
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={onStartTyping}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-tile bg-amber px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-background shadow-lg shadow-amber/20 transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          <span>Start Typing</span>
          <ArrowRight className="size-4" />
        </button>

        <div className="flex items-center gap-4 text-xs font-mono text-muted px-2 py-1">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-amber/80" />
            No account required
          </span>
          <span className="opacity-30">·</span>
          <span>30s Test</span>
        </div>
      </div>
    </section>
  )
}
