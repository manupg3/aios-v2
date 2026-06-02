'use client'

import Link from 'next/link'
import { useActionState } from 'react'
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

  const fieldErrors = !state.ok ? state.fieldErrors ?? {} : {}
  const formError = !state.ok ? state.formError : undefined
  const okMessage = state.ok ? state.message : undefined

  return (
    <div className={s.shell}>
      <div className={s.inner}>
        <div className={s.header}>
          <div className={s.brand} aria-label="Aios">A</div>
          <span className={s.tagLine}>Aios · {brandTag}</span>
          <div className={s.headerText}>
            <h1 className={s.title}>{title}</h1>
            <p className={s.sub}>{subtitle}</p>
          </div>
        </div>

        <form className={s.form} action={formAction} noValidate>
          {mode === 'signup' && (
            <div className={s.field}>
              <label className={s.label} htmlFor="name">Nombre</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                className={`${s.input} ${fieldErrors.name ? s.inputError : ''}`}
                required
              />
              {fieldErrors.name && <span className={s.fieldError}>{fieldErrors.name}</span>}
            </div>
          )}

          <div className={s.field}>
            <label className={s.label} htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              className={`${s.input} ${fieldErrors.email ? s.inputError : ''}`}
              required
            />
            {fieldErrors.email && <span className={s.fieldError}>{fieldErrors.email}</span>}
          </div>

          <div className={s.field}>
            <label className={s.label} htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              placeholder="Contraseña"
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

          {formError && <div className={s.formError}>{formError}</div>}
          {okMessage && <div className={s.formSuccess}>{okMessage}</div>}

          <button type="submit" className={s.submit} disabled={pending}>
            {pending ? '…' : submitLabel}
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
