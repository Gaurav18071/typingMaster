'use client'

import { useEffect, useRef, useState } from 'react'
import type { CharStatus } from '@/hooks/use-typing-engine'
import { cn } from '@/lib/utils'

type FlapTileProps = {
  char: string
  status: CharStatus
  index: number
}

// A single split-flap tile. It re-runs the flip animation whenever the
// resolved character (what the user actually typed) changes.
export function FlapTile({ char, status, index }: FlapTileProps) {
  const display = char === ' ' ? '\u00A0' : char
  const [flip, setFlip] = useState(false)
  const prev = useRef<string>('')

  // key that changes when the tile's visible content meaningfully changes
  const visualKey = `${status}:${display}`

  useEffect(() => {
    if (prev.current && prev.current !== visualKey) {
      setFlip(true)
      const t = setTimeout(() => setFlip(false), 140)
      return () => clearTimeout(t)
    }
    prev.current = visualKey
  }, [visualKey])

  const isActive = status === 'active'

  return (
    <span
      className={cn(
        'flap-enter relative inline-flex h-[2.35em] min-w-[1.15ch] items-center justify-center rounded-tile border font-mono text-[1em] leading-none',
        'border-tile-edge bg-tile transition-colors duration-75',
        flip && 'flap-flip',
        status === 'correct' && 'text-amber',
        status === 'incorrect' && 'bg-error/12 text-error',
        status === 'pending' && 'text-muted/45',
        isActive && 'text-muted',
      )}
      style={{ animationDelay: prev.current ? '0ms' : `${Math.min(index * 12, 360)}ms` }}
      data-active={isActive || undefined}
      aria-hidden="true"
    >
      {/* center hinge line, the split-flap signature */}
      <span className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-panel-edge/70" />
      <span className="relative z-0">{display}</span>
      {isActive && (
        <span className="caret-blink absolute bottom-[0.35em] left-1/2 z-20 h-[2px] w-[0.7ch] -translate-x-1/2 rounded-full bg-amber" />
      )}
    </span>
  )
}
