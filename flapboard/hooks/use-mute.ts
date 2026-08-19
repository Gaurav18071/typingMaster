'use client'

import { useSyncExternalStore } from 'react'
import { getSoundSettings, setSoundSettings, subscribeSound, type SoundSettings } from '@/lib/sound'

const SERVER_SNAPSHOT: SoundSettings = { typing: true, errors: true }
const getServerSnapshot = () => SERVER_SNAPSHOT

export function useMute() {
  const settings = useSyncExternalStore(
    subscribeSound,
    getSoundSettings,
    getServerSnapshot,
  )
  const muted = !settings.typing && !settings.errors

  const toggle = () => {
    const nextState = !muted
    setSoundSettings({ typing: !nextState, errors: !nextState })
  }

  return { muted, toggle }
}
