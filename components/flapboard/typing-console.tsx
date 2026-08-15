'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useTypingEngine } from '@/hooks/use-typing-engine'
import { FlapTile } from './flap-tile'
import { StatStrip } from './stat-strip'
import { ModeControls } from './mode-controls'
import { ResultsPanel } from './results-panel'
import { cn } from '@/lib/utils'

export function TypingConsole() {
  const { mode, setMode, prompt, typed, phase, chars, stats, samples, timeLeft, handleKey, reset } =
    useTypingEngine()
  const surfaceRef = useRef<HTMLDivElement>(null)
  const tilesRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  const [scroll, setScroll] = useState({ offset: 0, rowHeight: 0 })

  const focusSurface = useCallback(() => {
    surfaceRef.current?.focus()
  }, [])

  useEffect(() => {
    focusSurface()
  }, [focusSurface, prompt])

  // keep the active tile on the second visible line (window of 3 lines)
  useEffect(() => {
    const container = tilesRef.current
    if (!container) return
    const active = container.querySelector('[data-active="true"]') as HTMLElement | null
    const anyTile = (active ?? container.firstElementChild) as HTMLElement | null
    if (!anyTile) return
    const rowHeight = anyTile.offsetHeight + 8 // gap-y-2 = 0.5rem ≈ 8px
    const top = active ? active.offsetTop : 0
    const offset = Math.max(0, top - rowHeight)
    setScroll({ offset, rowHeight })
  }, [typed, prompt, phase])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.nativeEvent.isComposing || e.keyCode === 229) return

      if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault()
        reset()
        return
      }

      if (e.key === 'Backspace' || e.key.length === 1) {
        e.preventDefault()
        handleKey(e.key)
      }
    },
    [handleKey, reset],
  )

  const wordsTyped = phase === 'idle' ? 0 : typed.split(' ').filter(Boolean).length
  const wordsTarget = mode.kind === 'words' ? mode.value : null

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <StatStrip
        stats={stats}
        timeLeft={timeLeft}
        wordsTarget={wordsTarget}
        wordsTyped={wordsTyped}
      />

      {phase === 'finished' ? (
        <ResultsPanel
          stats={stats}
          samples={samples}
          onRestart={() => reset()}
          onChangeTest={() => {
            reset()
            surfaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }}
        />
      ) : (
        <div
          ref={surfaceRef}
          tabIndex={0}
          role="textbox"
          aria-label="Typing area. Start typing to begin the test."
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onClick={focusSurface}
          className={cn(
            'relative w-full rounded-lg border border-panel-edge bg-panel p-6 shadow-2xl shadow-black/20 outline-none sm:p-9',
            'transition-shadow',
            focused && 'ring-1 ring-amber/40',
          )}
          style={{ perspective: '600px' }}
        >
          <div
            className="overflow-hidden"
            style={{
              height: scroll.rowHeight ? scroll.rowHeight * 3 - 8 : '15rem',
            }}
          >
            <div
              ref={tilesRef}
              className={cn(
                'flex flex-wrap gap-x-1 gap-y-2 text-2xl transition-transform duration-150 ease-out sm:text-3xl',
                !focused && 'blur-[2px] transition-[filter]',
              )}
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateY(-${scroll.offset}px)`,
              }}
            >
              {chars.map((c) => (
                <FlapTile key={c.index} char={c.char} status={c.status} index={c.index} promptId={prompt} />
              ))}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {`${stats.correct} correct, ${stats.incorrect} incorrect`}
          </p>

          {!focused && (
            <button
              type="button"
              onClick={focusSurface}
              className="absolute inset-0 flex items-center justify-center rounded-lg bg-panel/40 backdrop-blur-[1px]"
            >
              <span className="rounded-tile border border-panel-edge bg-panel px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted">
                Click or press any key to focus
              </span>
            </button>
          )}
        </div>
      )}

      <ModeControls mode={mode} onModeChange={setMode} onRestart={() => reset()} />

      <p className="font-mono text-[11px] tracking-wide text-muted">
        <kbd className="rounded border border-panel-edge px-1.5 py-0.5">tab</kbd> / <kbd className="rounded border border-panel-edge px-1.5 py-0.5">esc</kbd> restart
        <span className="mx-2 opacity-40">·</span>
        just start typing to begin
      </p>
    </div>
  )
}
