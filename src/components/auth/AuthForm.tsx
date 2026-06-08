'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef, useState } from 'react'
import type { AuthState } from '@/lib/auth/schemas'
import s from './auth.module.css'

type Action = (prev: AuthState, fd: FormData) => Promise<AuthState>

type Props = {
  mode: 'login' | 'signup'
  action: Action
  title: string
  subtitle: string
  brandTag: string
  altHref: string
  altPrompt: string
  altLabel: string
  submitLabel: string
  forgotHref?: string
}

const initialState: AuthState = { ok: false }

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AuthForm({
  mode,
  action,
  title,
  subtitle,
  brandTag,
  altHref,
  altPrompt,
  altLabel,
  submitLabel,
  forgotHref,
}: Props) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(action, initialState)
  // Read ?ref=CODE straight from the URL so we don't pull in useSearchParams
  // (which would force every AuthForm consumer to add a Suspense boundary).
  const [referralCode] = useState(() => {
    if (mode !== 'signup' || typeof window === 'undefined') return ''
    const raw = new URLSearchParams(window.location.search).get('ref') ?? ''
    return raw.trim().toUpperCase().slice(0, 12)
  })
  const [step, setStep] = useState<1 | 2>(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [stepError, setStepError] = useState<string | null>(null)

  const fieldErrors = !state.ok ? state.fieldErrors ?? {} : {}
  const formError = !state.ok ? state.formError : undefined
  const okMessage = state.ok ? state.message : undefined

  const step2Ref = useRef<HTMLInputElement | null>(null)
  useEffect(() => {
    if (step === 2) step2Ref.current?.focus()
  }, [step])

  const advance = () => {
    setStepError(null)
    if (mode === 'login') {
      if (!email.trim()) return setStepError('Necesitamos tu email para continuar.')
      if (!EMAIL_RX.test(email.trim())) return setStepError('Ese email no se ve válido.')
    } else {
      if (!name.trim()) return setStepError('Decinos cómo llamarte.')
      if (name.trim().length < 2) return setStepError('Tu nombre tiene que tener al menos 2 caracteres.')
    }
    setStep(2)
  }

  const stepSub = step === 1
    ? subtitle
    : mode === 'login'
      ? `Continuamos como ${email}`
      : `Encantados, ${name.split(' ')[0] || 'che'}. Falta el email y una contraseña.`

  return (
    <div className={s.shell}>
      <div className={s.inner}>
        <div className={s.header}>
          <div className={s.brand} aria-label="Aios">A</div>
          <span className={s.tagLine}>Aios · {brandTag} · paso {step}/2</span>
          <div className={s.headerText}>
            <h1 className={s.title}>{title}</h1>
            <p className={s.sub}>{stepSub}</p>
            {step === 2 && (
              <button
                type="button"
                onClick={() => { setStep(1); setStepError(null); }}
                className={s.altLink}
                style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', fontSize: 12.5, marginTop: 4 }}
              >
                ← Volver
              </button>
            )}
          </div>
        </div>

        <form
          className={s.form}
          action={formAction}
          noValidate
          onSubmit={(e) => {
            if (step === 1) {
              e.preventDefault();
              advance();
            }
          }}
        >
          {referralCode && <input type="hidden" name="referral_code" value={referralCode} />}

          {/* Step 1 fields — visible on step 1, hidden (still submitted) on step 2 */}
          {mode === 'signup' && (
            <div className={s.field} style={{ display: step === 1 ? undefined : 'none' }}>
              <label className={s.label} htmlFor="name">Nombre completo</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`${s.input} ${fieldErrors.name ? s.inputError : ''}`}
                required={step === 1}
                autoFocus={step === 1}
              />
              {fieldErrors.name && step === 1 && <span className={s.fieldError}>{fieldErrors.name}</span>}
            </div>
          )}

          {mode === 'login' && (
            <div className={s.field} style={{ display: step === 1 ? undefined : 'none' }}>
              <label className={s.label} htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${s.input} ${fieldErrors.email ? s.inputError : ''}`}
                required={step === 1}
                autoFocus={step === 1}
              />
              {fieldErrors.email && step === 1 && <span className={s.fieldError}>{fieldErrors.email}</span>}
            </div>
          )}

          {/* Step 2 fields — only visible on step 2 */}
          {step === 2 && mode === 'signup' && (
            <div className={s.field}>
              <label className={s.label} htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                ref={step2Ref}
                className={`${s.input} ${fieldErrors.email ? s.inputError : ''}`}
                required
              />
              {fieldErrors.email && <span className={s.fieldError}>{fieldErrors.email}</span>}
            </div>
          )}

          {step === 2 && (
            <div className={s.field}>
              <label className={s.label} htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                ref={mode === 'login' ? step2Ref : undefined}
                className={`${s.input} ${fieldErrors.password ? s.inputError : ''}`}
                required
                minLength={8}
              />
              {fieldErrors.password && <span className={s.fieldError}>{fieldErrors.password}</span>}
              {mode === 'login' && forgotHref && (
                <div className={s.forgotLine}>
                  <Link href={forgotHref} className={s.altLink}>
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
              )}
            </div>
          )}

          {stepError && step === 1 && <div className={s.formError}>{stepError}</div>}
          {formError && step === 2 && <div className={s.formError}>{formError}</div>}
          {okMessage && <div className={s.formSuccess}>{okMessage}</div>}

          <button type="submit" className={s.submit} disabled={pending}>
            {pending ? '…' : step === 1 ? 'Continuar' : submitLabel}
          </button>
        </form>

        <div className={s.altLine}>
          {altPrompt}{' '}
          <Link href={altHref} className={s.altLink}>
            {altLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}
