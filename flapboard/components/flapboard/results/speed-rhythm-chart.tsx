'use client'

import React from 'react'
import type { RhythmAnalytics } from '@/lib/analytics/types'
import { Activity, Clock, Zap } from 'lucide-react'

export function SpeedRhythmChart({ rhythm }: { rhythm: RhythmAnalytics }) {
  const { wpmSamples, rawWpmSamples, peakWpm, lowWpm, consistencyPercentage, averageInterKeystrokeMs } =
    rhythm

  const samples = wpmSamples.length >= 2 ? wpmSamples : [wpmSamples[0] || 0, wpmSamples[0] || 0]
  const rawSamples =
    rawWpmSamples.length >= 2 ? rawWpmSamples : [rawWpmSamples[0] || samples[0], rawWpmSamples[0] || samples[0]]

  const w = 100
  const h = 34
  const pad = 2

  const allValues = [...samples, ...rawSamples]
  const max = Math.max(...allValues, 10)
  const min = Math.min(...allValues, 0)
  const range = max - min || 1
  const stepX = (w - pad * 2) / Math.max(1, samples.length - 1)

  const pointsNet = samples.map((v, i) => {
    const x = pad + i * stepX
    const y = pad + (1 - (v - min) / range) * (h - pad * 2)
    return [x, y] as const
  })

  const pointsRaw = rawSamples.map((v, i) => {
    const x = pad + i * stepX
    const y = pad + (1 - (v - min) / range) * (h - pad * 2)
    return [x, y] as const
  })

  const lineNet = pointsNet.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const lineRaw = pointsRaw.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const areaNet = `${pad},${h - pad} ${lineNet} ${(w - pad).toFixed(1)},${h - pad}`

  const [lastNetX, lastNetY] = pointsNet[pointsNet.length - 1]

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-panel-edge/70 bg-panel/50 p-4 sm:p-5">
      {/* Header & Rhythm Metrics */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-panel-edge/50 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-amber" />
          <span className="font-bold uppercase tracking-wider text-foreground">
            Speed & Rhythm Timeline
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-tile border border-panel-edge bg-tile px-2.5 py-1 text-[11px] text-muted">
            <Zap className="size-3 text-amber" />
            <span>Peak {peakWpm} WPM</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-tile border border-panel-edge bg-tile px-2.5 py-1 text-[11px] text-muted">
            <Clock className="size-3 text-blue-400" />
            <span>~{averageInterKeystrokeMs}ms / key</span>
          </div>
        </div>
      </div>

      {/* SVG Progression Chart */}
      <div className="relative py-2">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="h-28 w-full"
          role="img"
          aria-label={`Typing speed timeline from ${samples[0]} to ${samples[samples.length - 1]} WPM. Peak speed reached ${peakWpm} WPM.`}
        >
          {/* Subtle grid lines */}
          <line
            x1={pad}
            y1={pad}
            x2={w - pad}
            y2={pad}
            stroke="currentColor"
            className="text-panel-edge/60"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <line
            x1={pad}
            y1={h / 2}
            x2={w - pad}
            y2={h / 2}
            stroke="currentColor"
            className="text-panel-edge/40"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <line
            x1={pad}
            y1={h - pad}
            x2={w - pad}
            y2={h - pad}
            stroke="currentColor"
            className="text-panel-edge/60"
            strokeWidth="0.5"
          />

          {/* Net WPM Area Fill */}
          <polygon points={areaNet} className="fill-amber/10" />

          {/* Raw WPM Line */}
          <polyline
            points={lineRaw}
            fill="none"
            className="stroke-muted/40"
            strokeWidth={1.2}
            strokeDasharray="2 1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Net WPM Line */}
          <polyline
            points={lineNet}
            fill="none"
            className="stroke-amber"
            strokeWidth={1.8}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Final Net WPM Point */}
          <circle cx={lastNetX} cy={lastNetY} r={2} className="fill-amber shadow-sm" />
        </svg>

        {/* Chart Legend */}
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted uppercase tracking-wider">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-2 rounded-full bg-amber" />
              Net WPM
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-2 bg-muted/60" />
              Raw WPM
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span>Low {lowWpm} WPM</span>
            <span>·</span>
            <span className="text-amber font-semibold">{consistencyPercentage}% Consistency</span>
          </div>
        </div>
      </div>
    </div>
  )
}
