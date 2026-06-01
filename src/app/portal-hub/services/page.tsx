import Link from 'next/link';
import s from '../portal-hub.module.css';
import {
  getCurrentClient,
  getCurrentProjects,
} from '../_lib/current-client';
import { catalog, getCatalogItem } from '../_lib/catalog';
import { fmtDate, fmtMoney, SERVICE_LABEL } from '../../admin-hub/_lib/format';
import { defaultConsultations } from '../../admin-hub/_lib/mock-data';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';
import { MyConsultationCard } from './MyConsultationCard';

export default function ServicesPage() {
  const client = getCurrentClient();
  const projects = getCurrentProjects();
  const consultation = defaultConsultations[client.id] ?? {
    clientId: client.id,
    topic: 'Diagnóstico del negocio · qué servicios de Aios pueden ayudarte',
    status: 'unscheduled' as const,
  };

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Mis servicios</h1>
            <p className={s.pageSub}>
              {client.servicesContracted.length} servicios activos · {projects.length} proyectos asociados
            </p>
          </div>
          <div className={s.pageHeadActions}>
            <Link href="/portal-hub/catalog" className={s.btn}>+ Contratar otro</Link>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <MyConsultationCard clientId={client.id} initial={consultation} />
      </Reveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {client.servicesContracted.map((unit, i) => {
          const cat = getCatalogItem(unit);
          if (!cat) return null;
          const relProjects = projects.filter((p) => p.unit === unit);
          const activeProjects = relProjects.filter((p) => p.status !== 'shipped');

          return (
            <Reveal key={unit} variant="fadeUp" delay={(i + 2) as 2 | 3 | 4}>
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
                    <button className={s.btn}>Gestionar</button>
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
                                <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                              </svg>
                            </div>
                            <div className={s.myProjectMeta}>
                              <div className={s.myProjectName}>{p.name}</div>
                              <div className={s.myProjectSub}>
                                Entrega {fmtDate(p.dueAt)} · presupuesto {fmtMoney(p.budget)}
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
    </>
  );
}
