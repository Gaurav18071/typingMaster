'use client'

import { RotateCcw } from 'lucide-react'
import type { Mode } from '@/hooks/use-typing-engine'
import { cn } from '@/lib/utils'

type ModeControlsProps = {
  mode: Mode
  onModeChange: (mode: Mode) => void
  onRestart: () => void
}

const TIME_OPTIONS = [15, 30, 60]
const WORD_OPTIONS = [10, 25, 50]

function Segment({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-tile px-3 py-1.5 font-mono text-xs tabular-nums transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
        active ? 'bg-amber text-background' : 'text-muted hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function ModeControls({ mode, onModeChange, onRestart }: ModeControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div className="flex items-center gap-1 rounded-tile border border-panel-edge bg-panel p-1">
        <span className="px-2 font-mono text-[10px] uppercase tracking-widest text-muted">
          Time
        </span>
        {TIME_OPTIONS.map((v) => (
          <Segment
            key={`t-${v}`}
            active={mode.kind === 'time' && mode.value === v}
            onClick={() => onModeChange({ kind: 'time', value: v })}
          >
            {v}
          </Segment>
        ))}
      </div>

      <div className="flex items-center gap-1 rounded-tile border border-panel-edge bg-panel p-1">
        <span className="px-2 font-mono text-[10px] uppercase tracking-widest text-muted">
          Words
        </span>
        {WORD_OPTIONS.map((v) => (
          <Segment
            key={`w-${v}`}
            active={mode.kind === 'words' && mode.value === v}
            onClick={() => onModeChange({ kind: 'words', value: v })}
          >
            {v}
          </Segment>
        ))}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className={cn(
          'inline-flex h-9 items-center gap-2 rounded-tile border border-panel-edge bg-panel px-3',
          'text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
        )}
        aria-label="Restart test (Tab + Enter, or Esc)"
      >
        <RotateCcw className="size-4" />
        <span className="font-mono text-xs uppercase tracking-wider">Restart</span>
      </button>
    </div>
  )
}
