import { ThemeToggle } from './theme-toggle'
import { SoundToggle } from './sound-toggle'

export function Header() {
  return (
    <header className="flex w-full items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 items-center justify-center rounded-tile border border-tile-edge bg-tile font-mono text-sm font-bold text-amber"
        >
          F
        </span>
        <h1 className="font-display text-lg font-bold tracking-tight">
          Flap<span className="text-amber">board</span>
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}
