'use client';

import { useState } from 'react';
import s from '../admin-hub.module.css';
import type { ClientLoginWithProfile } from '@/lib/db/logins';

type Filter = 'all' | 'success' | 'failed';

const dateFmt = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const METHOD_LABEL: Record<ClientLoginWithProfile['method'], string> = {
  password: 'Password',
  magiclink: 'Magic link',
  invite: 'Invite',
  recovery: 'Recovery',
};

function relativeFrom(iso: string, now: number) {
  const diff = now - new Date(iso).getTime();
  const m = Math.round(diff / 60_000);
  if (m < 1) return 'hace instantes';
  if (m < 60) return `hace ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.round(h / 24);
  return `hace ${d} d`;
}

function userAgentLabel(ua: string | null): string {
  if (!ua) return '—';
  if (ua.includes('Edg/')) return 'Edge';
  if (ua.includes('Chrome/')) return 'Chrome';
  if (ua.includes('Firefox/')) return 'Firefox';
  if (ua.includes('Safari/') && !ua.includes('Chrome')) return 'Safari';
  return ua.slice(0, 24);
}

function clientLabel(login: ClientLoginWithProfile): string {
  const name = [login.profile_first_name, login.profile_last_name].filter(Boolean).join(' ');
  return name || login.email;
}

export function LoginsTable({ logins }: { logins: ClientLoginWithProfile[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  const q = query.trim().toLowerCase();
  const rows = logins.filter((l) => {
    if (filter === 'success' && !l.success) return false;
    if (filter === 'failed' && l.success) return false;
    if (!q) return true;
    return (
      l.email.toLowerCase().includes(q) ||
      clientLabel(l).toLowerCase().includes(q) ||
      (l.profile_company_name?.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <>
      <div className={s.filterBar}>
        {(['all', 'success', 'failed'] as Filter[]).map((f) => {
          const count =
            f === 'all'
              ? logins.length
              : f === 'success'
              ? logins.filter((l) => l.success).length
              : logins.filter((l) => !l.success).length;
          const label = f === 'all' ? 'Todos' : f === 'success' ? 'Exitosos' : 'Fallidos';
          return (
            <button
              key={f}
              className={`${s.filterChip} ${filter === f ? s.filterChipActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {label}
              <span className={s.filterCount}>{count}</span>
            </button>
          );
        })}
        <span className={s.filterSpacer} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar email, nombre, empresa…"
          style={{
            padding: '6px 10px',
            fontSize: 12,
            border: '1px solid var(--border)',
            borderRadius: 6,
            background: 'var(--bg)',
            color: 'var(--text)',
            minWidth: 240,
          }}
        />
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Empresa</th>
              <th>Cuándo</th>
              <th>Método</th>
              <th>Estado</th>
              <th>IP</th>
              <th>Navegador</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: 28, color: 'var(--text-3)' }}>
                  No hay logins para mostrar.
                </td>
              </tr>
            ) : (
              rows.map((l) => (
                <tr key={l.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{clientLabel(l)}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{l.email}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{l.profile_company_name ?? '—'}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{dateFmt.format(new Date(l.created_at))}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{relativeFrom(l.created_at, now)}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: 12 }}>{METHOD_LABEL[l.method]}</span>
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: 11.5,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: l.success ? 'rgba(76, 183, 130, 0.15)' : 'rgba(235, 87, 87, 0.15)',
                        color: l.success ? 'var(--green, #4cb782)' : 'var(--pink, #eb5757)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                      title={l.failure_reason ?? undefined}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: l.success ? 'var(--green, #4cb782)' : 'var(--pink, #eb5757)',
                        }}
                      />
                      {l.success ? 'OK' : 'Falló'}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--text-2)' }}>
                      {l.ip_address ?? '—'}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: 12, color: 'var(--text-2)' }} title={l.user_agent ?? undefined}>
                      {userAgentLabel(l.user_agent)}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
