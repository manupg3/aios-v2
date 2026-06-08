'use client'

import { useState, useTransition } from 'react'
import s from '../portal-hub.module.css'
import { activateReferralsAction } from './actions'

export function ActivateButton() {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const onActivate = () => {
    setError(null)
    startTransition(async () => {
      const result = await activateReferralsAction()
      if (!result.ok) setError(result.message ?? 'Algo salió mal.')
    })
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <button
        type="button"
        onClick={onActivate}
        disabled={pending}
        className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}
        style={{ opacity: pending ? 0.6 : 1, cursor: pending ? 'wait' : 'pointer' }}
      >
        {pending ? 'Activando…' : 'Activar referidos'}
      </button>
      {error && (
        <span style={{ fontSize: 12, color: 'var(--pink, #eb5757)' }}>{error}</span>
      )}
    </div>
  )
}
