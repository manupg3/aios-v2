'use client';

import { useEffect, useState } from 'react';
import s from '../portal-hub.module.css';
import { useConsultation } from '../../admin-hub/_lib/consultations-store';
import type { FreeConsultation } from '../../admin-hub/_lib/types';
import { fmtDate } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';

export function MyConsultationCard({
  clientId,
  initial,
}: {
  clientId: string;
  initial: FreeConsultation;
}) {
  const [consultation, update] = useConsultation(clientId, initial);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);

  const statusLabel =
    consultation.status === 'unscheduled' ? 'Pendiente · sin programar' :
    consultation.status === 'scheduled'   ? `Programada · ${fmtScheduled(consultation.scheduledAt)}` :
    `Completada · ${fmtScheduled(consultation.completedAt)}`;

  const statusKey =
    consultation.status === 'unscheduled' ? 'draft' :
    consultation.status === 'scheduled'   ? 'scheduled' :
    'paid';

  return (
    <>
      <div className={s.consultationCard}>
        <div className={s.consultationIconWrap}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>

        <div className={s.consultationBody}>
          <div className={s.consultationHead}>
            <h2 className={s.consultationTitle}>Consultoría de negocio</h2>
            <span className={s.consultationFreeTag}>Incluida</span>
          </div>
          <p className={s.consultationTopic}>{consultation.topic}</p>
          <div className={s.consultationMeta} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <StatusPill status={statusKey} label={statusLabel} />
            {consultation.status === 'scheduled' && consultation.agenda && (
              <>
                <span style={{ color: 'var(--text-4)' }}>·</span>
                <span>{consultation.agenda}</span>
              </>
            )}
          </div>
        </div>

        <div className={s.consultationActions}>
          {consultation.status === 'unscheduled' && (
            <button className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`} onClick={() => setScheduleOpen(true)}>
              Programar
            </button>
          )}
          {consultation.status === 'scheduled' && (
            <>
              <button className={`${s.btn} ${s.btnLg}`} onClick={() => setScheduleOpen(true)}>
                Reprogramar
              </button>
              <span className={s.muted} style={{ fontSize: 11 }}>
                Te avisaremos cuando se cierre
              </span>
            </>
          )}
          {consultation.status === 'completed' && (
            <button className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`} onClick={() => setResultsOpen(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              Ver resultados
            </button>
          )}
        </div>
      </div>

      {scheduleOpen && (
        <ScheduleDrawer
          consultation={consultation}
          onClose={() => setScheduleOpen(false)}
          onSubmit={(data) => {
            update({ status: 'scheduled', ...data });
            setScheduleOpen(false);
          }}
        />
      )}

      {resultsOpen && consultation.results && (
        <ResultsDrawer
          consultation={consultation}
          onClose={() => setResultsOpen(false)}
        />
      )}
    </>
  );
}

function fmtScheduled(iso?: string) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('es-AR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function ScheduleDrawer({
  consultation,
  onClose,
  onSubmit,
}: {
  consultation: FreeConsultation;
  onClose: () => void;
  onSubmit: (data: { scheduledAt: string; agenda: string; clientNotes: string }) => void;
}) {
  const initialDate = consultation.scheduledAt
    ? new Date(consultation.scheduledAt).toISOString().slice(0, 16)
    : '';
  const [scheduledAt, setScheduledAt] = useState(initialDate);
  const [agenda, setAgenda] = useState(consultation.agenda ?? '');
  const [clientNotes, setClientNotes] = useState(consultation.clientNotes ?? '');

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

  const canSubmit = scheduledAt && agenda.trim().length > 0;

  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Programar consultoría">
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>Programar consultoría</h2>
            <div className={s.drawerSub}>Tu primera sesión gratis con el equipo de Aios</div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Tema</div>
            <p className={s.drawerSectionText}>{consultation.topic}</p>
          </div>

          <div className={s.drawerSection}>
            <div className={s.formGroup}>
              <label className={s.formLabel}>Fecha y hora propuesta</label>
              <input
                type="datetime-local"
                className={s.formInput}
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
              />
            </div>

            <div className={s.formGroup}>
              <label className={s.formLabel}>Agenda · qué te interesa cubrir</label>
              <input
                className={s.formInput}
                placeholder="Ej. Revisar procesos comerciales y ver qué se puede mejorar"
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
              />
            </div>

            <div className={s.formGroup}>
              <label className={s.formLabel}>Notas (opcional)</label>
              <textarea
                className={s.formInput}
                style={{ minHeight: 100, resize: 'vertical', fontFamily: 'inherit' }}
                placeholder="Contanos en qué te gustaría enfocarte o si hay algo específico que querés ver."
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
              />
            </div>
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Cómo es la sesión</div>
            <ul className={s.drawerList}>
              <li className={s.drawerListItem}><span className={s.drawerListDot} /> 60 minutos por Google Meet</li>
              <li className={s.drawerListItem}><span className={s.drawerListDot} /> Revisamos tu negocio e identificamos qué servicios de Aios pueden ayudarte</li>
              <li className={s.drawerListItem}><span className={s.drawerListDot} /> Sin compromiso de avanzar a un proyecto pago</li>
            </ul>
          </div>
        </div>

        <div className={s.drawerFoot}>
          <button type="button" className={s.btn} onClick={onClose}>Cancelar</button>
          <button
            type="button"
            className={`${s.btn} ${s.btnPrimary}`}
            disabled={!canSubmit}
            style={!canSubmit ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
            onClick={() => {
              if (!canSubmit) return;
              onSubmit({
                scheduledAt: new Date(scheduledAt).toISOString(),
                agenda: agenda.trim(),
                clientNotes: clientNotes.trim(),
              });
            }}
          >
            Confirmar
          </button>
        </div>
      </aside>
    </>
  );
}

function ResultsDrawer({
  consultation,
  onClose,
}: {
  consultation: FreeConsultation;
  onClose: () => void;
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

  const r = consultation.results!;
  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Resultados de la consultoría">
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>Resultados de la consultoría</h2>
            <div className={s.drawerSub}>
              {consultation.completedAt ? `Realizada el ${fmtScheduled(consultation.completedAt)}` : 'Sesión completada'}
            </div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Resumen</div>
            <p className={s.drawerSectionText}>{r.summary}</p>
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Hallazgos</div>
            <ul className={s.drawerList}>
              {r.findings.map((f, i) => (
                <li key={i} className={s.drawerListItem}>
                  <span className={s.drawerListDot} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Recomendaciones</div>
            {r.recommendations.map((rec, i) => (
              <div key={i} className={s.drawerRecCard}>
                <h3 className={s.drawerRecTitle}>
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{String(i + 1).padStart(2, '0')}</span>
                  {rec.title}
                </h3>
                <p className={s.drawerRecBody}>{rec.description}</p>
              </div>
            ))}
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Próximos pasos</div>
            <ul className={s.drawerList}>
              {r.nextSteps.map((n, i) => (
                <li key={i} className={s.drawerListItem}>
                  <span className={s.drawerListDot} />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.drawerFoot}>
          <button type="button" className={s.btnGhost}>Descargar PDF</button>
          <span className={s.muted}>{r.findings.length} hallazgos · {r.recommendations.length} recomendaciones</span>
        </div>
      </aside>
    </>
  );
}
