'use client'

import React from 'react'
import { Gauge, Target, Activity, Fingerprint } from 'lucide-react'

const PILLARS = [
  {
    icon: Gauge,
    title: 'SPEED',
    subtitle: 'Net & Raw WPM',
    description:
      'Real-time words-per-minute calculated with O(1) running keystroke latency performance.',
  },
  {
    icon: Target,
    title: 'ACCURACY',
    subtitle: 'Split-Flap Feedback',
    description:
      'Physical 3D card flips immediately highlight clean hits (amber) vs mistypes (red).',
  },
  {
    icon: Activity,
    title: 'CONSISTENCY',
    subtitle: 'Sparkline Rhythm',
    description:
      'Keystroke-by-keystroke speed stability tracking across every second of your test.',
  },
  {
    icon: Fingerprint,
    title: 'FINGERPRINT',
    subtitle: 'Weakness Diagnosis',
    description:
      'Per-key latency and hesitation analysis identifying exact finger bottlenecks (Platform Direction).',
  },
]

export function FeaturesOverview() {
  return (
    <section className="w-full py-10 my-4 border-t border-panel-edge">
      <div className="text-center mb-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-amber mb-2">
          Platform Architecture
        </h2>
        <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          YOUR TYPING IS MORE THAN WPM
        </h3>
        <p className="font-sans text-sm text-muted max-w-md mx-auto mt-2">
          Flapboard isolates the physical mechanics behind speed, accuracy, and hesitation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon
          return (
            <div
              key={pillar.title}
              className="flex flex-col gap-3 rounded-lg border border-panel-edge bg-panel/50 p-5 transition-colors hover:border-amber/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-tile border border-panel-edge bg-tile text-amber">
                  <Icon className="size-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                    {pillar.title}
                  </h4>
                  <span className="font-mono text-[10px] text-muted">{pillar.subtitle}</span>
                </div>
              </div>
              <p className="font-sans text-xs leading-relaxed text-muted">{pillar.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
