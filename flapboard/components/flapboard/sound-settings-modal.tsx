'use client'

import { useEffect, useId, useState } from 'react'
import { X } from 'lucide-react'
import { useSoundSettings } from '@/hooks/use-sound-settings'
import { playClack, playError, type SoundSettings } from '@/lib/sound'
import { cn } from '@/lib/utils'

function Toggle({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  id: string
}) {
  return (
    <div className="flex items-center justify-between">
      <label htmlFor={id} className="font-sans text-base text-foreground">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-7 w-14 shrink-0 items-center rounded-full transition-colors duration-200',
          checked ? 'bg-accent' : 'bg-tile-edge',
        )}
      >
        <span
          className={cn(
            'absolute left-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow transition-transform duration-200',
            checked ? 'translate-x-7' : 'translate-x-0',
          )}
        />
        <span
          className={cn(
            'pointer-events-none absolute font-mono text-[9px] font-bold uppercase tracking-wide text-white transition-opacity',
            checked ? 'left-2 opacity-100' : 'right-2 opacity-60',
          )}
        >
          {checked ? 'On' : 'Off'}
        </span>
      </button>
    </div>
  )
}

export function SoundSettingsModal({ onClose }: { onClose: () => void }) {
  const { settings, save } = useSoundSettings()
  const [draft, setDraft] = useState<SoundSettings>(settings)
  const typingId = useId()
  const errorsId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSave = () => {
    save(draft)
    onClose()
  }

  return (
    <div
      className="modal-fade fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sound-settings-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-pop steel-frame relative w-full max-w-md p-7 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sound settings"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground/70 text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" strokeWidth={2.5} />
        </button>

        <h2
          id="sound-settings-title"
          className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Sound Settings
        </h2>

        <div className="my-6 h-px w-full bg-foreground/15" />

        <div className="flex flex-col gap-6">
          <Toggle
            id={typingId}
            label="Typing Sounds"
            checked={draft.typing}
            onChange={(v) => {
              setDraft((d) => ({ ...d, typing: v }))
              if (v) playClack()
            }}
          />
          <Toggle
            id={errorsId}
            label="Errors Sounds"
            checked={draft.errors}
            onChange={(v) => {
              setDraft((d) => ({ ...d, errors: v }))
              if (v) playError()
            }}
          />
        </div>

        <div className="my-6 h-px w-full bg-foreground/15" />

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-foreground/30 px-6 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-md bg-amber px-8 py-2 font-sans text-sm font-semibold text-[#1c1e22] shadow transition-transform hover:scale-[1.03]"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
