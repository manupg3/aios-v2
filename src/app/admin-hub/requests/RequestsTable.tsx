'use client';

import { useMemo, useState, useTransition } from 'react';
import s from '../admin-hub.module.css';
import type { ServiceRequest, ServiceRequestStatus } from '@/lib/db/admin-hub';
import { SERVICE_LABEL, fmtDate } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { changeRequestStatus } from './actions';

type FilterKey = 'all' | ServiceRequestStatus;

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'Todas' },
  { key: 'new', label: 'Nuevas' },
  { key: 'contacted', label: 'Contactadas' },
  { key: 'won', label: 'Ganadas' },
  { key: 'lost', label: 'Perdidas' },
];

const STATUS_OPTIONS: Array<{ status: ServiceRequestStatus; label: string }> = [
  { status: 'contacted', label: 'Marcar contactada' },
  { status: 'won', label: 'Marcar ganada' },
  { status: 'lost', label: 'Marcar perdida' },
];

export function RequestsTable({ requests }: { requests: ServiceRequest[] }) {
  const [filter, setFilter] = useState<FilterKey>('new');
  const buckets = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: requests.length,
      new: 0,
      contacted: 0,
      won: 0,
      lost: 0,
    };
    for (const request of requests) counts[request.status] += 1;
    return counts;
  }, [requests]);
  const rows = filter === 'all' ? requests : requests.filter((request) => request.status === filter);

  return (
    <>
      <div className={s.filterBar}>
        {FILTERS.map((item) => (
          <button
            type="button"
            key={item.key}
            className={`${s.filterChip} ${filter === item.key ? s.filterChipActive : ''}`}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
            <span className={s.filterCount}>{buckets[item.key]}</span>
          </button>
        ))}
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Solicitud</th>
              <th>Notas</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((request) => (
              <RequestRow key={request.id} request={request} />
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={6} className={s.empty}>No hay solicitudes en este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function RequestRow({ request }: { request: ServiceRequest }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const update = (status: ServiceRequestStatus) => {
    setError(null);
    startTransition(async () => {
      const result = await changeRequestStatus(request.id, status);
      if (!result.ok) setError(result.error);
    });
  };

  return (
    <tr>
      <td>
        <div style={{ fontWeight: 600 }}>{request.client_name ?? request.email}</div>
        <a href={`mailto:${request.email}`} className={s.tableRowLink} style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
          {request.email}
        </a>
        <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{request.company ?? 'Sin empresa'}</div>
      </td>
      <td>
        <div>{SERVICE_LABEL[request.unit] ?? request.unit}</div>
        <span className={s.tag}>{request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}</span>
      </td>
      <td style={{ maxWidth: 360 }}>
        {request.notes ? (
          <p style={{ margin: 0, color: 'var(--text-2)', lineHeight: 1.45, whiteSpace: 'pre-wrap' }}>{request.notes}</p>
        ) : (
          <span className={s.muted}>—</span>
        )}
        {error && <div style={{ color: 'var(--pink)', fontSize: 11, marginTop: 6 }}>{error}</div>}
      </td>
      <td><StatusPill status={request.status} /></td>
      <td className={s.muted}>{fmtDate(request.created_at)}</td>
      <td>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, flexWrap: 'wrap' }}>
          {STATUS_OPTIONS.filter((option) => option.status !== request.status).map((option) => (
            <button
              key={option.status}
              type="button"
              className={s.btn}
              disabled={pending}
              onClick={() => update(option.status)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </td>
    </tr>
  );
}
