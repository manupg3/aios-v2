import Link from 'next/link';
import s from './portal-hub.module.css';
import {
  getCurrentClient,
  getCurrentProjects,
  getCurrentInvoices,
} from './_lib/current-client';
import { getCatalogItem } from './_lib/catalog';
import { fmtMoney, fmtDate, SERVICE_LABEL } from '../admin-hub/_lib/format';
import { defaultConsultations } from '../admin-hub/_lib/mock-data';
import { StatusPill } from './_components/StatusPill';
import { Reveal } from './_components/Reveal';
import { MyConsultationCard } from './services/MyConsultationCard';

export default function PortalDashboard() {
  const client = getCurrentClient();
  const projects = getCurrentProjects();
  const invoices = getCurrentInvoices();
  const activeProjects = projects.filter((p) => p.status !== 'shipped');
  const pendingInvoices = invoices.filter((i) => i.status === 'sent' || i.status === 'overdue');
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((a, i) => a + i.amount, 0);
  const nextInvoice = invoices
    .filter(i => i.status === 'sent')
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime())[0];

  const firstName = client.contactName.split(' ')[0];

  const consultation = defaultConsultations[client.id] ?? {
    clientId: client.id,
    topic: 'Diagnóstico del negocio · qué servicios de Aios pueden ayudarte',
    status: 'unscheduled' as const,
  };

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <section className={s.heroCard}>
          <div className={s.heroCardContent}>
            <span className={s.heroEyebrow}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }} />
              Cuenta activa
            </span>
            <h1 className={s.heroTitle}>Hola {firstName} 👋</h1>
            <p className={s.heroSub}>
              Tenés <strong>{activeProjects.length} proyectos en curso</strong> y{' '}
              {pendingInvoices.length > 0
                ? <>una factura por <strong>{fmtMoney(pendingInvoices.reduce((a, i) => a + i.amount, 0))}</strong> próxima a vencer.</>
                : <>tus pagos están al día.</>}
            </p>
            <div className={s.heroActions}>
              <Link href="/portal-hub/services" className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}>
                Ver mis servicios
              </Link>
              <Link href="/portal-hub/catalog" className={`${s.btn} ${s.btnLg}`}>
                Explorar más
              </Link>
            </div>
          </div>

          <aside className={s.heroAside}>
            <Link href="/portal-hub/referrals" className={s.heroPromo}>
              <span
                className={s.heroPromoIcon}
                style={{ background: 'linear-gradient(135deg, #4cb782 0%, #5e6ad2 100%)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12"/>
                  <rect x="2" y="7" width="20" height="5"/>
                  <line x1="12" y1="22" x2="12" y2="7"/>
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                </svg>
              </span>
              <div className={s.heroPromoBody}>
                <span className={s.heroPromoTitle}>
                  Referidos
                  <span className={s.tag} style={{ background: 'rgba(76, 183, 130, 0.15)', color: '#4cb782' }}>10%</span>
                </span>
                <span className={s.heroPromoSub}>Sumá créditos invitando a otros clientes</span>
              </div>
              <svg className={s.heroPromoArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </Link>

            <Link href="/portal-hub/partners" className={s.heroPromo}>
              <span
                className={s.heroPromoIcon}
                style={{ background: 'linear-gradient(135deg, #9b7ae0 0%, #5e6ad2 100%)' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 17a4 4 0 0 1-4-4V9.5a2.5 2.5 0 0 1 5 0V14"/>
                  <path d="M13 7a4 4 0 0 1 4 4v4.5a2.5 2.5 0 0 1-5 0V10"/>
                  <path d="M3 12h2"/><path d="M19 12h2"/>
                </svg>
              </span>
              <div className={s.heroPromoBody}>
                <span className={s.heroPromoTitle}>Partners</span>
                <span className={s.heroPromoSub}>Programa para agencias y consultoras aliadas</span>
              </div>
              <svg className={s.heroPromoArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </Link>
          </aside>
        </section>
      </Reveal>

      <section className={s.kpiGrid}>
        {[
          { label: 'Servicios activos', value: String(client.servicesContracted.length), meta: 'Contratados con Aios' },
          { label: 'Proyectos en curso', value: String(activeProjects.length), meta: `${projects.filter(p => p.status === 'shipped').length} entregados` },
          { label: 'Inversión total', value: fmtMoney(totalPaid), meta: 'Histórico pagado' },
          { label: 'Próxima factura', value: nextInvoice ? fmtMoney(nextInvoice.amount) : 'Al día', meta: nextInvoice ? `Vence ${fmtDate(nextInvoice.dueAt)}` : 'Sin pendientes' },
        ].map((k, i) => (
          <Reveal key={k.label} variant="fadeUp" delay={(i + 1) as 1 | 2 | 3 | 4}>
            <div className={s.kpiCard}>
              <span className={s.kpiLabel}>{k.label}</span>
              <span className={s.kpiValue}>{k.value}</span>
              <span className={s.kpiMeta}>{k.meta}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal variant="fadeUp" delay={5}>
        <MyConsultationCard clientId={client.id} initial={consultation} />
      </Reveal>

      <Reveal variant="fadeUp" delay={6}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <h2 style={{ fontSize: 15, margin: 0, fontWeight: 600 }}>Mis servicios contratados</h2>
              <p style={{ fontSize: 12, color: 'var(--text-3)', margin: '2px 0 0' }}>
                {client.servicesContracted.length} activos
              </p>
            </div>
            <Link href="/portal-hub/services" className={s.btnGhost} style={{ fontSize: 12 }}>Ver detalle →</Link>
          </div>
          <div className={s.cardGrid}>
            {client.servicesContracted.map((unit, i) => {
              const cat = getCatalogItem(unit);
              if (!cat) return null;
              const relProjects = projects.filter(p => p.unit === unit);
              return (
                <Reveal key={unit} variant="scaleIn" delay={(6 + Math.min(i, 2)) as 6 | 7 | 8}>
                  <Link href="/portal-hub/services" className={s.serviceCard}>
                    <span className={s.serviceCardBadge}>Activo</span>
                    <div className={s.serviceCardHead}>
                      <div
                        className={s.serviceCardIcon}
                        style={{ background: `linear-gradient(135deg, ${cat.accent} 0%, var(--purple) 100%)` }}
                      />
                      <div>
                        <h3 className={s.serviceCardName}>{cat.title}</h3>
                        <p className={s.serviceCardTagline}>{cat.tagline}</p>
                      </div>
                    </div>
                    <p className={s.serviceCardBody}>
                      {relProjects.length} {relProjects.length === 1 ? 'proyecto activo' : 'proyectos activos'}
                    </p>
                    <div className={s.serviceCardFoot}>
                      <span className={s.muted} style={{ fontSize: 11 }}>
                        {cat.cycle === 'monthly' ? 'Plan mensual' : 'Por proyecto'}
                      </span>
                      <span className={s.linkText} style={{ fontSize: 12 }}>Ver →</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={7}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Avance de proyectos</h2>
              <span className={s.panelSub}>Estado actual de tus desarrollos</span>
            </div>
            <Link href="/portal-hub/services" className={s.btnGhost} style={{ fontSize: 12 }}>Ver todos →</Link>
          </div>
          <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
            {projects.map((p) => (
              <div key={p.id} className={s.myProjectRow}>
                <div className={s.myProjectIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                </div>
                <div className={s.myProjectMeta}>
                  <div className={s.myProjectName}>{p.name}</div>
                  <div className={s.myProjectSub}>
                    {SERVICE_LABEL[p.unit]} · entrega {fmtDate(p.dueAt)}
                  </div>
                  <div className={s.progress} style={{ marginTop: 8 }}>
                    <div
                      className={`${s.progressFill} ${
                        p.health === 'on_track' ? s.progressFillGreen :
                        p.health === 'at_risk' ? s.progressFillAmber : s.progressFillRed
                      }`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <span className={s.numFont} style={{ fontSize: 13, fontWeight: 600 }}>{p.progress}%</span>
                  <StatusPill status={p.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
