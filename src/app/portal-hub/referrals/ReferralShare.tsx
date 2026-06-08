'use client'

import { useState } from 'react'
import s from '../portal-hub.module.css'

type Props = {
  code: string
  /**
   * Absolute URL for sharing. We try window.location.origin first so the link
   * matches the host the user is currently on (app.aioshq.cloud vs preview
   * deploys), and fall back to the SSR-rendered value.
   */
  fallbackUrl: string
}

export function ReferralShare({ code, fallbackUrl }: Props) {
  const [url] = useState(() =>
    typeof window === 'undefined' ? fallbackUrl : `${window.location.origin}/signup?ref=${code}`,
  )
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback: select + execCommand for non-secure contexts.
      const input = document.getElementById('ref-link-input') as HTMLInputElement | null
      input?.select()
      document.execCommand?.('copy')
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const shareWhatsapp = () => {
    const text = encodeURIComponent(
      `Te invito a probar Aios. Si te sumás con mi link tenés acompañamiento del equipo: ${url}`,
    )
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const shareEmail = () => {
    const subject = encodeURIComponent('Te invito a probar Aios')
    const body = encodeURIComponent(
      `Hola,\n\nTe paso mi link de invitación a Aios. Si te registrás con este link, ambos sumamos beneficios:\n\n${url}\n\nSaludos.`,
    )
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          id="ref-link-input"
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          style={{
            flex: '1 1 320px',
            minWidth: 0,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 13,
            background: 'var(--surface-2)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '10px 12px',
            outline: 'none',
          }}
        />
        <button type="button" onClick={copy} className={`${s.btn} ${s.btnPrimary}`}>
          {copied ? '✓ Copiado' : 'Copiar link'}
        </button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={shareWhatsapp} className={s.btn}>
          Compartir por WhatsApp
        </button>
        <button type="button" onClick={shareEmail} className={s.btn}>
          Enviar por email
        </button>
        <span style={{ fontSize: 12, color: 'var(--text-3)', alignSelf: 'center' }}>
          Tu código: <strong style={{ color: 'var(--text-2)', fontFamily: 'ui-monospace, monospace' }}>{code}</strong>
        </span>
      </div>
    </div>
  )
}
