'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import s from '../portal-hub.module.css';
import { dismissBookingWelcome } from '../_lib/auth-actions';

type Perk = { title: string; body: string; href: string; icon: React.ReactNode; color: string };

const PERKS: Perk[] = [
  {
    title: 'Calculadora de ROI',
    body: '6 casos reales por rubro. Ajustá variables y mirá ahorro y payback en vivo.',
    href: '/portal-hub/roi-calculator',
    color: '#4cb782',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 16l3-3 2 2 3-4" />
        <circle cx="8" cy="8" r="1" />
        <circle cx="16" cy="8" r="1" />
      </svg>
    ),
  },
  {
    title: 'Case studies',
    body: 'Problema, solución y métricas de proyectos concretos. Filtrá por industria.',
    href: '/portal-hub/case-studies',
    color: '#9b7ae0',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <polyline points="14 3 14 8 19 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    title: 'Tu consultoría',
    body: 'La call que agendaste queda acá con el contexto y el resumen pos-call.',
    href: '/portal-hub/consulting',
    color: '#5e6ad2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export function BookingWelcomeModal({
  firstName,
  needsPassword,
}: {
  firstName: string;
  needsPassword: boolean;
}) {
  const [open, setOpen] = useState(true);
  const [pending, startTransition] = useTransition();

  const close = () => {
    setOpen(false);
    startTransition(async () => {
      await dismissBookingWelcome();
    });
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-welcome-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(8, 9, 10, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: 20,
        backdropFilter: 'blur(2px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          maxWidth: 640,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 24px 48px rgba(0,0,0,0.18)',
        }}
      >
        <div style={{ padding: '24px 26px 18px' }}>
          <div
            style={{
              display: 'inline-flex',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '3px 9px',
              background: 'rgba(76, 183, 130, 0.15)',
              color: '#4cb782',
              borderRadius: 999,
              marginBottom: 10,
            }}
          >
            Bienvenido a Aios
          </div>
          <h2
            id="booking-welcome-title"
            style={{
              fontSize: 22,
              fontWeight: 600,
              margin: '0 0 6px',
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            Hola {firstName}, tu cuenta está lista
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-2)', margin: 0, lineHeight: 1.55 }}>
            Mientras esperás la call, podés explorar lo que ya tenés disponible — todo es gratis y
            sin compromiso.
          </p>
        </div>

        <div style={{ padding: '0 26px 18px', display: 'grid', gap: 10 }}>
          {PERKS.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              onClick={close}
              style={{
                display: 'flex',
                gap: 12,
                padding: 14,
                border: '1px solid var(--border)',
                borderRadius: 10,
                background: 'var(--surface)',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'border-color 80ms, transform 80ms',
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: `${p.color}22`,
                  color: p.color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {p.icon}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.5 }}>{p.body}</div>
              </div>
              <span style={{ color: 'var(--text-3)', fontSize: 12, alignSelf: 'center' }}>→</span>
            </Link>
          ))}
        </div>

        {needsPassword && (
          <div
            style={{
              margin: '0 26px 18px',
              padding: 14,
              border: '1px solid rgba(242, 169, 59, 0.3)',
              background: 'rgba(242, 169, 59, 0.08)',
              borderRadius: 10,
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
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
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>
                Pendiente: creá tu contraseña
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                Por ahora entrás con link mágico cada vez. Con una contraseña vas a poder entrar
                directo a <code>app.aioshq.cloud/login</code>.
              </div>
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            padding: '14px 26px 22px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <button
            type="button"
            onClick={close}
            disabled={pending}
            className={`${s.btn}`}
            style={{ background: 'transparent', borderColor: 'transparent', color: 'var(--text-2)' }}
          >
            Lo veo después
          </button>
          {needsPassword ? (
            <Link
              href="/reset-password"
              onClick={close}
              className={`${s.btn} ${s.btnPrimary}`}
            >
              Crear contraseña ahora
            </Link>
          ) : (
            <button
              type="button"
              onClick={close}
              disabled={pending}
              className={`${s.btn} ${s.btnPrimary}`}
            >
              Empezar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
