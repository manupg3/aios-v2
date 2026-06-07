'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import s from '../admin-hub.module.css';
import type { ServiceRequest, ServiceRequestStatus } from '@/lib/db/admin-hub';
import { SERVICE_LABEL, fmtDate } from '../_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { changeRequestStatus, saveRequestFollowUp } from './actions';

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
  const [openRequest, setOpenRequest] = useState<ServiceRequest | null>(null);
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
              <th>Estado</th>
              <th>Seguimiento</th>
              <th>Fecha</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((request) => (
              <RequestRow
                key={request.id}
                request={request}
                onOpen={() => setOpenRequest(request)}
              />
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={6} className={s.empty}>No hay solicitudes en este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {openRequest && (
        <RequestDrawer request={openRequest} onClose={() => setOpenRequest(null)} />
      )}
    </>
  );
}

function RequestRow({ request, onOpen }: { request: ServiceRequest; onOpen: () => void }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const update = (status: ServiceRequestStatus) => {
    setError(null);
    startTransition(async () => {
      const result = await changeRequestStatus(request.id, status);
      if (!result.ok) setError(result.error);
      if (result.ok) router.refresh();
    });
  };

  return (
    <tr>
      <td>
        <button type="button" className={s.tableRowButton} onClick={onOpen}>
          <strong>{request.client_name ?? request.email}</strong>
          <span>{request.email}</span>
          <span>{request.company ?? 'Sin empresa'}</span>
        </button>
      </td>
      <td>
        <button type="button" className={s.tableRowButton} onClick={onOpen}>
          <strong>{SERVICE_LABEL[request.unit] ?? request.unit}</strong>
          <span>{request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}</span>
        </button>
      </td>
      <td><StatusPill status={request.status} /></td>
      <td>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {request.quote_file_url && <span className={s.tag}>PDF</span>}
          {request.admin_message && <span className={s.tag}>Mensaje</span>}
          {request.meeting_url && <span className={s.tag}>Reunión</span>}
          {!request.quote_file_url && !request.admin_message && !request.meeting_url && <span className={s.muted}>—</span>}
        </div>
        {error && <div style={{ color: 'var(--pink)', fontSize: 11, marginTop: 6 }}>{error}</div>}
      </td>
      <td className={s.muted}>{fmtDate(request.created_at)}</td>
      <td>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, flexWrap: 'wrap' }}>
          <button type="button" className={s.btn} onClick={onOpen}>Abrir</button>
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

function RequestDrawer({ request, onClose }: { request: ServiceRequest; onClose: () => void }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const action = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      const result = await saveRequestFollowUp(request.id, formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.refresh();
      onClose();
    });
  };

  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Detalle de solicitud" style={{ width: 'min(620px, calc(100vw - 32px))' }}>
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>{SERVICE_LABEL[request.unit] ?? request.unit}</h2>
            <div className={s.drawerSub}>{request.type === 'quote' ? 'Presupuesto' : 'Suscripción'} · {request.email}</div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          <section className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Cliente</div>
            <div className={s.detailList}>
              <Detail label="Nombre" value={request.client_name ?? '—'} />
              <Detail label="Email" value={request.email} />
              <Detail label="Empresa" value={request.company ?? '—'} />
              <Detail label="Estado" value={<StatusPill status={request.status} />} />
            </div>
          </section>

          <section className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Solicitud enviada</div>
            <div className={s.detailList}>
              <Detail label="Servicio" value={SERVICE_LABEL[request.unit] ?? request.unit} />
              <Detail label="Tipo" value={request.type === 'quote' ? 'Presupuesto' : 'Suscripción'} />
              <Detail label="Necesidad" value={request.client_need ?? parseLegacyNeed(request.notes) ?? '—'} />
              <Detail label="Contexto" value={request.client_context ?? parseLegacyContext(request.notes) ?? '—'} />
            </div>
          </section>

          <form action={action}>
            <section className={s.drawerSection}>
              <div className={s.drawerSectionLabel}>Enviar presupuesto</div>
              <div className={s.drawerFieldGroup}>
                <label htmlFor="quote_file">PDF</label>
                <input id="quote_file" name="quote_file" type="file" accept="application/pdf" className={s.drawerInput} />
              </div>
              <div className={s.drawerFieldGroup}>
                <label htmlFor="quote_file_url">O link al archivo</label>
                <input id="quote_file_url" name="quote_file_url" defaultValue={request.quote_file_url ?? ''} className={s.drawerInput} placeholder="https://..." />
              </div>
            </section>

            <section className={s.drawerSection}>
              <div className={s.drawerSectionLabel}>Comunicación</div>
              <div className={s.drawerFieldGroup}>
                <label htmlFor="admin_message">Mensaje para el cliente</label>
                <textarea id="admin_message" name="admin_message" defaultValue={request.admin_message ?? ''} className={`${s.drawerInput} ${s.drawerInputArea}`} />
              </div>
            </section>

            <section className={s.drawerSection}>
              <div className={s.drawerSectionLabel}>Reunión</div>
              <div className={s.drawerFieldGroup}>
                <label htmlFor="meeting_url">Link de reunión</label>
                <input id="meeting_url" name="meeting_url" defaultValue={request.meeting_url ?? ''} className={s.drawerInput} placeholder="https://meet.google.com/..." />
              </div>
              <div className={s.drawerFieldGroup}>
                <label htmlFor="meeting_scheduled_at">Fecha y hora</label>
                <input id="meeting_scheduled_at" name="meeting_scheduled_at" type="datetime-local" defaultValue={toDateTimeLocal(request.meeting_scheduled_at)} className={s.drawerInput} />
              </div>
              {error && <p style={{ margin: 0, color: 'var(--pink)', fontSize: 12 }}>{error}</p>}
            </section>

            <div className={s.drawerFoot}>
              <span className={s.muted}>El cliente lo ve en App · Solicitudes</span>
              <button type="submit" className={`${s.btn} ${s.btnPrimary}`} disabled={pending}>
                {pending ? 'Guardando...' : 'Guardar seguimiento'}
              </button>
            </div>
          </form>
        </div>
      </aside>
    </>
  );
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={s.detailRow}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function parseLegacyNeed(notes: string | null) {
  if (!notes) return null;
  const match = notes.match(/Necesidad:\s*([\s\S]*?)(?:\n\nContexto:|$)/);
  return match?.[1]?.trim() || notes;
}

function parseLegacyContext(notes: string | null) {
  if (!notes) return null;
  const match = notes.match(/Contexto:\s*([\s\S]*)$/);
  return match?.[1]?.trim() || null;
}

function toDateTimeLocal(value: string | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 16);
}
