'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { adaptiveApi, PracticePlanDto, PracticeEvaluationDto } from '@/lib/api/adaptive'
import { PrePracticeBrief } from './pre-practice-brief'
import { PracticeEvaluationCard } from './practice-evaluation-card'
import { Loader2, AlertCircle } from 'lucide-react'

interface AdaptiveTrainerModalProps {
  isOpen: boolean
  onClose: () => void
  onLaunchDrillInEngine: (prompt: string, title: string, focus: string, target: string, level: number) => void
}

export function AdaptiveTrainerModal({
  isOpen,
  onClose,
  onLaunchDrillInEngine,
}: AdaptiveTrainerModalProps) {
  const { isAuthenticated, openLoginModal } = useAuth()
  const router = useRouter()

  const [plan, setPlan] = useState<PracticePlanDto | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      setLoading(true)
      setError(null)
      adaptiveApi
        .getNextPlan()
        .then((p) => {
          setPlan(p)
        })
        .catch((err: any) => {
          console.error('Failed to fetch adaptive plan:', err)
          setError(err?.message || 'Could not generate adaptive practice plan')
        })
        .finally(() => {
          setLoading(false)
        })
    }
  }, [isOpen, isAuthenticated])

  if (!isOpen) return null

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full max-w-md rounded-2xl border border-amber-500/30 bg-[#121316] p-6 text-center shadow-2xl z-10">
          <h3 className="font-mono text-lg font-bold text-neutral-100">Authentication Required</h3>
          <p className="mt-2 text-xs text-neutral-400">
            Sign in to access personalized adaptive practice and track skill mastery.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={onClose}
              className="rounded-lg bg-neutral-800 px-4 py-2 font-mono text-xs text-neutral-300"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onClose()
                openLoginModal()
              }}
              className="rounded-lg bg-amber-500 px-4 py-2 font-mono text-xs font-bold text-neutral-950"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleStartDrill = () => {
    if (!plan) return
    onLaunchDrillInEngine(
      plan.promptText,
      `Adaptive Drill: ${plan.primaryTarget.toUpperCase()}`,
      plan.levelName,
      plan.primaryTarget,
      plan.difficultyLevel
    )
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="z-10 w-full max-w-lg flex justify-center">
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-[#121316] p-10 text-center shadow-2xl">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-amber-400" />
            <div className="mt-4 font-mono text-xs text-neutral-400">Analyzing keystroke profile & selecting difficulty...</div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-500/30 bg-[#121316] p-6 text-center shadow-2xl">
            <AlertCircle className="mx-auto h-8 w-8 text-rose-400" />
            <h4 className="mt-2 font-mono text-sm font-bold text-neutral-200">{error}</h4>
            <button
              onClick={onClose}
              className="mt-4 rounded-lg bg-neutral-800 px-4 py-2 font-mono text-xs text-neutral-300"
            >
              Close
            </button>
          </div>
        ) : plan ? (
          <PrePracticeBrief
            plan={plan}
            onStart={handleStartDrill}
            onClose={onClose}
          />
        ) : null}
      </div>
    </div>
  )
}
