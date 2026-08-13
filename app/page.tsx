import { Header } from '@/components/flapboard/header'
import { TypingConsole } from '@/components/flapboard/typing-console'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 py-6 sm:px-6 sm:py-8">
      <Header />
      <div className="flex flex-1 flex-col items-center justify-center py-10">
        <TypingConsole />
      </div>
      <footer className="flex items-center justify-center pb-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          Flapboard · split-flap typing test
        </p>
      </footer>
    </main>
  )
}
