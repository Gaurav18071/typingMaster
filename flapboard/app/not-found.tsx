import React from 'react'
import Link from 'next/link'
import { RotateCcw, Home, Terminal } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1c1e22] text-[#edeff2] flex flex-col items-center justify-center p-6 text-center select-none font-mono">
      {/* Split-Flap Departure Tile 404 Display */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-20 w-16 items-center justify-center rounded border border-[#14161a] bg-[#212429] text-4xl font-black text-[#f2a93b] shadow-2xl">
          4
        </div>
        <div className="flex h-20 w-16 items-center justify-center rounded border border-[#14161a] bg-[#212429] text-4xl font-black text-[#f2a93b] shadow-2xl">
          0
        </div>
        <div className="flex h-20 w-16 items-center justify-center rounded border border-[#14161a] bg-[#212429] text-4xl font-black text-[#f2a93b] shadow-2xl">
          4
        </div>
      </div>

      <div className="inline-flex items-center gap-2 rounded-full border border-[#f2a93b]/30 bg-[#f2a93b]/10 px-3.5 py-1 text-xs text-[#f2a93b] mb-4">
        <Terminal className="size-3.5" />
        <span>TRACK NOT FOUND · SPLIT-FLAP ERROR</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
        DESTINATION MISSED
      </h1>
      <p className="max-w-md text-sm text-[#7b818c] font-sans mb-8">
        The requested track or page does not exist on this terminal. Return to the main console to resume your typing test or check your progress.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded bg-[#f2a93b] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#1c1e22] shadow-lg shadow-[#f2a93b]/20 hover:bg-[#f2a93b]/90 transition"
        >
          <Home className="size-4" />
          <span>Return to Test Console</span>
        </Link>
        <Link
          href="/progress"
          className="inline-flex items-center gap-2 rounded border border-white/10 bg-[#2a2d33] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#edeff2] hover:bg-[#3b3f47] transition"
        >
          <RotateCcw className="size-4" />
          <span>View Progress</span>
        </Link>
      </div>
    </div>
  )
}
