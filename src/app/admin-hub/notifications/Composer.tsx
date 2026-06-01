'use client';

import { useState } from 'react';
import s from '../admin-hub.module.css';
import type { Client } from '../_lib/types';

export function Composer({ clients }: { clients: Client[] }) {
  const [audience, setAudience] = useState<'all' | 'client'>('all');
  const [clientId, setClientId] = useState<string>('');
  const [channel, setChannel] = useState<'in_app' | 'email'>('in_app');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [schedule, setSchedule] = useState('');

  return (
    <div className={s.composer}>
      <div className={s.composerForm}>
        <div>
          <div className={s.composerLabel}>Destinatarios</div>
          <div className={s.composerRow} style={{ marginTop: 6 }}>
            <select
              className={s.composerSelect}
              value={audience}
              onChange={(e) => setAudience(e.target.value as 'all' | 'client')}
            >
              <option value="all">Todos los clientes activos</option>
              <option value="client">Cliente específico</option>
            </select>
            <select
              className={s.composerSelect}
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              disabled={audience === 'all'}
            >
              <option value="">Seleccionar cliente…</option>
              {clients.filter((c) => c.status === 'active').map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className={s.composerLabel}>Canal</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            <button
              type="button"
              className={`${s.filterChip} ${channel === 'in_app' ? s.filterChipActive : ''}`}
              onClick={() => setChannel('in_app')}
            >
              In-app
            </button>
            <button
              type="button"
              className={`${s.filterChip} ${channel === 'email' ? s.filterChipActive : ''}`}
              onClick={() => setChannel('email')}
            >
              Email
            </button>
          </div>
        </div>

        <div>
          <div className={s.composerLabel}>Título</div>
          <input
            className={s.composerInput}
            style={{ marginTop: 6 }}
            placeholder="Ej. Nuevo hito disponible para revisión"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <div className={s.composerLabel}>Mensaje</div>
          <textarea
            className={`${s.composerInput} ${s.composerTextarea}`}
            style={{ marginTop: 6 }}
            placeholder="Escribí el mensaje que verá el cliente en su portal o correo…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div>
          <div className={s.composerLabel}>Programar envío (opcional)</div>
          <input
            type="datetime-local"
            className={s.composerInput}
            style={{ marginTop: 6 }}
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
          />
        </div>

        <div className={s.composerActions}>
          <button type="button" className={s.btn}>Guardar borrador</button>
          <button
            type="button"
            className={`${s.btn} ${s.btnPrimary}`}
            onClick={() => alert('[mock] Envío real conectará con Supabase + el portal cliente')}
          >
            {schedule ? 'Programar' : 'Enviar ahora'}
          </button>
        </div>
      </div>

      <div className={s.composerPreview}>
        <span className={s.previewLabel}>Preview · vista del cliente</span>
        <div className={s.previewCard}>
          <div className={s.previewCardHead}>
            <span className={s.previewCardIcon} />
            <span className={s.previewCardTitle}>{title || 'Título de la notificación'}</span>
          </div>
          <p className={s.previewCardBody}>
            {body || 'El cuerpo del mensaje aparecerá acá. Mantenelo breve y accionable.'}
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-3)' }}>
          <div>
            <strong style={{ color: 'var(--text)' }}>Audiencia: </strong>
            {audience === 'all'
              ? `Todos los clientes activos (${clients.filter(c => c.status === 'active').length})`
              : clientId
                ? clients.find(c => c.id === clientId)?.name ?? 'Seleccionar cliente'
                : 'Sin seleccionar'}
          </div>
          <div>
            <strong style={{ color: 'var(--text)' }}>Canal: </strong>
            {channel === 'in_app' ? 'In-app (portal del cliente)' : 'Email'}
          </div>
          <div>
            <strong style={{ color: 'var(--text)' }}>Envío: </strong>
            {schedule ? `Programado · ${new Date(schedule).toLocaleString('es-AR')}` : 'Inmediato'}
          </div>
        </div>
      </div>
    </div>
  );
}
