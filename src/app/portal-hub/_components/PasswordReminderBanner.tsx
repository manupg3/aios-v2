import Link from 'next/link';
import s from '../portal-hub.module.css';

export function PasswordReminderBanner() {
  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 16px',
        border: '1px solid rgba(242, 169, 59, 0.35)',
        background:
          'linear-gradient(90deg, rgba(242, 169, 59, 0.10) 0%, rgba(242, 169, 59, 0.04) 100%)',
        borderRadius: 10,
        marginBottom: 18,
      }}
    >
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: 8,
          background: 'rgba(242, 169, 59, 0.18)',
          color: 'var(--amber, #f2a93b)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Creá tu contraseña para próximos logins
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5 }}>
          Hoy entrás con link mágico por email. Con contraseña vas a poder iniciar sesión directo.
        </div>
      </div>
      <Link
        href="/reset-password"
        className={`${s.btn} ${s.btnPrimary}`}
        style={{ flexShrink: 0, fontSize: 12 }}
      >
        Crear contraseña
      </Link>
    </div>
  );
}
