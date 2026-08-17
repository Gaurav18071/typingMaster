import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTypingEngine } from '@/hooks/use-typing-engine'
import { useAuth } from '@/hooks/use-auth'
import { typingApi } from '@/lib/api/typing'
import { adaptiveApi } from '@/lib/api/adaptive'
import { generateAdaptiveContent } from '@/lib/adaptive/content-generator'
import { FlapTile } from './flap-tile'
import { StatStrip } from './stat-strip'
import { ModeControls } from './mode-controls'
import { ResultsPanel } from './results-panel'
import { cn } from '@/lib/utils'
import { Crosshair, X } from 'lucide-react'

export function TypingConsole() {
  const searchParams = useSearchParams()
  const {
    mode,
    setMode,
    prompt,
    typed,
    phase,
    chars,
    stats,
    samples,
    rawSamples,
    analytics,
    weaknessProfile,
    practiceContext,
    timeLeft,
    handleKey,
    reset,
    startPractice,
    exitPractice,
  } = useTypingEngine()
  const { isAuthenticated, refreshProgress } = useAuth()
  const surfaceRef = useRef<HTMLDivElement>(null)
  const tilesRef = useRef<HTMLDivElement>(null)
  const [focused, setFocused] = useState(false)
  const [scroll, setScroll] = useState({ offset: 0, rowHeight: 0 })
  const savedSessionRef = useRef<boolean>(false)
  const initializedParamRef = useRef<boolean>(false)

  // Handle URL query parameters for directly launching adaptive drills
  useEffect(() => {
    if (initializedParamRef.current) return
    const practiceTarget = searchParams.get('practice')
    if (practiceTarget) {
      initializedParamRef.current = true
      const level = parseInt(searchParams.get('level') || '1', 10)
      const generatedPrompt = generateAdaptiveContent({ target: practiceTarget, level })
      startPractice(generatedPrompt, {
        title: `Adaptive Practice: ${practiceTarget.toUpperCase()}`,
        focus: practiceTarget.toUpperCase(),
        weaknessId: `adaptive_${practiceTarget}`,
      })
    }
  }, [searchParams, startPractice])

  // Reset saved flag when test starts or resets
  useEffect(() => {
    if (phase === 'idle') {
      savedSessionRef.current = false
    }
  }, [phase])

  // Automatically save session to backend when authenticated
  useEffect(() => {
    if (phase === 'finished' && isAuthenticated && !savedSessionRef.current && stats.wpm > 0) {
      savedSessionRef.current = true
      const modeString = mode.kind === 'time' ? `time_${mode.value}` : `words_${mode.value}`
      
      const weaknessesPayload = weaknessProfile?.weaknesses?.map((w) => ({
        target: w.target,
        category: w.category,
        errorRate: w.evidence.errorRate,
        status: 'NEEDS_PRACTICE',
      }))

      // If this was an adaptive drill, also record adaptive evaluation
      if (practiceContext?.active && practiceContext.focus) {
        const targetClean = practiceContext.focus.replace(/[^a-zA-Z]/g, '').toUpperCase()
        const levelParsed = parseInt(searchParams.get('level') || '1', 10)
        adaptiveApi
          .evaluatePractice({
            target: targetClean || 'TH',
            difficultyLevel: levelParsed || 1,
            accuracy: stats.accuracy,
            wpm: stats.wpm,
            durationSeconds: stats.elapsed || 30,
            errors: stats.incorrect,
            backspaceCount: analytics?.summary.backspaceCount || 0,
            promptText: prompt,
          })
          .catch((err) => {
            console.error('Failed to submit adaptive evaluation', err)
          })
      }

      typingApi
        .saveSession({
          mode: modeString,
          durationSeconds: stats.elapsed || (mode.kind === 'time' ? mode.value : 30),
          wpm: stats.wpm,
          rawWpm: stats.rawWpm,
          accuracy: stats.accuracy,
          cpm: stats.cpm,
          totalCharacters: stats.correct + stats.incorrect,
          correctCharacters: stats.correct,
          incorrectCharacters: stats.incorrect,
          correctedErrors: analytics?.summary.correctedErrors || 0,
          uncorrectedErrors: analytics?.summary.uncorrectedErrors || stats.incorrect,
          backspaceCount: analytics?.summary.backspaceCount || 0,
          completedAt: new Date().toISOString(),
          weaknesses: weaknessesPayload,
          isPractice: Boolean(practiceContext?.active),
          practiceTarget: practiceContext?.focus || practiceContext?.title,
        })
        .then(() => {
          refreshProgress()
        })
        .catch((err) => {
          console.error('Failed to automatically persist typing session', err)
        })
    }
  }, [phase, isAuthenticated, stats, mode, analytics, weaknessProfile, practiceContext, searchParams, prompt, refreshProgress])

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
      {/* Practice Mode Active Header Banner */}
      {practiceContext?.active && (
        <div className="flex w-full items-center justify-between gap-3 rounded-lg border border-amber/40 bg-amber/10 px-4 py-2.5 font-mono text-xs text-foreground shadow-sm">
          <div className="flex items-center gap-2">
            <Crosshair className="size-4 text-amber shrink-0 animate-pulse" />
            <div>
              <span className="font-bold text-amber uppercase tracking-wider">
                {practiceContext.title}
              </span>
              <span className="mx-2 text-muted/60">·</span>
              <span className="text-muted text-[11px]">{practiceContext.focus}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={exitPractice}
            className="inline-flex items-center gap-1 rounded border border-amber/30 bg-tile px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted hover:text-foreground hover:bg-tile-edge transition-colors shrink-0"
          >
            <X className="size-3" />
            <span>Exit Practice</span>
          </button>
        </div>
      )}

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
          rawSamples={rawSamples}
          analytics={analytics}
          weaknessProfile={weaknessProfile}
          onRestart={() => reset()}
          onChangeTest={() => {
            reset()
            surfaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }}
          onStartPractice={(rec) => {
            startPractice(rec.drillPrompt, {
              title: rec.title,
              focus: rec.focus,
              weaknessId: rec.id,
            })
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
            practiceContext?.active && 'border-amber/30',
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
