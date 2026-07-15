'use client'

import { useActionState } from 'react'
import type { AuthState } from '@/lib/auth/schemas'
import s from './auth.module.css'

type Action = (prev: AuthState, fd: FormData) => Promise<AuthState>

type Props = {
  action: Action
  brandTag: string
}

const initialState: AuthState = { ok: false }

export function ResetPasswordForm({ action, brandTag }: Props) {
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
            <h1 className={s.title}>Elegí una nueva contraseña</h1>
            <p className={s.sub}>
              Tiene que tener al menos 8 caracteres. Cuando la guardes, vuelvés al portal.
            </p>
          </div>
        </div>

        <form className={s.form} action={formAction} noValidate>
          <div className={s.field}>
            <label className={s.label} htmlFor="password">Nueva contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 8 caracteres"
              className={`${s.input} ${fieldErrors.password ? s.inputError : ''}`}
              required
              minLength={8}
            />
            {fieldErrors.password && <span className={s.fieldError}>{fieldErrors.password}</span>}
          </div>

          <div className={s.field}>
            <label className={s.label} htmlFor="confirm">Confirmar contraseña</label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="Repetí la contraseña"
              className={`${s.input} ${fieldErrors.confirm ? s.inputError : ''}`}
              required
              minLength={8}
            />
            {fieldErrors.confirm && <span className={s.fieldError}>{fieldErrors.confirm}</span>}
          </div>

          {formError && <div className={s.formError}>{formError}</div>}
          {okMessage && <div className={s.formSuccess}>{okMessage}</div>}

          <button type="submit" className={s.submit} disabled={pending}>
            {pending ? '…' : 'Guardar contraseña'}
          </button>
        </form>
      </div>
    </div>
  )
}
