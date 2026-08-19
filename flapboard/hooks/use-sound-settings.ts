'use client'

import { useSyncExternalStore } from 'react'
import {
  getSoundSettings,
  setSoundSettings,
  subscribeSound,
  type SoundSettings,
} from '@/lib/sound'

const SERVER_SNAPSHOT: SoundSettings = { typing: true, errors: true }
const getServerSnapshot = () => SERVER_SNAPSHOT

export function useSoundSettings() {
  const settings = useSyncExternalStore(
    subscribeSound,
    getSoundSettings,
    getServerSnapshot,
  )
  return { settings, save: setSoundSettings }
}
