import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../../portal-hub.module.css';
import { Reveal } from '../../_components/Reveal';
import { CASE_STUDIES, getCaseStudy, industryLabel, serviceLabel } from '../_data';

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return { title: 'Aios · Portal · Caso de éxito' };
  return { title: `Aios · ${c.title}` };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <Link
              href="/portal-hub/case-studies"
              className={s.btnGhost}
              style={{ fontSize: 12, marginBottom: 8, display: 'inline-block' }}
            >
              ← Volver a casos de éxito
            </Link>
            <h1 className={s.pageTitle}>{c.title}</h1>
            <p className={s.pageSub}>
              {industryLabel(c.industry)} · {serviceLabel(c.service)} · {c.timelineWeeks} semanas de implementación
            </p>
          </div>
        </header>
      </Reveal>

      <Reveal variant="fadeUp" delay={1}>
        <section
          className={s.kpiGrid}
          style={{ gridTemplateColumns: `repeat(${c.outcomes.length}, 1fr)` }}
        >
          {c.outcomes.map((o) => (
            <div key={o.label} className={s.kpiCard}>
              <span className={s.kpiLabel}>{o.label}</span>
              <span className={s.kpiValue}>{o.value}</span>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal variant="fadeUp" delay={2}>
        <div className={s.panel} style={{ marginBottom: 18 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>El problema</h2>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{c.problem}</p>
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={3}>
        <div className={s.panel} style={{ marginBottom: 18 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>La solución</h2>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, margin: '0 0 16px' }}>{c.solution}</p>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--text-3)',
                marginBottom: 8,
              }}
            >
              Qué hace la solución
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {c.capabilities.map((capability) => (
                <span
                  key={capability}
                  style={{
                    fontSize: 11.5,
                    padding: '4px 10px',
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    color: 'var(--text-2)',
                  }}
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal variant="fadeUp" delay={4}>
        <div className={s.panel}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>¿Reconocés tu caso?</h2>
              <span className={s.panelSub}>
                Si tu operación se parece a esta, podemos diseñar algo similar para vos.
              </span>
            </div>
            <Link href="/portal-hub/catalog" className={`${s.btn} ${s.btnPrimary}`}>
              Quiero algo así
            </Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}
