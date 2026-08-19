'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { CharStatus } from '@/hooks/use-typing-engine'
import { cn } from '@/lib/utils'

type FlapTileProps = {
  char: string
  status: CharStatus
  index: number
  promptId?: string
}

function FlapTileComponent({ char, status, index, promptId }: FlapTileProps) {
  const displayChar = char === ' ' ? '\u00A0' : char

  // Maintain internal visual state for the midpoint swap
  const [visualStatus, setVisualStatus] = useState<CharStatus>(status)
  const [flipClass, setFlipClass] = useState<'none' | 'flap-flip' | 'flap-flip-back'>('none')

  const prevStatusRef = useRef<CharStatus>(status)
  const isFirstRender = useRef(true)

  useEffect(() => {
    // On prompt change / reset, synchronize instantly
    if (isFirstRender.current) {
      isFirstRender.current = false
      setVisualStatus(status)
      prevStatusRef.current = status
      return
    }

    const prevStatus = prevStatusRef.current
    if (prevStatus === status) return

    // Determine direction: backspace (returning to active/pending) vs forward typing
    const isBackspace =
      (status === 'pending' || status === 'active') &&
      (prevStatus === 'correct' || prevStatus === 'incorrect')

    const animation = isBackspace ? 'flap-flip-back' : 'flap-flip'
    setFlipClass(animation)

    // Midpoint swap at ~60ms when tile is rotated -90deg (edge-on)
    const midTimer = setTimeout(() => {
      setVisualStatus(status)
    }, 60)

    // End of 130ms animation cleanup
    const endTimer = setTimeout(() => {
      setFlipClass('none')
    }, 130)

    prevStatusRef.current = status

    return () => {
      clearTimeout(midTimer)
      clearTimeout(endTimer)
    }
  }, [status, promptId])

  const isActive = visualStatus === 'active' || status === 'active'

  return (
    <span
      className={cn(
        'relative inline-flex h-[2.35em] min-w-[1.15ch] items-center justify-center rounded-tile border font-mono text-[1em] leading-none transition-colors duration-75 select-none',
        'border-tile-edge bg-tile',
        flipClass === 'none' && isFirstRender.current && 'flap-enter',
        flipClass !== 'none' && flipClass,
        visualStatus === 'correct' && 'text-amber border-tile-edge',
        visualStatus === 'incorrect' &&
          'bg-error/15 text-error border-error/35 shadow-sm shadow-error/10',
        visualStatus === 'pending' && 'text-muted/40',
        isActive && 'text-muted tile-active-pulse border-amber/60',
      )}
      style={{
        animationDelay: isFirstRender.current ? `${Math.min(index * 12, 360)}ms` : '0ms',
        transformStyle: 'preserve-3d',
      }}
      data-active={isActive || undefined}
      aria-hidden="true"
    >
      {/* Center hinge line - classic split-flap signature */}
      <span className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-panel-edge/80" />

      {/* Flap content */}
      <span className="relative z-0">{displayChar}</span>

      {/* Active position glowing cursor indicator */}
      {isActive && (
        <span className="caret-blink absolute bottom-[0.3em] left-1/2 z-20 h-[2.5px] w-[0.65ch] -translate-x-1/2 rounded-full bg-amber shadow-[0_0_8px_#f2a93b]" />
      )}
    </span>
  )
}

// Wrap in React.memo so fast typing only re-renders the specific tiles that changed status!
export const FlapTile = React.memo(
  FlapTileComponent,
  (prevProps, nextProps) =>
    prevProps.char === nextProps.char &&
    prevProps.status === nextProps.status &&
    prevProps.index === nextProps.index &&
    prevProps.promptId === nextProps.promptId,
)
