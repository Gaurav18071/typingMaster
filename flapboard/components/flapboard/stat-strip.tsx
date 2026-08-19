'use client'

import React from 'react'
import type { Stats } from '@/hooks/use-typing-engine'
import { cn } from '@/lib/utils'

type StatStripProps = {
  stats: Stats
  timeLeft: number | null
  wordsTarget: number | null
  wordsTyped: number
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const Stat = React.memo(function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1 min-w-[4.5rem]">
      <span
        key={value}
        className={cn(
          'inline-block font-mono text-2xl font-bold tabular-nums text-amber sm:text-3xl',
          'stat-pulse',
        )}
      >
        {value}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</span>
    </div>
  )
})

export function StatStrip({ stats, timeLeft, wordsTarget, wordsTyped }: StatStripProps) {
  const timeDisplay = timeLeft !== null ? formatTime(timeLeft) : `${wordsTyped}/${wordsTarget}`

  return (
    <div className="flex items-center justify-center gap-8 sm:gap-14 select-none">
      <Stat
        label={timeLeft !== null ? 'Time' : 'Words'}
        value={timeDisplay}
      />
      <div className="h-9 w-px bg-panel-edge" aria-hidden="true" />
      <Stat label="WPM" value={`${stats.wpm}`} />
      <div className="h-9 w-px bg-panel-edge" aria-hidden="true" />
      <Stat label="Accuracy" value={`${stats.accuracy}%`} />
    </div>
  )
}
