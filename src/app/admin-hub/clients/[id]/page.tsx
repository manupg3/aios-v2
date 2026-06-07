import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../../admin-hub.module.css';
import { getAdminClient, ACCOUNT_STATUS_LABEL } from '@/lib/db/admin-hub';
import { profileDisplayName } from '@/lib/db/types';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../../_lib/format';
import { StatusPill } from '../../_components/StatusPill';
import { DeleteClientButton } from './DeleteClientButton';

export const dynamic = 'force-dynamic';

export default async function ClientDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const client = await getAdminClient(id);
  if (!client) notFound();

  const { profile, projects, subscriptions, invoices } = client;
  const displayName = profileDisplayName(profile);
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const totalBudget = projects.reduce((total, project) => total + (project.budget ?? 0), 0);
  const totalSpent = projects.reduce((total, project) => total + (project.spent ?? 0), 0);
  const paidInvoices = invoices.filter((invoice) => invoice.status === 'paid');
  const openInvoices = invoices.filter((invoice) => invoice.status === 'sent' || invoice.status === 'overdue');
  const totalPaid = paidInvoices.reduce((total, invoice) => total + invoice.amount, 0);
  const totalOutstanding = openInvoices.reduce((total, invoice) => total + invoice.amount, 0);
  const activeSubscriptions = subscriptions.filter((subscription) => subscription.status === 'active');
  const services = Array.from(new Set([
    ...subscriptions.map((subscription) => subscription.unit),
    ...projects.map((project) => project.unit),
  ]));

  return (
    <>
      <div className={s.detailHead}>
        <div className={s.detailAvatar}>{initials || 'AI'}</div>
        <div className={s.detailHeadInfo}>
          <h1 className={s.detailTitle}>{displayName}</h1>
          <div className={s.detailMeta}>
            <span>{profile.industry ?? 'Sin rubro'}</span>
            <span className={s.detailMetaDot} />
            <StatusPill status={profile.account_status} />
            <span className={s.detailMetaDot} />
            <span>Alta {fmtDate(profile.created_at)}</span>
          </div>
        </div>
        <div className={s.pageHeadActions}>
          <Link href="/clients" className={s.btn}>Volver</Link>
          {profile.contact_email && (
            <Link href={`mailto:${profile.contact_email}`} className={`${s.btn} ${s.btnPrimary}`}>Contactar</Link>
          )}
          <DeleteClientButton id={profile.id} name={displayName} email={profile.contact_email} />
        </div>
      </div>

      <div className={s.detailStats}>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Suscripciones activas</div>
          <div className={s.statValue}>{activeSubscriptions.length}</div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Cobrado</div>
          <div className={s.statValue}>{fmtMoney(totalPaid)}</div>
        </div>
        <div className={s.statBlock}>
          <div className={s.statLabel}>Pendiente</div>
          <div className={s.statValue}>{totalOutstanding > 0 ? fmtMoney(totalOutstanding) : '—'}</div>
        </div>
      </div>

      <div className={s.detailGrid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Proyectos</h2>
                <span className={s.panelSub}>
                  {projects.length} totales · {projects.filter((project) => project.status !== 'shipped').length} activos
                </span>
              </div>
              <Link href={`/projects?client=${profile.id}`} className={s.btnGhost} style={{ fontSize: 12 }}>Ver todos →</Link>
            </div>
            <div className={s.panelBody}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Proyecto</th>
                    <th>Unidad</th>
                    <th>Estado</th>
                    <th className={s.tableNum}>Avance</th>
                    <th className={s.tableNum}>Presupuesto</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td>
                        <Link href={`/projects/${project.id}`} className={s.tableRowLink}>
                          {project.name}
                        </Link>
                      </td>
                      <td>{SERVICE_LABEL[project.unit] ?? project.unit}</td>
                      <td><StatusPill status={project.status} /></td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{project.progress}%</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>
                        {project.budget === null ? <span className={s.muted}>—</span> : fmtMoney(project.budget)}
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin proyectos todavía.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>Facturación</h2>
                <span className={s.panelSub}>{fmtMoney(totalPaid)} cobrados · {fmtMoney(totalOutstanding)} pendientes</span>
              </div>
              <Link href={`/billing?client=${profile.id}`} className={s.btnGhost} style={{ fontSize: 12 }}>Ver todas →</Link>
            </div>
            <div className={s.panelBody}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Factura</th>
                    <th>Concepto</th>
                    <th>Estado</th>
                    <th>Vencimiento</th>
                    <th className={s.tableNum}>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.number}</td>
                      <td className={s.muted}>{invoice.concept}</td>
                      <td><StatusPill status={invoice.status} /></td>
                      <td className={s.muted}>{fmtDate(invoice.due_at)}</td>
                      <td className={`${s.tableNum} ${s.numFont}`}>{fmtMoney(invoice.amount, invoice.currency)}</td>
                    </tr>
                  ))}
                  {invoices.length === 0 && <tr><td colSpan={5} className={s.empty}>Sin facturas registradas.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={s.panel}>
          <div className={s.panelHead}>
            <h2 className={s.panelTitle}>Datos del cliente</h2>
          </div>
          <div className={s.panelBodyPadded}>
            <div className={s.field}>
              <span className={s.fieldLabel}>Contacto principal</span>
              <span className={s.fieldValue}>
                {[profile.first_name, profile.last_name].filter(Boolean).join(' ') || '—'}
              </span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Email</span>
              <span className={s.fieldValue}>{profile.contact_email ?? '—'}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Empresa</span>
              <span className={s.fieldValue}>{profile.company_name ?? '—'}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Estado</span>
              <span className={s.fieldValue}>{ACCOUNT_STATUS_LABEL[profile.account_status]}</span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Servicios</span>
              <span className={s.fieldValue}>
                <div className={s.servicesList}>
                  {services.length === 0
                    ? <span className={s.muted}>—</span>
                    : services.map((unit) => <span key={unit} className={s.tag}>{SERVICE_LABEL[unit] ?? unit}</span>)}
                </div>
              </span>
            </div>
            <div className={s.field}>
              <span className={s.fieldLabel}>Presupuesto comprometido</span>
              <span className={s.fieldValue}>{fmtMoney(totalBudget)} <span className={s.muted}>· consumido {fmtMoney(totalSpent)}</span></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
