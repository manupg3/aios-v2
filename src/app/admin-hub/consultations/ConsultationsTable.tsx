'use client';

import { useState } from 'react';
import s from '../admin-hub.module.css';
import { StatusPill } from '../_components/StatusPill';
import { fmtMoney } from '../_lib/format';
import { useAllConsultations, resetConsultations } from '../_lib/consultations-store';
import type { Client, FreeConsultation, ConsultationResults } from '../_lib/types';
import { CompleteDrawer } from './CompleteDrawer';
import { ScheduleViewDrawer } from './ScheduleViewDrawer';

type FilterKey = 'all' | 'unscheduled' | 'scheduled' | 'completed';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all',         label: 'Todas' },
  { key: 'unscheduled', label: 'Sin programar' },
  { key: 'scheduled',   label: 'Programadas' },
  { key: 'completed',   label: 'Completadas' },
];

function fmtScheduled(iso?: string) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('es-AR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function ConsultationsTable({ clients }: { clients: Client[] }) {
  const [store, update] = useAllConsultations();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [openCompleteFor, setOpenCompleteFor] = useState<string | null>(null);
  const [openScheduleFor, setOpenScheduleFor] = useState<string | null>(null);

  const rows = clients
    .filter((c) => c.status !== 'churned')
    .map((c) => ({
      client: c,
      consultation: store[c.id] ?? {
        clientId: c.id,
        topic: 'Diagnóstico inicial',
        status: 'unscheduled' as const,
      } as FreeConsultation,
    }));

  const filtered = filter === 'all' ? rows : rows.filter((r) => r.consultation.status === filter);

  const counts: Record<FilterKey, number> = {
    all: rows.length,
    unscheduled: rows.filter((r) => r.consultation.status === 'unscheduled').length,
    scheduled:   rows.filter((r) => r.consultation.status === 'scheduled').length,
    completed:   rows.filter((r) => r.consultation.status === 'completed').length,
  };

  const editing = openCompleteFor ? rows.find((r) => r.client.id === openCompleteFor) : null;
  const viewing = openScheduleFor ? rows.find((r) => r.client.id === openScheduleFor) : null;

  return (
    <>
      <div className={s.filterBar}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`${s.filterChip} ${filter === f.key ? s.filterChipActive : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className={s.filterCount}>{counts[f.key]}</span>
          </button>
        ))}
        <span className={s.filterSpacer} />
        <button
          className={s.btn}
          onClick={() => {
            if (confirm('¿Resetear todas las consultorías a los valores iniciales del mock?')) {
              resetConsultations();
            }
          }}
        >
          Reset mock
        </button>
      </div>

      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Tema</th>
              <th>Estado</th>
              <th>Programación</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ client, consultation }) => {
              const action = renderAction(consultation, {
                onComplete: () => setOpenCompleteFor(client.id),
                onView: () => setOpenScheduleFor(client.id),
                onResults: () => setOpenScheduleFor(client.id),
              });
              return (
                <tr key={client.id}>
                  <td>
                    {client.name}
                    <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                      {client.contactName} · {client.contactEmail}
                    </div>
                  </td>
                  <td className={s.muted}>{consultation.topic}</td>
                  <td>
                    <StatusPill
                      status={
                        consultation.status === 'unscheduled' ? 'draft' :
                        consultation.status === 'scheduled' ? 'scheduled' : 'paid'
                      }
                      label={
                        consultation.status === 'unscheduled' ? 'Sin programar' :
                        consultation.status === 'scheduled' ? 'Programada' : 'Completada'
                      }
                    />
                  </td>
                  <td className={s.muted}>
                    {consultation.status === 'unscheduled'
                      ? '—'
                      : fmtScheduled(consultation.scheduledAt)}
                  </td>
                  <td>{action}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className={s.empty}>Sin consultorías en este filtro.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <CompleteDrawer
          client={editing.client}
          consultation={editing.consultation}
          onClose={() => setOpenCompleteFor(null)}
          onSubmit={(results) => {
            update(editing.client.id, {
              status: 'completed',
              completedAt: new Date().toISOString(),
              results,
            });
            setOpenCompleteFor(null);
          }}
        />
      )}

      {viewing && (
        <ScheduleViewDrawer
          client={viewing.client}
          consultation={viewing.consultation}
          onClose={() => setOpenScheduleFor(null)}
          onMarkCompleted={() => {
            setOpenScheduleFor(null);
            setOpenCompleteFor(viewing.client.id);
          }}
        />
      )}
    </>
  );
}

function renderAction(
  consultation: FreeConsultation,
  handlers: { onComplete: () => void; onView: () => void; onResults: () => void },
) {
  if (consultation.status === 'unscheduled') {
    return (
      <span className={s.muted} style={{ fontSize: 12 }}>
        Esperando al cliente
      </span>
    );
  }
  if (consultation.status === 'scheduled') {
    return (
      <div style={{ display: 'flex', gap: 6 }}>
        <button className={s.btn} onClick={handlers.onView}>Ver detalle</button>
        <button className={`${s.btn} ${s.btnPrimary}`} onClick={handlers.onComplete}>Marcar completada</button>
      </div>
    );
  }
  return (
    <button className={s.btn} onClick={handlers.onResults}>Ver resultados</button>
  );
}