import s from '../admin-hub.module.css';
import { clients, defaultConsultations } from '../_lib/mock-data';
import { ConsultationsTable } from './ConsultationsTable';

export default function AdminConsultationsPage() {
  const active = clients.filter((c) => c.status !== 'churned');
  const initialCounts = {
    unscheduled: 0,
    scheduled: 0,
    completed: 0,
  };
  for (const c of active) {
    const cur = defaultConsultations[c.id];
    if (!cur) initialCounts.unscheduled++;
    else initialCounts[cur.status]++;
  }

  return (
    <>
      <header className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Consultorías</h1>
          <p className={s.pageSub}>
            Cada cliente que crea cuenta tiene una consultoría gratuita incluida.
            Acá las gestionás y cargás los resultados.
          </p>
        </div>
        <div className={s.pageHeadActions}>
          <button className={s.btn}>Exportar</button>
        </div>
      </header>

      <section className={s.kpiGrid}>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Clientes con cuenta</span>
          <span className={s.kpiValue}>{active.length}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>cada uno con su free</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Sin programar</span>
          <span className={s.kpiValue}>{initialCounts.unscheduled}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>seguimiento manual</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Programadas</span>
          <span className={s.kpiValue}>{initialCounts.scheduled}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>próximas en agenda</span>
        </div>
        <div className={s.kpiCard}>
          <span className={s.kpiLabel}>Completadas</span>
          <span className={s.kpiValue}>{initialCounts.completed}</span>
          <span className={`${s.kpiDelta} ${s.kpiDeltaUp}`}>con resultados publicados</span>
        </div>
      </section>

      <ConsultationsTable clients={active} />
    </>
  );
}
