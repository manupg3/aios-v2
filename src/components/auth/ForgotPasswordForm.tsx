'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import type { AuthState } from '@/lib/auth/schemas'
import s from './auth.module.css'

type Action = (prev: AuthState, fd: FormData) => Promise<AuthState>

type Props = {
  action: Action
  brandTag: string
  backToLoginHref?: string
}

const initialState: AuthState = { ok: false }

export function ForgotPasswordForm({ action, brandTag, backToLoginHref = '/login' }: Props) {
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
            <h1 className={s.title}>Restablecer contraseña</h1>
            <p className={s.sub}>
              Ingresá el email de tu cuenta y te enviamos un link para definir una nueva.
            </p>
          </div>
        </div>

        <form className={s.form} action={formAction} noValidate>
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

          {formError && <div className={s.formError}>{formError}</div>}
          {okMessage && <div className={s.formSuccess}>{okMessage}</div>}

          <button type="submit" className={s.submit} disabled={pending}>
            {pending ? '…' : 'Enviar link de reseteo'}
          </button>
        </form>

        <div className={s.altLine}>
          <Link href={backToLoginHref} className={s.altLink}>
            ← Volver al login
          </Link>
        </div>
      </div>
    </div>
  )
}
