import type { Stats } from '@/hooks/use-typing-engine'

type StatStripProps = {
  stats: Stats
  timeLeft: number | null
  wordsTarget: number | null
  wordsTyped: number
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-mono text-2xl font-bold tabular-nums text-amber sm:text-3xl">
        {value}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</span>
    </div>
  )
}

export function StatStrip({ stats, timeLeft, wordsTarget, wordsTyped }: StatStripProps) {
  return (
    <div className="flex items-center justify-center gap-8 sm:gap-14">
      <Stat
        label={timeLeft !== null ? 'Time' : 'Words'}
        value={timeLeft !== null ? `${timeLeft}` : `${wordsTyped}/${wordsTarget}`}
      />
      <div className="h-9 w-px bg-panel-edge" aria-hidden="true" />
      <Stat label="WPM" value={`${stats.wpm}`} />
      <div className="h-9 w-px bg-panel-edge" aria-hidden="true" />
      <Stat label="Accuracy" value={`${stats.accuracy}%`} />
    </div>
  )
}
