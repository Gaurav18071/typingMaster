'use client'

import React, { useState } from 'react'
import type { TypingSessionDto } from '@/lib/api/types'
import { History, ChevronRight, Eye, ChevronLeft } from 'lucide-react'

interface RecentSessionsListProps {
  sessions: TypingSessionDto[]
  onSelectSession: (session: TypingSessionDto) => void
}

export function RecentSessionsList({ sessions, onSelectSession }: RecentSessionsListProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 5
  const totalPages = Math.ceil(sessions.length / pageSize) || 1

  const paginatedSessions = sessions.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  if (sessions.length === 0) {
    return null
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-amber-400" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
            Recent Typing Sessions & Log
          </h3>
        </div>
        <span className="font-mono text-xs text-neutral-400">
          Showing {paginatedSessions.length} of {sessions.length} runs
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-white/5 text-neutral-400">
              <th className="pb-2 pl-2">Session</th>
              <th className="pb-2">Speed</th>
              <th className="pb-2">Accuracy</th>
              <th className="pb-2">Mode</th>
              <th className="pb-2">Date</th>
              <th className="pb-2 pr-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginatedSessions.map((session) => (
              <tr
                key={session.id}
                onClick={() => onSelectSession(session)}
                className="group cursor-pointer transition hover:bg-neutral-800/50"
              >
                <td className="py-3 pl-2 font-bold text-neutral-300">
                  #{session.id}
                </td>
                <td className="py-3">
                  <span className="font-extrabold text-amber-400">{session.wpm}</span>
                  <span className="ml-1 text-[10px] text-neutral-400">WPM</span>
                </td>
                <td className="py-3 font-semibold text-emerald-400">
                  {session.accuracy}%
                </td>
                <td className="py-3 text-neutral-300">
                  <span className="rounded bg-neutral-800 px-2 py-0.5 text-[11px] text-neutral-300 border border-white/5">
                    {session.mode}
                  </span>
                </td>
                <td className="py-3 text-[11px] text-neutral-400">
                  {new Date(session.completedAt).toLocaleDateString()}
                </td>
                <td className="py-3 pr-2 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectSession(session)
                    }}
                    className="inline-flex items-center gap-1 rounded bg-neutral-800 px-2.5 py-1 text-[11px] text-neutral-300 transition group-hover:bg-amber-500/20 group-hover:text-amber-300"
                  >
                    <Eye className="h-3 w-3" />
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center gap-1 rounded bg-neutral-800 px-3 py-1 font-mono text-xs text-neutral-300 disabled:opacity-30 hover:bg-neutral-700 transition"
          >
            <ChevronLeft className="h-3 w-3" /> Previous
          </button>
          <span className="font-mono text-xs text-neutral-400">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center gap-1 rounded bg-neutral-800 px-3 py-1 font-mono text-xs text-neutral-300 disabled:opacity-30 hover:bg-neutral-700 transition"
          >
            Next <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  )
}
