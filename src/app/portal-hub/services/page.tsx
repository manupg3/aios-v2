import Link from 'next/link';
import s from '../portal-hub.module.css';
import { getMySubscriptions, getMyProjects } from '@/lib/db/portal';
import { getCatalogItem } from '../_lib/catalog';
import { fmtDate, fmtMoney } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

export default async function ServicesPage() {
  const [subscriptions, projects] = await Promise.all([getMySubscriptions(), getMyProjects()]);
  const activeSubs = subscriptions.filter((sub) => sub.status === 'active');

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Mis servicios</h1>
            <p className={s.pageSub}>
              {activeSubs.length} servicios activos · {projects.length} proyectos asociados
            </p>
          </div>
          <div className={s.pageHeadActions}>
            <Link href="/catalog" className={s.btn}>+ Contratar otro</Link>
          </div>
        </header>
      </Reveal>

      {activeSubs.length === 0 ? (
        <Reveal variant="fadeUp" delay={1}>
          <div
            style={{
              border: '1px dashed var(--border)',
              borderRadius: 12,
              padding: '40px 20px',
              textAlign: 'center',
              color: 'var(--text-3)',
              background: 'var(--surface)',
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>
              Aún no contrataste servicios
            </div>
            <p style={{ fontSize: 13, maxWidth: 460, margin: '0 auto 16px' }}>
              Explorá el catálogo de Aios para ver qué podemos hacer con tu equipo.
            </p>
            <Link href="/catalog" className={`${s.btn} ${s.btnPrimary}`}>
              Ir al catálogo
            </Link>
          </div>
        </Reveal>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {activeSubs.map((sub, i) => {
            const cat = getCatalogItem(sub.unit);
            if (!cat) return null;
            const relProjects = projects.filter((p) => p.unit === sub.unit);
            const activeProjects = relProjects.filter((p) => p.status !== 'shipped');
            const isConsulting = sub.unit === 'consulting';

            if (isConsulting) {
              return (
                <Reveal key={sub.id} variant="fadeUp" delay={(i + 2) as 2 | 3 | 4}>
                  <div className={s.myServiceCard}>
                    <div className={s.myServiceHead}>
                      <div
                        className={s.myServiceIcon}
                        style={{ background: `linear-gradient(135deg, ${cat.accent} 0%, var(--purple) 100%)` }}
                      />
                      <div style={{ flex: 1 }}>
                        <h2 className={s.myServiceTitle}>{cat.title}</h2>
                        <p className={s.myServiceMeta}>
                          Call de 1 hora gratuita · Sin compromiso
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span className={s.consultationFreeTag}>Gratis</span>
                      </div>
                    </div>

                    <div className={s.myServiceBody}>
                      <p className={s.serviceCardBody}>
                        Agendá una llamada gratuita de una hora con nuestro equipo. Revisamos tu empresa, entendemos tus desafíos y te contamos en qué podemos ayudarte. Sin costo y sin compromiso.
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                        <a href="#" className={`${s.btn} ${s.btnPrimary}`}>
                          Agendar consultoría gratis
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal key={sub.id} variant="fadeUp" delay={(i + 2) as 2 | 3 | 4}>
                <div className={s.myServiceCard}>
                  <div className={s.myServiceHead}>
                    <div
                      className={s.myServiceIcon}
                      style={{ background: `linear-gradient(135deg, ${cat.accent} 0%, var(--purple) 100%)` }}
                    />
                    <div style={{ flex: 1 }}>
                      <h2 className={s.myServiceTitle}>{cat.title}</h2>
                      <p className={s.myServiceMeta}>
                        {cat.tagline} · {cat.cycle === 'monthly' ? 'Suscripción mensual' : 'Por proyecto'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <StatusPill status="active" />
                    </div>
                  </div>

                  <div className={s.myServiceBody}>
                    <p className={s.serviceCardBody}>{cat.description}</p>

                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500, marginBottom: 10 }}>
                        Proyectos activos ({activeProjects.length})
                      </div>
                      {activeProjects.length === 0 ? (
                        <div className={s.empty} style={{ padding: 20 }}>
                          Sin proyectos en curso para este servicio.
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {activeProjects.map((p) => (
                            <div key={p.id} className={s.myProjectRow}>
                              <div className={s.myProjectIcon}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                              </div>
                              <div className={s.myProjectMeta}>
                                <div className={s.myProjectName}>{p.name}</div>
                                <div className={s.myProjectSub}>
                                  {p.due_at ? `Entrega ${fmtDate(p.due_at)}` : 'Sin fecha de entrega'}
                                  {p.budget ? ` · presupuesto ${fmtMoney(Number(p.budget))}` : ''}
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
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      )}
    </>
  );
}
