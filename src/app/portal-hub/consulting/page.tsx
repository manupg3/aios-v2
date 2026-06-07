import s from '../portal-hub.module.css';
import { Reveal } from '../_components/Reveal';
import { BookConsultingDrawer } from './_components/BookConsultingDrawer';
import { getAvailableSlots, BOOKING_TZ } from '@/lib/db/bookings';
import { getMyProfile } from '@/lib/db/portal';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Aios · Portal · Consultoría gratuita' };

const DAYS_AHEAD = 14;

const STEPS = [
  {
    title: '1. Agendá la llamada',
    body: 'Elegí un horario que te quede cómodo. La conversación dura entre 45 y 60 minutos por videollamada.',
  },
  {
    title: '2. Contanos tu contexto',
    body: 'Antes de la call te pedimos 3-4 preguntas cortas para llegar preparados y aprovechar el tiempo.',
  },
  {
    title: '3. Salís con un plan claro',
    body: 'Te dejamos un resumen escrito con prioridades, próximos pasos y, si aplica, una propuesta sin compromiso.',
  },
];

const EXPECTATIONS = [
  'Diagnóstico técnico honesto de tu situación actual',
  'Identificación de 2-3 oportunidades concretas con IA o automatización',
  'Estimación de esfuerzo y orden de magnitud de inversión',
  'Sin pitch comercial: si no podemos ayudarte, te lo decimos',
];

export default async function ConsultingPage() {
  const now = new Date();
  const from = new Date(now);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() + 1);
  const to = new Date(from);
  to.setUTCDate(to.getUTCDate() + DAYS_AHEAD);

  const [slots, profile, supabase] = await Promise.all([
    getAvailableSlots(from, to, 60),
    getMyProfile(),
    createClient(),
  ]);
  const { data: { user } } = await supabase.auth.getUser();
  const clientEmail = user?.email ?? '';
  const clientName =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(' ').trim() ||
    profile?.company_name ||
    clientEmail.split('@')[0] ||
    'Tu cuenta';

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Consultoría gratuita</h1>
            <p className={s.pageSub}>
              Una hora con nuestro equipo técnico para revisar tu operación y decidir juntos por dónde empezar.
            </p>
          </div>
          <div className={s.pageHeadActions}>
            <BookConsultingDrawer
              slots={slots}
              tz={BOOKING_TZ}
              clientName={clientName}
              clientEmail={clientEmail}
            />
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <section className={s.kpiGrid} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>Duración</span>
            <span className={s.kpiValue}>45–60 min</span>
            <span className={s.kpiMeta}>Videollamada</span>
          </div>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>Costo</span>
            <span className={s.kpiValue}>USD 0</span>
            <span className={s.kpiMeta}>Sin tarjeta, sin compromiso</span>
          </div>
          <div className={s.kpiCard}>
            <span className={s.kpiLabel}>Resultado</span>
            <span className={s.kpiValue}>Resumen escrito</span>
            <span className={s.kpiMeta}>Te queda como referencia</span>
          </div>
        </section>
      </Reveal>

      <Reveal variant="fadeUp" delay={2}>
        <div className={s.panel} style={{ marginBottom: 18 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Cómo funciona</h2>
              <span className={s.panelSub}>Tres pasos, cero fricción</span>
            </div>
          </div>
          <div
            className={s.panelBodyPadded}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 16,
            }}
          >
            {STEPS.map((st) => (
              <div
                key={st.title}
                style={{
                  padding: 16,
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  background: 'var(--surface)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>
                  {st.title}
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.55, margin: 0 }}>
                  {st.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={3}>
        <div className={s.panel} style={{ marginBottom: 18 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Qué te llevás de la call</h2>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
              {EXPECTATIONS.map((e) => (
                <li
                  key={e}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontSize: 13.5,
                    color: 'var(--text-2)',
                    lineHeight: 1.5,
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: 'rgba(76, 183, 130, 0.15)',
                      color: 'var(--green, #4cb782)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={4}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>¿Listo para hablar?</h2>
              <span className={s.panelSub}>Reservá el horario que mejor te quede.</span>
            </div>
            <BookConsultingDrawer
              slots={slots}
              tz={BOOKING_TZ}
              clientName={clientName}
              clientEmail={clientEmail}
              triggerLabel="Agendar consultoría gratis"
            />
          </div>
        </div>
      </Reveal>
    </>
  );
}
