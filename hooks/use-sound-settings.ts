'use client'

import { useSyncExternalStore } from 'react'
import {
  getSoundSettings,
  setSoundSettings,
  subscribeSound,
  type SoundSettings,
} from '@/lib/sound'

const SERVER_SNAPSHOT: SoundSettings = { typing: true, errors: true }

export function useSoundSettings() {
  const settings = useSyncExternalStore(
    subscribeSound,
    getSoundSettings,
    () => SERVER_SNAPSHOT,
  )
  return { settings, save: setSoundSettings }
}
