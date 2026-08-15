'use client'

import React, { useState } from 'react'
import { UserPlus, Sparkles, X } from 'lucide-react'

export function SaveProgressSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section className="w-full rounded-lg border border-panel-edge bg-gradient-to-b from-panel to-tile p-6 sm:p-8 shadow-xl my-6 text-center sm:text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="max-w-lg">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-amber mb-2">
            <Sparkles className="size-3.5" />
            <span>Cloud Diagnostics & Analytics</span>
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            DON'T LOSE YOUR PROGRESS
          </h3>
          <p className="font-sans text-sm text-muted mt-2 leading-relaxed">
            Your results become significantly more valuable over time. Track your WPM acceleration curve, store historical error matrices, and unlock personalized practice drills.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-tile bg-amber px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <UserPlus className="size-4" />
            <span>Create Free Account</span>
          </button>
        </div>
      </div>

      {/* Cloud Account Teaser Modal */}
      {modalOpen && (
        <div
          className="modal-fade fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setModalOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="modal-pop steel-frame relative w-full max-w-md p-7 sm:p-8 text-left"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-foreground/30 text-foreground/80 hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-[10px] text-amber">
              <span>Sprint 2 — Cloud Sync</span>
            </div>

            <h4 className="font-display text-2xl font-bold tracking-tight">
              Cloud Profiles Coming Soon
            </h4>
            <p className="font-sans text-sm text-muted mt-3 leading-relaxed">
              We are currently engineering full PostgreSQL persistence, Spring Boot JWT authentication, and historical weakness heatmaps for Sprint 2.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-tile bg-amber px-6 py-2.5 font-mono text-xs font-bold uppercase text-background"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
