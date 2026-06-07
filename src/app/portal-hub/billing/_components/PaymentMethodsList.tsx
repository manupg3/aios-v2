'use client';

import { useState, useTransition } from 'react';
import s from '../../portal-hub.module.css';
import {
  connectPaymentProvider,
  disconnectPaymentProvider,
  type PaymentProvider,
} from '../actions';

type Method = {
  id: PaymentProvider;
  name: string;
  meta: string;
  accent: string;
  icon: React.ReactNode;
  connectCopy: string;
};

const METHODS: Method[] = [
  {
    id: 'mercado_pago',
    name: 'Mercado Pago',
    meta: 'Tarjetas locales, dinero en cuenta y pagos en Argentina.',
    accent: '#00a6ff',
    connectCopy:
      'Te vamos a redirigir a Mercado Pago para autorizar el acceso a tu cuenta. Vas a poder cobrar facturas con tarjeta, dinero en cuenta y transferencia.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 11c1.5-1.5 3-1.5 4.5 0l1 1c1.5 1.5 3 1.5 4.5 0" />
        <path d="M3 9.5C5.5 5 18.5 5 21 9.5" />
        <path d="M5 14c2.5 4 11.5 4 14 0" />
      </svg>
    ),
  },
  {
    id: 'stripe',
    name: 'Stripe',
    meta: 'Tarjetas internacionales, suscripciones y pagos en USD.',
    accent: '#635bff',
    connectCopy:
      'Vamos a abrir Stripe Connect para vincular tu cuenta. Vas a poder cobrar en USD con tarjeta internacional y manejar suscripciones recurrentes.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 15h4" />
      </svg>
    ),
  },
];

export function PaymentMethodsList({ connected }: { connected: PaymentProvider[] }) {
  const [active, setActive] = useState<Method | null>(null);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const isConnected = (id: PaymentProvider) => connected.includes(id);

  const handleConfirm = (provider: PaymentProvider, mode: 'connect' | 'disconnect') => {
    setError(null);
    startTransition(async () => {
      const result =
        mode === 'connect'
          ? await connectPaymentProvider(provider)
          : await disconnectPaymentProvider(provider);
      if (result.status === 'error') {
        setError(result.message);
        return;
      }
      setActive(null);
    });
  };

  return (
    <>
      <div className={s.paymentMethodGrid}>
        {METHODS.map((method) => {
          const connectedNow = isConnected(method.id);
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => {
                setError(null);
                setActive(method);
              }}
              className={`${s.paymentMethodCard} ${connectedNow ? s.paymentMethodCardConnected : ''}`}
              aria-label={connectedNow ? `${method.name} conectado` : `Conectar ${method.name}`}
            >
              <span className={s.paymentMethodIcon} style={{ background: method.accent }}>
                {method.icon}
              </span>
              <span className={s.paymentMethodBody}>
                <span className={s.paymentMethodName}>{method.name}</span>
                <span className={s.paymentMethodMeta}>{method.meta}</span>
              </span>
              <span
                className={s.paymentMethodStatus}
                data-state={connectedNow ? 'connected' : 'available'}
              >
                {connectedNow ? 'Conectado' : 'Conectar →'}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <ConnectModal
          method={active}
          connected={isConnected(active.id)}
          pending={pending}
          error={error}
          onClose={() => {
            if (pending) return;
            setActive(null);
            setError(null);
          }}
          onConfirm={(mode) => handleConfirm(active.id, mode)}
        />
      )}
    </>
  );
}

function ConnectModal({
  method,
  connected,
  pending,
  error,
  onClose,
  onConfirm,
}: {
  method: Method;
  connected: boolean;
  pending: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: (mode: 'connect' | 'disconnect') => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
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
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          maxWidth: 460,
          width: '100%',
          boxShadow: '0 24px 48px rgba(0,0,0,0.18)',
        }}
      >
        <div style={{ padding: '22px 24px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            className={s.paymentMethodIcon}
            style={{ background: method.accent, width: 42, height: 42 }}
          >
            {method.icon}
          </span>
          <div>
            <h2
              id="connect-modal-title"
              style={{
                fontSize: 17,
                fontWeight: 600,
                margin: 0,
                letterSpacing: '-0.01em',
                color: 'var(--text)',
              }}
            >
              {connected ? `${method.name} conectado` : `Conectar ${method.name}`}
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-3)' }}>
              {connected ? 'Podés desconectarlo cuando quieras.' : 'Vinculá tu cuenta en un par de pasos.'}
            </p>
          </div>
        </div>

        <div style={{ padding: '16px 24px 0' }}>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.55, margin: 0 }}>
            {connected
              ? `Tu cuenta de ${method.name} está vinculada a Aios. Si querés cortarla, podés desconectarla acá.`
              : method.connectCopy}
          </p>
        </div>

        {error && (
          <div
            style={{
              margin: '14px 24px 0',
              padding: '10px 12px',
              background: 'rgba(220, 60, 60, 0.10)',
              border: '1px solid rgba(220, 60, 60, 0.30)',
              borderRadius: 8,
              fontSize: 12.5,
              color: '#dc4040',
            }}
          >
            {error}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            padding: '20px 24px 22px',
            marginTop: 18,
            borderTop: '1px solid var(--border)',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className={`${s.btn} ${s.btnGhost}`}
          >
            Cancelar
          </button>
          {connected ? (
            <button
              type="button"
              onClick={() => onConfirm('disconnect')}
              disabled={pending}
              className={`${s.btn} ${s.btnGhost}`}
              style={{ color: '#dc4040', borderColor: 'rgba(220, 60, 60, 0.35)' }}
            >
              {pending ? 'Desconectando…' : 'Desconectar'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onConfirm('connect')}
              disabled={pending}
              className={`${s.btn} ${s.btnPrimary}`}
            >
              {pending ? 'Conectando…' : `Conectar ${method.name}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
