'use client'

import { Volume2, VolumeX } from 'lucide-react'
import { useMute } from '@/hooks/use-mute'
import { cn } from '@/lib/utils'

export function SoundToggle() {
  const { muted, toggle } = useMute()

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-tile border border-panel-edge bg-panel',
        'text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
        !muted && 'text-amber',
      )}
      aria-pressed={!muted}
      aria-label={muted ? 'Unmute keystroke sound' : 'Mute keystroke sound'}
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
    </button>
  )
}
