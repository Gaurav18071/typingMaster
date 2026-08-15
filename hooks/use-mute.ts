'use client'

import { useSyncExternalStore } from 'react'
import { getSoundSettings, setSoundSettings, subscribeSound } from '@/lib/sound'

export function useMute() {
  const settings = useSyncExternalStore(
    subscribeSound,
    getSoundSettings,
    () => ({ typing: true, errors: true }), // server snapshot
  )
  const muted = !settings.typing && !settings.errors

  const toggle = () => {
    const nextState = !muted
    setSoundSettings({ typing: !nextState, errors: !nextState })
  }

  return { muted, toggle }
}
