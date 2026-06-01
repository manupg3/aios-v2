'use client';

import { useEffect, useState } from 'react';
import s from '../admin-hub.module.css';
import type { Client, FreeConsultation, ConsultationResults } from '../_lib/types';

export function CompleteDrawer({
  client,
  consultation,
  onClose,
  onSubmit,
}: {
  client: Client;
  consultation: FreeConsultation;
  onClose: () => void;
  onSubmit: (results: ConsultationResults) => void;
}) {
  const [summary, setSummary] = useState(consultation.results?.summary ?? '');
  const [findings, setFindings] = useState<string[]>(consultation.results?.findings ?? ['']);
  const [recs, setRecs] = useState<{ title: string; description: string }[]>(
    consultation.results?.recommendations ?? [{ title: '', description: '' }],
  );
  const [nextSteps, setNextSteps] = useState<string[]>(consultation.results?.nextSteps ?? ['']);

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

  const canSubmit = summary.trim().length > 0
    && findings.some((f) => f.trim().length > 0)
    && recs.some((r) => r.title.trim().length > 0);

  const submit = () => {
    if (!canSubmit) return;
    onSubmit({
      summary: summary.trim(),
      findings: findings.map((f) => f.trim()).filter(Boolean),
      recommendations: recs
        .map((r) => ({ title: r.title.trim(), description: r.description.trim() }))
        .filter((r) => r.title.length > 0),
      nextSteps: nextSteps.map((n) => n.trim()).filter(Boolean),
    });
  };

  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label="Marcar como completada">
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>Cerrar consultoría</h2>
            <div className={s.drawerSub}>{client.name} · {consultation.topic}</div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Resumen ejecutivo</div>
            <textarea
              className={`${s.drawerInput} ${s.drawerInputArea}`}
              placeholder="2-3 oraciones que sinteticen la conclusión principal."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Hallazgos</div>
            <ListEditor
              values={findings}
              setValues={setFindings}
              placeholder="Ej. El 38% del tiempo se va en tareas manuales repetitivas"
            />
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Recomendaciones</div>
            <RecsEditor values={recs} setValues={setRecs} />
          </div>

          <div className={s.drawerSection}>
            <div className={s.drawerSectionLabel}>Próximos pasos</div>
            <ListEditor
              values={nextSteps}
              setValues={setNextSteps}
              placeholder="Ej. Validar hallazgos con el equipo de ops (1 semana)"
            />
          </div>
        </div>

        <div className={s.drawerFoot}>
          <button type="button" className={s.btn} onClick={onClose}>Cancelar</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className={s.muted} style={{ fontSize: 11, alignSelf: 'center' }}>
              {canSubmit ? 'Listo para guardar' : 'Completá resumen + 1 hallazgo + 1 recomendación'}
            </span>
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary}`}
              disabled={!canSubmit}
              style={!canSubmit ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
              onClick={submit}
            >
              Guardar y publicar
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

function ListEditor({
  values,
  setValues,
  placeholder,
}: {
  values: string[];
  setValues: (next: string[]) => void;
  placeholder: string;
}) {
  return (
    <div className={s.drawerListEditor}>
      {values.map((v, i) => (
        <div key={i} className={s.drawerListEditorRow}>
          <input
            className={s.drawerInput}
            value={v}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...values];
              next[i] = e.target.value;
              setValues(next);
            }}
          />
          {values.length > 1 && (
            <button
              type="button"
              onClick={() => setValues(values.filter((_, idx) => idx !== i))}
              aria-label="Quitar"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        className={s.drawerListEditorAdd}
        onClick={() => setValues([...values, ''])}
      >
        + Agregar
      </button>
    </div>
  );
}

function RecsEditor({
  values,
  setValues,
}: {
  values: { title: string; description: string }[];
  setValues: (next: { title: string; description: string }[]) => void;
}) {
  return (
    <div>
      {values.map((rec, i) => (
        <div key={i} className={s.drawerRecEditor}>
          <input
            className={s.drawerInput}
            placeholder="Título · qué proponés hacer"
            value={rec.title}
            onChange={(e) => {
              const next = [...values];
              next[i] = { ...next[i], title: e.target.value };
              setValues(next);
            }}
          />
          <textarea
            className={`${s.drawerInput} ${s.drawerInputArea}`}
            style={{ minHeight: 60 }}
            placeholder="Detalle: alcance, estimado, dependencias…"
            value={rec.description}
            onChange={(e) => {
              const next = [...values];
              next[i] = { ...next[i], description: e.target.value };
              setValues(next);
            }}
          />
          {values.length > 1 && (
            <button
              type="button"
              onClick={() => setValues(values.filter((_, idx) => idx !== i))}
              style={{
                marginTop: 6, padding: '4px 10px', fontSize: 11,
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text-3)', borderRadius: 4, cursor: 'pointer',
              }}
            >
              Quitar
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        className={s.drawerListEditorAdd}
        onClick={() => setValues([...values, { title: '', description: '' }])}
      >
        + Agregar recomendación
      </button>
    </div>
  );
}
