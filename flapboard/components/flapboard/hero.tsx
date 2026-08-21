'use client'

import React from 'react'
import { ArrowRight, Zap, Sparkles, Brain, Target, Activity, ShieldCheck, ChevronDown } from 'lucide-react'

type HeroProps = {
  onStartTyping: () => void
}

export function Hero({ onStartTyping }: HeroProps) {
  const handleScrollToWorkflow = () => {
    const el = document.getElementById('how-it-works')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="flex flex-col items-center text-center py-6 sm:py-10 max-w-3xl mx-auto">
      {/* Badge */}
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-amber">
        <Zap className="size-3.5 text-amber" />
        <span>Split-Flap Mechanical Engine + Performance Intelligence</span>
      </div>

      {/* Main Headline */}
      <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.12]">
        AI-POWERED ADAPTIVE PRACTICE <br className="hidden sm:inline" />
        <span className="text-amber">BUILT AROUND YOUR WEAKNESSES.</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 font-sans text-sm text-muted sm:text-base max-w-xl leading-relaxed">
        Flapboard measures your micro-hesitations, finger transition latency, and error clusters on a tactile split-flap departure board—then generates targeted adaptive drills to permanently eliminate typing bottlenecks.
      </p>

      {/* CTA Group */}
      <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={onStartTyping}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-tile bg-amber px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-background shadow-lg shadow-amber/20 transition-all hover:scale-[1.02] hover:bg-amber/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber cursor-pointer"
        >
          <span>Start Typing</span>
          <ArrowRight className="size-4" />
        </button>

        <button
          type="button"
          onClick={handleScrollToWorkflow}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-tile border border-panel-edge bg-panel/70 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted hover:text-foreground hover:bg-panel transition-colors cursor-pointer"
        >
          <span>How It Works</span>
          <ChevronDown className="size-3.5" />
        </button>
      </div>

      {/* Trust & Instant-Start Attributes */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs font-mono text-muted/80">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5 text-amber/90" />
          No account needed to start
        </span>
        <span className="opacity-30">·</span>
        <span>Zero Keystroke Latency</span>
        <span className="opacity-30">·</span>
        <span>Instant AI Coach</span>
      </div>

      {/* How It Works - Lightweight 6-Step Loop */}
      <div id="how-it-works" className="mt-12 w-full pt-8 border-t border-panel-edge/60 scroll-mt-8">
        <div className="text-center mb-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber">
            The Continuous Improvement Loop
          </span>
          <h2 className="font-mono text-sm font-bold uppercase text-foreground/90 mt-1">
            From Keystroke Hesitation to Muscle Memory Mastery
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-left">
          {[
            { step: '01', title: 'Pick Mode', desc: '15s, 30s, 60s timer or word count' },
            { step: '02', title: 'Type Test', desc: 'Tactile split-flap flip feedback' },
            { step: '03', title: 'Get Analytics', desc: 'WPM, raw speed, & consistency' },
            { step: '04', title: 'AI Coaching', desc: 'LLM diagnosis of error patterns' },
            { step: '05', title: 'Adaptive Drill', desc: 'Targeted practice on problem keys' },
            { step: '06', title: 'Track Gains', desc: '7-test rolling trends & records' },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-panel-edge/70 bg-panel/40 p-3 hover:border-amber/40 transition-colors"
            >
              <span className="font-mono text-[10px] font-bold text-amber">{item.step}</span>
              <h3 className="font-mono text-xs font-bold text-foreground mt-0.5">{item.title}</h3>
              <p className="font-sans text-[11px] text-muted leading-tight mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
