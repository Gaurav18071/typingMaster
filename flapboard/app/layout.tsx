import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import { AuthProvider } from '@/hooks/use-auth'
import { LoginModal } from '@/components/flapboard/auth/login-modal'
import { RegisterModal } from '@/components/flapboard/auth/register-modal'
import { UserProfileModal } from '@/components/flapboard/auth/user-profile-modal'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
  display: 'swap',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ui',
  weight: ['400', '500', '600'],
  display: 'swap',
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://flapboard.dev'),
  title: 'Flapboard — AI-Powered Mechanical Typing Platform & Performance Intelligence',
  description:
    'Experience tactile split-flap departure-board typing with zero-latency keystroke analytics, 100% deterministic adaptive drills, and an LLM-powered AI coach that targets your actual weaknesses.',
  keywords: [
    'typing test',
    'typing speed test',
    'wpm test',
    'split-flap display',
    'adaptive typing',
    'ai typing coach',
    'keystroke analytics',
    'mechanical typing',
  ],
  authors: [{ name: 'Gaurav Mishra' }],
  creator: 'Flapboard Team',
  openGraph: {
    title: 'Flapboard — Split-Flap Typing Engine & Performance Intelligence',
    description:
      'Train muscle memory on an authentic split-flap departure board interface with deterministic weakness tracking and personalized AI coaching.',
    url: 'https://flapboard.dev',
    siteName: 'Flapboard',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flapboard — Intelligent Split-Flap Typing Experience',
    description:
      'Zero-latency keystroke analytics, deterministic adaptive practice, and AI coaching on an animated split-flap display.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: '#1C1E22',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetBrainsMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-amber/30 selection:text-amber-100" suppressHydrationWarning>
        <AuthProvider>
          {children}
          <LoginModal />
          <RegisterModal />
          <UserProfileModal />
        </AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
