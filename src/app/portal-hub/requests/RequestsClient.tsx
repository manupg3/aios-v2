'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import type { ServiceRequest } from '@/lib/db/admin-hub';
import s from '../portal-hub.module.css';
import { fmtDate } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';

type DrawerKind = 'sent' | 'response';

export function RequestsClient({
  requests,
  serviceLabels,
}: {
  requests: ServiceRequest[];
  serviceLabels: Record<string, string>;
}) {
  const searchParams = useSearchParams();
  const [manualDrawer, setManualDrawer] = useState<{ kind: DrawerKind; request: ServiceRequest } | null>(null);
  const [dismissedDeepLink, setDismissedDeepLink] = useState<string | null>(null);

  const deepLinkRequestId = searchParams.get('request');
  const deepLinkView = searchParams.get('view');
  const deepLinkRequest =
    deepLinkRequestId && deepLinkView === 'response' && dismissedDeepLink !== deepLinkRequestId
      ? requests.find((item) => item.id === deepLinkRequestId)
      : null;

  const drawer = manualDrawer ?? (deepLinkRequest ? { kind: 'response' as const, request: deepLinkRequest } : null);

  const closeDrawer = () => {
    setManualDrawer(null);
    if (deepLinkRequestId) setDismissedDeepLink(deepLinkRequestId);
  };

  return (
    <>
      <div className={s.panel}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Solicitud</th>
              <th>Estado</th>
              <th>Detalle enviado</th>
              <th>Respuesta Aios</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>
                  <div>{serviceLabels[request.unit] ?? request.unit}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                    {request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}
                  </div>
                </td>
                <td><StatusPill status={request.status} /></td>
                <td>
                  <button type="button" className={s.btnGhost} onClick={() => setManualDrawer({ kind: 'sent', request })}>
                    Ver detalle
                  </button>
                </td>
                <td>
                  <button type="button" className={s.btnGhost} onClick={() => setManualDrawer({ kind: 'response', request })}>
                    {hasResponse(request) ? 'Ver respuesta' : 'Pendiente'}
                  </button>
                </td>
                <td className={s.muted}>{fmtDate(request.created_at)}</td>
              </tr>
            ))}
            {requests.length === 0 && (
              <tr>
                <td colSpan={5} className={s.empty}>
                  Todavía no enviaste solicitudes. Pedí un presupuesto desde Catálogo Aios.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {drawer && (
        <RequestDrawer
          kind={drawer.kind}
          request={drawer.request}
          serviceLabel={serviceLabels[drawer.request.unit] ?? drawer.request.unit}
          onClose={closeDrawer}
        />
      )}
    </>
  );
}

function RequestDrawer({
  kind,
  request,
  serviceLabel,
  onClose,
}: {
  kind: DrawerKind;
  request: ServiceRequest;
  serviceLabel: string;
  onClose: () => void;
}) {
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

  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside className={s.drawerPanel} role="dialog" aria-modal="true" aria-label={kind === 'sent' ? 'Detalle enviado' : 'Respuesta Aios'}>
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>{kind === 'sent' ? 'Detalle enviado' : 'Respuesta Aios'}</h2>
            <div className={s.drawerSub}>{serviceLabel} · {request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}</div>
          </div>
          <button type="button" className={s.drawerClose} onClick={onClose} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          {kind === 'sent' ? (
            <div className={s.drawerSection}>
              <div className={s.drawerSectionLabel}>Información que enviaste</div>
              <Detail label="Servicio" value={serviceLabel} />
              <Detail label="Tipo" value={request.type === 'quote' ? 'Presupuesto' : 'Suscripción'} />
              <Detail label="Estado" value={<StatusPill status={request.status} />} />
              <Detail label="Necesidad" value={request.client_need ?? parseLegacyNeed(request.notes) ?? '—'} />
              <Detail label="Contexto" value={request.client_context ?? parseLegacyContext(request.notes) ?? '—'} />
              <Detail label="Fecha" value={fmtDate(request.created_at)} />
            </div>
          ) : (
            <div className={s.drawerSection}>
              <div className={s.drawerSectionLabel}>Seguimiento de Aios</div>
              {request.quote_file_url && (
                <Detail
                  label="Presupuesto"
                  value={<a href={request.quote_file_url} target="_blank" rel="noreferrer" className={s.tableRowLink}>{request.quote_file_name ?? 'Ver presupuesto'}</a>}
                />
              )}
              {request.admin_message && <Detail label="Mensaje" value={request.admin_message} />}
              {request.meeting_url && (
                <Detail
                  label="Reunión"
                  value={<a href={request.meeting_url} target="_blank" rel="noreferrer" className={s.tableRowLink}>{request.meeting_scheduled_at ? fmtDate(request.meeting_scheduled_at) : 'Abrir link'}</a>}
                />
              )}
              {!hasResponse(request) && (
                <p className={s.drawerSectionText}>Todavía no hay respuesta del equipo Aios.</p>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function Detail({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={s.requestDetailRow}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function hasResponse(request: ServiceRequest) {
  return !!request.quote_file_url || !!request.admin_message || !!request.meeting_url;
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
