'use client';

import { useEffect } from 'react';
import s from '../admin-hub.module.css';
import type { Client, FreeConsultation } from '../_lib/types';

function fmtScheduled(iso?: string) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('es-AR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function ScheduleViewDrawer({
  client,
  consultation,
  onClose,
  onMarkCompleted,
}: {
  client: Client;
  consultation: FreeConsultation;
  onClose: () => void;
  onMarkCompleted: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const isCompleted = consultation.status === 'completed';
  const r = consultation.results;

  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Detalle de la consultoría">
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>{isCompleted ? 'Resultados' : 'Detalle de la consultoría'}</h2>
            <div className={s.drawerSub}>{client.name} · {consultation.topic}</div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          {!isCompleted && (
            <>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Fecha programada</div>
                <p className={s.drawerSectionText}>{fmtScheduled(consultation.scheduledAt)}</p>
              </div>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Agenda · qué pidió cubrir el cliente</div>
                <p className={s.drawerSectionText}>{consultation.agenda || '—'}</p>
              </div>
              {consultation.clientNotes && (
                <div className={s.drawerSection}>
                  <div className={s.drawerSectionLabel}>Notas del cliente</div>
                  <p className={s.drawerSectionText}>{consultation.clientNotes}</p>
                </div>
              )}
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Contacto</div>
                <p className={s.drawerSectionText}>
                  {client.contactName}<br />
                  <span className={s.muted}>{client.contactEmail}</span>
                </p>
              </div>
            </>
          )}

          {isCompleted && r && (
            <>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Realizada el</div>
                <p className={s.drawerSectionText}>{fmtScheduled(consultation.completedAt)}</p>
              </div>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Resumen</div>
                <p className={s.drawerSectionText}>{r.summary}</p>
              </div>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Hallazgos</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {r.findings.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)', marginTop: 7, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Recomendaciones</div>
                {r.recommendations.map((rec, i) => (
                  <div key={i} style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 8, padding: 12, marginBottom: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{rec.title}</div>
                    <p style={{ fontSize: 12, color: 'var(--text-2)', margin: 0, lineHeight: 1.5 }}>{rec.description}</p>
                  </div>
                ))}
              </div>
              <div className={s.drawerSection}>
                <div className={s.drawerSectionLabel}>Próximos pasos</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {r.nextSteps.map((n, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--green)', marginTop: 7, flexShrink: 0 }} />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className={s.drawerFoot}>
          <button type="button" className={s.btn} onClick={onClose}>Cerrar</button>
          {!isCompleted && (
            <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={onMarkCompleted}>
              Marcar completada
            </button>
          )}
          {isCompleted && (
            <button type="button" className={s.btn} onClick={onMarkCompleted}>
              Editar resultados
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
