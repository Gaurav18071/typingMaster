'use client'

import { useSyncExternalStore } from 'react'
import { isMuted, setMuted, subscribeMuted } from '@/lib/sound'

export function useMute() {
  const muted = useSyncExternalStore(
    subscribeMuted,
    isMuted,
    () => false, // server snapshot: assume sound on
  )
  return { muted, toggle: () => setMuted(!isMuted()) }
}
