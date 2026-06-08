'use client'

import { useTransition } from 'react'
import s from '../admin-hub.module.css'
import { setReferralCreditApplied, setReferralStatus } from './actions'

type Status = 'invited' | 'registered' | 'contracted'

export function RowActions({
  id,
  status,
  creditApplied,
}: {
  id: string
  status: Status
  creditApplied: boolean
}) {
  const [pending, startTransition] = useTransition()

  const onStatus = (next: Status) => {
    startTransition(async () => {
      await setReferralStatus(id, next)
    })
  }
  const onToggleCredit = () => {
    startTransition(async () => {
      await setReferralCreditApplied(id, !creditApplied)
    })
  }

  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <select
        value={status}
        disabled={pending}
        onChange={(e) => onStatus(e.target.value as Status)}
        className={s.numFont}
        style={{
          fontSize: 11,
          padding: '3px 6px',
          background: 'var(--surface-2)',
          color: 'var(--text)',
          border: '1px solid var(--border)',
          borderRadius: 6,
        }}
      >
        <option value="invited">Invitado</option>
        <option value="registered">Registrado</option>
        <option value="contracted">Contrató</option>
      </select>
      <button
        type="button"
        onClick={onToggleCredit}
        disabled={pending}
        style={{
          fontSize: 11,
          padding: '3px 8px',
          borderRadius: 6,
          border: '1px solid var(--border)',
          background: creditApplied ? 'rgba(76, 183, 130, 0.2)' : 'var(--surface-2)',
          color: creditApplied ? '#4cb782' : 'var(--text-2)',
          cursor: pending ? 'wait' : 'pointer',
        }}
      >
        {creditApplied ? '✓ Crédito aplicado' : 'Marcar crédito'}
      </button>
    </div>
  )
}
