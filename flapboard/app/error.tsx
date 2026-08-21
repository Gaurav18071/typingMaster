'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Flapboard Application Error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-[#1c1e22] text-[#edeff2] flex flex-col items-center justify-center p-6 text-center select-none font-mono">
      <div className="flex size-16 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400 mb-6 shadow-xl">
        <AlertTriangle className="size-8" />
      </div>

      <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs text-rose-400 mb-4">
        <span>SESSION RECOVERY</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
        TEMPORARY DISPLAY GLITCH
      </h1>
      <p className="max-w-md text-sm text-[#7b818c] font-sans mb-8">
        We encountered an unexpected issue while rendering this view. Your saved typing data and account status remain intact.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded bg-[#f2a93b] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#1c1e22] shadow-lg shadow-[#f2a93b]/20 hover:bg-[#f2a93b]/90 transition cursor-pointer"
        >
          <RefreshCw className="size-4" />
          <span>Retry Operation</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded border border-white/10 bg-[#2a2d33] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#edeff2] hover:bg-[#3b3f47] transition"
        >
          <Home className="size-4" />
          <span>Home Console</span>
        </Link>
      </div>
    </div>
  )
}
