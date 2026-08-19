'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const [daylight, setDaylight] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('flapboard-theme')
    if (stored === 'daylight') {
      setDaylight(true)
      document.documentElement.classList.add('daylight')
    }
  }, [])

  const toggle = () => {
    setDaylight((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('daylight', next)
      localStorage.setItem('flapboard-theme', next ? 'daylight' : 'board')
      return next
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        'inline-flex h-9 items-center gap-2 rounded-tile border border-panel-edge bg-panel px-3',
        'text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
      )}
      aria-label={daylight ? 'Switch to Board (dark) theme' : 'Switch to Daylight (light) theme'}
    >
      {daylight ? <Sun className="size-4" /> : <Moon className="size-4" />}
      <span className="hidden font-mono text-xs uppercase tracking-wider sm:inline">
        {daylight ? 'Daylight' : 'Board'}
      </span>
    </button>
  )
}
