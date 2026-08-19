'use client'

import React, { useEffect, useState } from 'react'
import { Trophy, Award } from 'lucide-react'

type PersonalBestCardProps = {
  onStartTest: () => void
}

export function PersonalBestCard({ onStartTest }: PersonalBestCardProps) {
  const [personalBest, setPersonalBest] = useState<number | null>(null)

  useEffect(() => {
    const updatePB = () => {
      const stored = localStorage.getItem('flapboard-pb')
      if (stored) {
        setPersonalBest(parseInt(stored, 10))
      }
    }
    updatePB()
    window.addEventListener('storage', updatePB)
    const interval = setInterval(updatePB, 1000)
    return () => {
      window.removeEventListener('storage', updatePB)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="w-full rounded-lg border border-panel-edge bg-panel/70 p-5 shadow-lg backdrop-blur-sm sm:p-6 my-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-tile border border-amber/30 bg-amber/10 text-amber">
            <Trophy className="size-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Session Record
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                {personalBest !== null ? personalBest : '--'}
              </span>
              <span className="font-mono text-xs text-amber font-semibold">WPM</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {personalBest === null ? (
            <p className="font-mono text-xs text-muted text-center sm:text-right max-w-xs">
              Complete your first test to record your personal best.
            </p>
          ) : (
            <div className="flex items-center gap-1.5 font-mono text-xs text-amber bg-amber/10 border border-amber/20 px-3 py-1.5 rounded-tile">
              <Award className="size-4" />
              <span>Record Set</span>
            </div>
          )}

          <button
            type="button"
            onClick={onStartTest}
            className="ml-auto sm:ml-0 rounded-tile border border-panel-edge bg-tile px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-tile-edge transition-colors"
          >
            {personalBest === null ? 'Set Record' : 'Retest'}
          </button>
        </div>
      </div>
    </div>
  )
}
