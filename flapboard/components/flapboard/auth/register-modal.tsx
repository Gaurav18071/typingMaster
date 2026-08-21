'use client'

import React, { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { ApiError } from '@/lib/api/client'
import { X, UserPlus, AlertCircle, Loader2 } from 'lucide-react'

export function RegisterModal() {
  const { activeModal, closeModals, openLoginModal, register } = useAuth()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal === 'register') {
        closeModals()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeModal, closeModals])

  if (activeModal !== 'register') return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      await register({ displayName, email, password })
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.fieldErrors && err.fieldErrors.length > 0) {
          setError(err.fieldErrors.join(', '))
        } else {
          setError(err.message || 'Registration failed. Please try again.')
        }
      } else {
        setError('An unexpected error occurred. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="modal-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={closeModals}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-pop steel-frame relative w-full max-w-md p-7 sm:p-8 text-left border border-panel-edge bg-panel rounded-lg shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeModals}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-panel-edge bg-tile/50 text-muted hover:text-foreground hover:bg-tile transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Badge & Title */}
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-[10px] text-amber">
          <span>Flapboard · Persistent Journey</span>
        </div>

        <h3 id="register-title" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          CREATE ACCOUNT
        </h3>
        <p className="font-sans text-sm text-muted mt-1">
          Save your typing performance and unlock long-term analytics.
        </p>

        {/* Error Alert */}
        {error && (
          <div className="mt-4 flex items-start gap-2.5 rounded border border-error/40 bg-error/10 p-3 text-xs text-error">
            <AlertCircle className="size-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 font-mono">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-muted mb-1" htmlFor="reg-name">
              Display Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              autoFocus
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. SpeedDemon"
              className="w-full rounded-tile border border-panel-edge bg-tile px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:border-amber focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-muted mb-1" htmlFor="reg-email">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-tile border border-panel-edge bg-tile px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:border-amber focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-muted mb-1" htmlFor="reg-pass">
                Password
              </label>
              <input
                id="reg-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-tile border border-panel-edge bg-tile px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:border-amber focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-muted mb-1" htmlFor="reg-confirm">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-tile border border-panel-edge bg-tile px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/40 focus:border-amber focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-tile bg-amber px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <UserPlus className="size-4" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer switch to Login */}
        <div className="mt-5 text-center font-sans text-xs text-muted">
          Already have an account?{' '}
          <button
            type="button"
            onClick={openLoginModal}
            className="font-mono text-amber font-semibold hover:underline"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  )
}
