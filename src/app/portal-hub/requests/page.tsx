import s from '../portal-hub.module.css';
import { getMyServiceRequests } from '@/lib/db/portal';
import { SERVICE_LABEL, fmtDate } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';

export const dynamic = 'force-dynamic';

export default async function RequestsPage() {
  const requests = await getMyServiceRequests();
  const quotes = requests.filter((request) => request.type === 'quote').length;

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Solicitudes</h1>
          <p className={s.pageSub}>
            Presupuestos y suscripciones que pediste desde Catálogo Aios · {quotes} presupuestos
          </p>
        </div>
      </header>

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
                  <div>{SERVICE_LABEL[request.unit] ?? request.unit}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>
                    {request.type === 'quote' ? 'Presupuesto' : 'Suscripción'}
                  </div>
                </td>
                <td><StatusPill status={request.status} /></td>
                <td style={{ maxWidth: 320 }}>
                  <RequestText title="Necesidad" value={request.client_need ?? parseLegacyNeed(request.notes)} />
                  <RequestText title="Contexto" value={request.client_context ?? parseLegacyContext(request.notes)} />
                </td>
                <td style={{ maxWidth: 360 }}>
                  {request.quote_file_url && (
                    <a href={request.quote_file_url} className={s.tableRowLink} target="_blank" rel="noreferrer">
                      {request.quote_file_name ?? 'Ver presupuesto'}
                    </a>
                  )}
                  {request.admin_message && (
                    <p style={{ margin: request.quote_file_url ? '6px 0 0' : 0, color: 'var(--text-2)', lineHeight: 1.45 }}>
                      {request.admin_message}
                    </p>
                  )}
                  {request.meeting_url && (
                    <a href={request.meeting_url} className={s.tableRowLink} target="_blank" rel="noreferrer" style={{ display: 'block', marginTop: 6 }}>
                      Reunión{request.meeting_scheduled_at ? ` · ${fmtDate(request.meeting_scheduled_at)}` : ''}
                    </a>
                  )}
                  {!request.quote_file_url && !request.admin_message && !request.meeting_url && (
                    <span className={s.muted}>Pendiente de respuesta</span>
                  )}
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
    </>
  );
}

function RequestText({ title, value }: { title: string; value: string | null }) {
  if (!value) return null;
  return (
    <p style={{ margin: '0 0 6px', color: 'var(--text-2)', lineHeight: 1.45 }}>
      <strong style={{ color: 'var(--text)' }}>{title}: </strong>
      {value}
    </p>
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
