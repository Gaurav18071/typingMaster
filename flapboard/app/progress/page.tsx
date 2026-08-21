import { Metadata } from 'next'
import { Header } from '@/components/flapboard/header'
import { ProgressDashboard } from '@/components/flapboard/dashboard/progress-dashboard'

export const metadata: Metadata = {
  title: 'Performance Intelligence & Progress — Flapboard',
  description: 'Analyze your long-term typing speed, accuracy trajectories, consistency score, 7-session moving averages, and adaptive drill improvements.',
}

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-amber/30">
      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <Header />
      </div>
      <main className="pb-16 pt-2">
        <ProgressDashboard />
      </main>
    </div>
  )
}
