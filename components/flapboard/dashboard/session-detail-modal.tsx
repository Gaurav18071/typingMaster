'use client'

import React from 'react'
import type { TypingSessionDto } from '@/lib/api/types'
import { X, Clock, Zap, Crosshair, Sparkles, Delete, Check, AlertCircle } from 'lucide-react'

interface SessionDetailModalProps {
  session: TypingSessionDto | null
  isOpen: boolean
  onClose: () => void
}

export function SessionDetailModal({ session, isOpen, onClose }: SessionDetailModalProps) {
  if (!isOpen || !session) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg rounded-2xl border border-amber-500/30 bg-[#121316] p-6 shadow-2xl z-10 text-neutral-100">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              // Session Detail Breakdown
            </div>
            <h3 className="mt-1 font-mono text-lg font-bold">
              Run #{session.id} · {session.mode}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Primary Metrics Grid */}
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
            <div className="font-mono text-[10px] uppercase text-amber-400">Speed</div>
            <div className="mt-1 font-mono text-2xl font-black text-amber-400">{session.wpm}</div>
            <div className="font-mono text-[10px] text-neutral-400">WPM ({session.rawWpm} raw)</div>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
            <div className="font-mono text-[10px] uppercase text-emerald-400">Accuracy</div>
            <div className="mt-1 font-mono text-2xl font-black text-emerald-400">{session.accuracy}%</div>
            <div className="font-mono text-[10px] text-neutral-400">Precision</div>
          </div>
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3">
            <div className="font-mono text-[10px] uppercase text-cyan-400">Velocity</div>
            <div className="mt-1 font-mono text-2xl font-black text-cyan-400">{session.cpm}</div>
            <div className="font-mono text-[10px] text-neutral-400">Chars / Min</div>
          </div>
        </div>

        {/* Keystroke & Error Anatomy */}
        <div className="mt-5 rounded-xl border border-white/5 bg-neutral-900/60 p-4">
          <div className="font-mono text-xs font-semibold text-neutral-300 border-b border-white/5 pb-2 mb-3">
            Keystroke & Error Breakdown
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-xs font-mono">
            <div className="flex justify-between text-neutral-400">
              <span>Total Characters:</span>
              <span className="text-neutral-200 font-bold">{session.totalCharacters}</span>
            </div>
            <div className="flex justify-between text-neutral-400 pl-4">
              <span>Correct Chars:</span>
              <span className="text-emerald-400 font-bold">{session.correctCharacters}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Incorrect Chars:</span>
              <span className="text-rose-400 font-bold">{session.incorrectCharacters}</span>
            </div>
            <div className="flex justify-between text-neutral-400 pl-4">
              <span>Backspaces:</span>
              <span className="text-purple-400 font-bold">{session.backspaceCount}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Corrected Errors:</span>
              <span className="text-amber-400 font-bold">{session.correctedErrors}</span>
            </div>
            <div className="flex justify-between text-neutral-400 pl-4">
              <span>Uncorrected Errors:</span>
              <span className="text-rose-400 font-bold">{session.uncorrectedErrors}</span>
            </div>
          </div>
        </div>

        {/* Metadata Footer */}
        <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-neutral-400 border-t border-white/5 pt-3">
          <div>Duration: {session.durationSeconds}s</div>
          <div>{new Date(session.completedAt).toLocaleString()}</div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-neutral-800 px-4 py-2 font-mono text-xs font-semibold text-neutral-200 hover:bg-neutral-700 transition"
          >
            Close Detail
          </button>
        </div>
      </div>
    </div>
  )
}
