import { Metadata } from 'next'
import { Header } from '@/components/flapboard/header'
import { ProgressDashboard } from '@/components/flapboard/dashboard/progress-dashboard'

export const metadata: Metadata = {
  title: 'Progress Dashboard — Flapboard Typing Intelligence',
  description: 'Track your long-term typing speed, accuracy trajectories, personal records, and weakness evolution.',
}

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-[#0d0e11] text-neutral-100 selection:bg-amber-500/30">
      <Header />
      <main className="pb-16 pt-4">
        <ProgressDashboard />
      </main>
    </div>
  )
}
