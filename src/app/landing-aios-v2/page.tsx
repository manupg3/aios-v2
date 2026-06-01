'use client';

/**
 * Landing AIOS v2 — Linear-style dark theme, agency positioning.
 *
 * Five numbered sections (Diagnóstico / Plan / Construcción /
 * Lanzamiento / Medición) with a visual mock under each. Copy is in
 * Spanish, written for non-technical business buyers — every section
 * leads with the outcome (less time, lower cost, more revenue) and
 * leaves the technical detail underneath.
 */

import Link from 'next/link';
import s from './landing-aios-v2.module.css';

export default function LandingAiosV2Page() {
  return (
    <>
      <Hero />
      <Trust />
      <Pillars />
      <Sections />
      <CTA />
    </>
  );
}

/* ─── HERO ─────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.heroBg} aria-hidden="true" />
      <div className={s.container}>
        <div className={s.heroGrid}>
          <div>
            <h1 className={s.heroTitle}>
              Tu equipo de producto y desarrollo
            </h1>
          </div>
          <div>
            <p className={s.heroSub}>
              Construimos software que ahorra horas, reduce errores y abre nuevos ingresos. Web, mobile, automatizaciones e IA — diseñado a la medida de tu operación.
            </p>
            <div className={s.heroNote}>
              <span className={s.heroNoteDot} aria-hidden="true" />
              <span>Nuevo en 2026 — Equipos con IA</span>
              <a href="#servicios" className={s.heroNoteLink}>Ver →</a>
            </div>
          </div>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}

/* Big mock under the hero — a "project workspace" with sidebar, list and detail panel */
function HeroShowcase() {
  return (
    <div className={s.heroShowcase}>
      <div className={s.heroShowcaseGrid}>
        {/* sidebar */}
        <aside style={sideStyle}>
          <div style={sideBrand}>
            <span style={sideBrandMark} />
            Estudio Aios
            <span style={sideChev}>▾</span>
          </div>
          <SideItem label="Inbox" badge="3" />
          <SideItem label="Mis tareas" />
          <SideItem label="Revisiones" />
          <SideItem label="Pulso semanal" active />
          <div style={sideHeading}>Proyectos</div>
          <SideItem label="App de reservas — Hotel" dot="#5e6ad2" />
          <SideItem label="ERP interno — Logística" dot="#4cb782" />
          <SideItem label="Landing + e-commerce" dot="#f2994a" />
          <SideItem label="Bot WhatsApp soporte" dot="#eb5757" />
          <div style={sideHeading}>Vistas</div>
          <SideItem label="Roadmap Q3" />
          <SideItem label="Cierre mensual" />
        </aside>

        {/* main panel */}
        <div style={mainStyle}>
          <div style={mainHeadRow}>
            <span style={mainTitle}>Roadmap del trimestre</span>
            <span style={mainCount}>14 entregas</span>
          </div>

          <div style={listStyle}>
            {ENTRIES.map((e) => (
              <div key={e.id} style={rowStyle}>
                <span style={rowStatus(e.status)} />
                <span style={rowId}>{e.id}</span>
                <span style={rowName}>{e.name}</span>
                <span style={rowChips}>
                  {e.tags.map((tag) => (
                    <span key={tag} style={rowChip}>{tag}</span>
                  ))}
                </span>
                <span style={rowDate}>{e.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* right panel */}
        <aside style={rightStyle}>
          <div style={rightHead}>
            <span style={rightCrumb}>OPS-208</span>
          </div>
          <div style={rightKvRow}>
            <span style={kvLabel}>Estado</span>
            <span style={kvValueAccent}>● En curso</span>
          </div>
          <div style={rightKvRow}>
            <span style={kvLabel}>Prioridad</span>
            <span style={kvValue}>Alta</span>
          </div>
          <div style={rightKvRow}>
            <span style={kvLabel}>Líder</span>
            <span style={kvValue}>
              <span style={avatar('#5e6ad2')}>r</span>
              romina
            </span>
          </div>
          <div style={rightKvRow}>
            <span style={kvLabel}>Fecha objetivo</span>
            <span style={kvValue}>27 jun · 4 sem</span>
          </div>
          <div style={rightKvRow}>
            <span style={kvLabel}>Cliente</span>
            <span style={kvValue}>Hotel Costa</span>
          </div>
          <div style={rightDivider} />
          <div style={rightImpactLbl}>Impacto estimado</div>
          <div style={rightImpactRow}>
            <span style={impactKpi}>–62%</span>
            <span style={impactKpiLbl}>tiempo en check-in</span>
          </div>
          <div style={rightImpactRow}>
            <span style={impactKpi}>+18%</span>
            <span style={impactKpiLbl}>upsell de habitaciones</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

const ENTRIES = [
  { id: 'OPS-208', name: 'App de reservas con check-in self-service',  status: 'progress', tags: ['Mobile', 'Hotel'],     date: '27 jun' },
  { id: 'OPS-211', name: 'Integración Mercado Pago + facturación AFIP', status: 'progress', tags: ['Backend', 'Pagos'],   date: '4 jul'  },
  { id: 'OPS-214', name: 'Dashboard de ocupación en tiempo real',       status: 'review',   tags: ['Dashboard'],          date: '11 jul' },
  { id: 'OPS-217', name: 'Bot WhatsApp para soporte L1',                status: 'review',   tags: ['IA', 'WhatsApp'],     date: '18 jul' },
  { id: 'OPS-219', name: 'Automatización del cierre contable mensual', status: 'todo',     tags: ['ERP', 'Finanzas'],    date: '25 jul' },
  { id: 'OPS-221', name: 'Landing + checkout para nueva línea',         status: 'todo',     tags: ['Web', 'Marketing'],   date: '1 ago'  },
  { id: 'OPS-223', name: 'Migración del CRM viejo a HubSpot',           status: 'todo',     tags: ['CRM'],                date: '8 ago'  },
];

/* ─── Hero showcase inline styles ─────────────────────────────── */
const sideStyle: React.CSSProperties = { padding: '20px 14px', borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 2, background: '#0c0d10' };
const sideBrand: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', marginBottom: 10, fontSize: 13.5, color: '#f7f8f8', fontWeight: 500 };
const sideBrandMark: React.CSSProperties = { width: 18, height: 18, borderRadius: 6, background: 'linear-gradient(135deg, #c9c9d3 0%, #6c6d80 100%)' };
const sideChev: React.CSSProperties = { color: '#6f7689', marginLeft: 'auto', fontSize: 10 };
const sideHeading: React.CSSProperties = { padding: '14px 10px 6px', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: '#6f7689', letterSpacing: '0.08em', textTransform: 'uppercase' };

function SideItem({ label, badge, active, dot }: { label: string; badge?: string; active?: boolean; dot?: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '7px 10px',
      borderRadius: 6,
      background: active ? 'rgba(255,255,255,0.05)' : 'transparent',
      color: active ? '#f7f8f8' : '#b4bcd0',
      fontSize: 13,
      cursor: 'default',
    }}>
      {dot
        ? <span style={{ width: 8, height: 8, borderRadius: 999, background: dot, flexShrink: 0 }} />
        : <span style={{ width: 14, height: 14, borderRadius: 4, border: '1px solid rgba(255,255,255,0.12)', flexShrink: 0 }} />}
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
      {badge && (
        <span style={{ marginLeft: 'auto', padding: '1px 7px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#b4bcd0', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}>{badge}</span>
      )}
    </div>
  );
}

const mainStyle: React.CSSProperties = { padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 };
const mainHeadRow: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' };
const mainTitle: React.CSSProperties = { fontSize: 15, fontWeight: 500, color: '#f7f8f8' };
const mainCount: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#6f7689' };

const listStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 2 };
const rowStyle: React.CSSProperties = { display: 'grid', gridTemplateColumns: '14px 80px 1fr auto auto', alignItems: 'center', gap: 12, padding: '10px 8px', borderRadius: 6, fontSize: 13, color: '#f7f8f8' };
const rowStatus = (status: string): React.CSSProperties => ({
  width: 12, height: 12, borderRadius: 999,
  background:
    status === 'progress' ? 'rgba(242,153,74,0.18)' :
    status === 'review'   ? 'rgba(94,106,210,0.20)' :
                            'rgba(255,255,255,0.06)',
  border: '1.5px solid ' +
    (status === 'progress' ? '#f2994a' :
     status === 'review'   ? '#5e6ad2' :
                             'rgba(255,255,255,0.18)'),
});
const rowId: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#6f7689' };
const rowName: React.CSSProperties = { color: '#f7f8f8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };
const rowChips: React.CSSProperties = { display: 'inline-flex', gap: 6 };
const rowChip: React.CSSProperties = { padding: '2px 8px', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 999, fontSize: 10.5, fontFamily: 'JetBrains Mono, monospace', color: '#b4bcd0' };
const rowDate: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#6f7689' };

const rightStyle: React.CSSProperties = { padding: '20px 22px', borderLeft: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 14, background: '#0c0d10' };
const rightHead: React.CSSProperties = { paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' };
const rightCrumb: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#b4bcd0' };
const rightKvRow: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: 12.5 };
const kvLabel: React.CSSProperties = { color: '#6f7689' };
const kvValue: React.CSSProperties = { color: '#f7f8f8', display: 'inline-flex', alignItems: 'center', gap: 6 };
const kvValueAccent: React.CSSProperties = { color: '#f2994a' };
const avatar = (bg: string): React.CSSProperties => ({
  width: 18, height: 18, borderRadius: 999, background: bg, color: '#fff',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
});
const rightDivider: React.CSSProperties = { height: 1, background: 'rgba(255,255,255,0.06)', margin: '6px 0' };
const rightImpactLbl: React.CSSProperties = { fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#6f7689', letterSpacing: '0.08em', textTransform: 'uppercase' };
const rightImpactRow: React.CSSProperties = { display: 'flex', alignItems: 'baseline', gap: 8 };
const impactKpi: React.CSSProperties = { fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', color: '#f7f8f8' };
const impactKpiLbl: React.CSSProperties = { fontSize: 12, color: '#6f7689' };

/* ─── TRUST STRIP ──────────────────────────────────────────────── */
function Trust() {
  const items = ['Hotel Costa', 'Logística MX', 'Banco Río', 'Studio 1820', 'Retail Sur'];
  return (
    <section className={s.trust}>
      <div className={s.container}>
        <p className={s.trustLabel}>Empresas que ya operan con software hecho por nosotros</p>
        <div className={s.trustGrid}>
          {items.map((i) => (<span key={i} className={s.trustItem}>{i}</span>))}
        </div>
      </div>
    </section>
  );
}

/* ─── PILLARS HEADER ───────────────────────────────────────────── */
function Pillars() {
  return (
    <section className={s.pillars} id="proceso">
      <div className={s.container}>
        <p className={s.pillarsKicker}>Cómo trabajamos</p>
        <h2 className={s.pillarsTitle}>
          Cinco pasos para pasar de problema a software en producción.
        </h2>
        <p className={s.pillarsSub}>
          No vendemos horas, vendemos resultados. Cada fase tiene entregables claros, presupuesto cerrado y métricas de impacto que vas a poder mostrarle a tu directorio.
        </p>
      </div>
    </section>
  );
}

/* ─── NUMBERED SECTIONS — 5 stages ─────────────────────────────── */
function Sections() {
  return (
    <section className={s.section} id="servicios">
      <div className={s.container}>
        <NumberedSection
          num="1.0"
          name="Diagnóstico"
          title="Empezamos por entender tu negocio."
          body="Antes de tocar código, mapeamos tus procesos, dónde se pierde tiempo y dónde el software mueve la aguja. Salís con un diagnóstico concreto, no con una propuesta llena de jerga técnica."
          mock={<DiscoveryMock />}
        />
        <NumberedSection
          num="2.0"
          name="Roadmap"
          title="Plan con tiempos cerrados y precio claro."
          body="Sabés exactamente qué vamos a entregar, cuándo y cuánto cuesta. Fases cortas (4–6 semanas) para validar antes de invertir más. Sin sorpresas en la factura."
          mock={<PlanMock />}
        />
        <NumberedSection
          num="3.0"
          name="Construcción"
          title="Todo lo que necesita un negocio moderno."
          body="Sitios web, e-commerce, apps móviles, sistemas internos, automatizaciones, integraciones con tu CRM o ERP, e IA cuando suma. Un solo equipo, un solo contacto, una sola factura."
          mock={<BuildMock />}
        />
        <NumberedSection
          num="4.0"
          name="Lanzamiento"
          title="Pasar a producción sin sobresaltos."
          body="Despliegue, monitoreo y capacitación de tu equipo. La transición es nuestra responsabilidad — vos ves resultados desde el primer día, no semanas después."
          mock={<LaunchMock />}
        />
        <NumberedSection
          num="5.0"
          name="Medición"
          title="Te mostramos el ROI, no features."
          body="Horas ahorradas, errores evitados, ventas extra. Cada mes recibís un reporte con el impacto real en tu negocio, en lenguaje de gerencia — no de developer."
          mock={<MeasureMock />}
        />
      </div>
    </section>
  );
}

function NumberedSection({ num, name, title, body, mock }: { num: string; name: string; title: string; body: string; mock: React.ReactNode }) {
  return (
    <div className={s.numberedSection}>
      <h3 className={s.numberedTitle}>{title}</h3>
      <div className={s.numberedBody}>
        <p className={s.numberedSub}>{body}</p>
        <a href="#contacto" className={s.numberedMeta}>
          <span className={s.numberedMetaNum}>{num}</span>
          <span className={s.numberedMetaName}>{name}</span>
          <span className={s.numberedMetaArrow} aria-hidden="true">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </a>
      </div>
      <div style={{ gridColumn: '1 / -1' }}>{mock}</div>
    </div>
  );
}

/* ─── 1.0 Discovery mock ──────────────────────────────────────── */
function DiscoveryMock() {
  return (
    <div className={s.mockCard}>
      <div className={s.mockHead}>
        <div className={s.mockHeadL}>
          <span className={s.mockHeadDots}>
            <span className={s.mockHeadDot} /><span className={s.mockHeadDot} /><span className={s.mockHeadDot} />
          </span>
          <span className={s.mockHeadTitle}>Diagnóstico · Hotel Costa</span>
        </div>
        <span className={s.mockHeadCrumb}>06 hallazgos · 12 procesos mapeados</span>
      </div>
      <div className={s.discMock}>
        <div className={s.discGrid}>
          <div>
            <p className={s.discBlockTitle}>Hallazgos</p>
            <ul className={s.discList}>
              <li className={`${s.discItem} ${s.discItemDone}`}>
                <span className={s.discCheck}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                Check-in promedio: 12 min por huésped
                <span className={`${s.discChip} ${s.discChipAlert}`}>−62%</span>
              </li>
              <li className={`${s.discItem} ${s.discItemDone}`}>
                <span className={s.discCheck}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                Reservas duplicadas entre Booking y CRM
                <span className={`${s.discChip} ${s.discChipAlert}`}>fricción</span>
              </li>
              <li className={`${s.discItem} ${s.discItemDone}`}>
                <span className={s.discCheck}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                Sin upsell durante la estadía
                <span className={`${s.discChip} ${s.discChipOk}`}>+18% potencial</span>
              </li>
              <li className={s.discItem}>
                <span className={s.discCheck}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                Facturación manual al check-out
                <span className={s.discChip}>4h/día</span>
              </li>
            </ul>
          </div>
          <div>
            <p className={s.discBlockTitle}>Mapa del proceso actual</p>
            <div className={s.discFlow}>
              <div className={s.discFlowRow}>
                <span className={s.discFlowNode}>Booking</span>
                <span className={s.discFlowArr}>→</span>
                <span className={`${s.discFlowNode} ${s.discFlowHot}`}>email manual</span>
                <span className={s.discFlowArr}>→</span>
                <span className={s.discFlowNode}>CRM</span>
              </div>
              <div className={s.discFlowRow}>
                <span className={s.discFlowNode}>CRM</span>
                <span className={s.discFlowArr}>→</span>
                <span className={`${s.discFlowNode} ${s.discFlowHot}`}>papel</span>
                <span className={s.discFlowArr}>→</span>
                <span className={s.discFlowNode}>recepción</span>
              </div>
              <div className={s.discFlowRow}>
                <span className={s.discFlowNode}>check-in</span>
                <span className={s.discFlowArr}>→</span>
                <span className={`${s.discFlowNode} ${s.discFlowHot}`}>Excel</span>
                <span className={s.discFlowArr}>→</span>
                <span className={s.discFlowNode}>contabilidad</span>
              </div>
              <div className={s.discFlowRow}>
                <span className={s.discFlowNode}>check-out</span>
                <span className={s.discFlowArr}>→</span>
                <span className={`${s.discFlowNode} ${s.discFlowHot}`}>factura manual</span>
                <span className={s.discFlowArr}>→</span>
                <span className={s.discFlowNode}>AFIP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 2.0 Plan mock — gantt ───────────────────────────────────── */
function PlanMock() {
  const rows = [
    { name: 'Discovery + entrevistas',      owner: 'romina', col: 1, span: 1, kind: 'done'   },
    { name: 'Diseño UX + UI',                owner: 'lucas',  col: 1, span: 2, kind: 'done'   },
    { name: 'Mobile · check-in self-service',owner: 'pablo',  col: 2, span: 3, kind: 'accent' },
    { name: 'Backend · reservas + pagos',    owner: 'sofi',   col: 2, span: 3, kind: 'accent' },
    { name: 'Integraciones Booking + AFIP',  owner: 'martín', col: 4, span: 2, kind: 'normal' },
    { name: 'Dashboard interno',             owner: 'romina', col: 5, span: 2, kind: 'normal' },
    { name: 'QA + capacitación al equipo',   owner: 'lucas',  col: 6, span: 2, kind: 'normal' },
    { name: 'Soft launch + ajustes',         owner: 'pablo',  col: 7, span: 2, kind: 'normal' },
  ];

  return (
    <div className={s.mockCard}>
      <div className={s.mockHead}>
        <div className={s.mockHeadL}>
          <span className={s.mockHeadDots}>
            <span className={s.mockHeadDot} /><span className={s.mockHeadDot} /><span className={s.mockHeadDot} />
          </span>
          <span className={s.mockHeadTitle}>Roadmap · App de reservas</span>
        </div>
        <span className={s.mockHeadCrumb}>8 semanas · USD 38,400 cerrado</span>
      </div>
      <div className={s.planMock}>
        <div className={s.planHead}>
          <div className={s.planHeadCell}>Entregable · Líder</div>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className={s.planHeadCell}>S{i + 1}</div>
          ))}
        </div>
        <div className={s.planRows}>
          {rows.map((r, i) => (
            <div key={i} className={s.planRow}>
              <div className={s.planRowLabel}>
                <span className={s.planRowName}>{r.name}</span>
                <span className={s.planRowOwner}>· {r.owner}</span>
              </div>
              <div className={s.planRowGantt}>
                <span
                  className={`${s.planBar} ${r.kind === 'accent' ? s.planBarAccent : r.kind === 'done' ? s.planBarDone : ''}`}
                  style={{
                    left:  `calc(${((r.col - 1) / 8) * 100}% + 6px)`,
                    width: `calc(${(r.span / 8) * 100}% - 12px)`,
                  }}
                >
                  {r.kind === 'done' ? '✓ entregado' : r.kind === 'accent' ? 'En curso' : 'Planificado'}
                </span>
                {/* "today" mark at week 3.5 */}
                <span className={s.planTodayMark} style={{ left: `calc(${(3.5 / 8) * 100}%)` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 3.0 Build mock — service tiles ──────────────────────────── */
function BuildMock() {
  const tiles = [
    { name: 'Sitios web & e-commerce',  desc: 'Landing, tienda, blog. Veloces, medibles, fáciles de editar.', tag: '01', icon: 'M3 4h18v14H3zM3 18h18l-2 3H5z' },
    { name: 'Apps móviles',              desc: 'iOS y Android para clientes finales o equipos internos.',    tag: '02', icon: 'M7 2h10v20H7zM12 18h.01' },
    { name: 'Sistemas internos',         desc: 'Dashboards, CRM, ERP a medida. Reemplazan Excels.',          tag: '03', icon: 'M3 4h18v14H3zM7 8h10M7 12h6M7 16h8' },
    { name: 'Automatizaciones',          desc: 'Procesos repetitivos que se resuelven solos, 24/7.',         tag: '04', icon: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z' },
    { name: 'Integraciones CRM / ERP',  desc: 'Conectamos tu stack — HubSpot, SAP, Tango, Mercado Pago.',   tag: '05', icon: 'M9 12l3 3 6-7M3 12l3 3 1-1' },
    { name: 'IA aplicada',               desc: 'Chatbots, scoring, lectura de docs. Cuando suma, no porque sí.', tag: '06', icon: 'M9 3v18M15 3v18M3 9h18M3 15h18' },
  ];
  return (
    <div className={s.mockCard}>
      <div className={s.mockHead}>
        <div className={s.mockHeadL}>
          <span className={s.mockHeadDots}>
            <span className={s.mockHeadDot} /><span className={s.mockHeadDot} /><span className={s.mockHeadDot} />
          </span>
          <span className={s.mockHeadTitle}>Servicios</span>
        </div>
        <span className={s.mockHeadCrumb}>6 unidades · 1 sólo equipo</span>
      </div>
      <div className={s.buildMock}>
        <div className={s.buildGrid}>
          {tiles.map((tile) => (
            <div key={tile.name} className={s.buildTile}>
              <span className={s.buildTileTag}>{tile.tag}</span>
              <span className={s.buildTileIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={tile.icon} />
                </svg>
              </span>
              <span className={s.buildTileName}>{tile.name}</span>
              <span className={s.buildTileDesc}>{tile.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── 4.0 Launch mock — deploy panel ──────────────────────────── */
function LaunchMock() {
  return (
    <div className={s.mockCard}>
      <div className={s.mockHead}>
        <div className={s.mockHeadL}>
          <span className={s.mockHeadDots}>
            <span className={s.mockHeadDot} /><span className={s.mockHeadDot} /><span className={s.mockHeadDot} />
          </span>
          <span className={s.mockHeadTitle}>Lanzamiento · v1.2.0</span>
        </div>
        <span className={s.mockHeadCrumb}>build #842 · 03:14</span>
      </div>
      <div className={s.launchMock}>
        <div className={s.launchHead}>
          <span className={s.launchHeadTitle}>Estado de despliegue</span>
          <span className={s.launchPill}>Producción estable</span>
        </div>

        <div className={s.launchEnvs}>
          <div className={s.launchEnv}>
            <span className={s.launchEnvName}>Desarrollo</span>
            <span className={s.launchEnvVer}>v1.2.0</span>
            <span className={s.launchEnvMeta}>hace 12 min · lucas</span>
          </div>
          <div className={s.launchEnv}>
            <span className={s.launchEnvName}>Staging · cliente</span>
            <span className={s.launchEnvVer}>v1.2.0</span>
            <span className={s.launchEnvMeta}>hace 8 min · QA aprobado</span>
          </div>
          <div className={s.launchEnv}>
            <span className={s.launchEnvName}>Producción</span>
            <span className={s.launchEnvVer}>v1.2.0</span>
            <span className={s.launchEnvMeta}>hace 3 min · 0 incidencias</span>
          </div>
        </div>

        <div className={s.launchSteps}>
          {LAUNCH_STEPS.map((step) => (
            <div key={step.label} className={s.launchStep}>
              <span className={s.launchStepIcon}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </span>
              <span>{step.label}</span>
              <span className={s.launchStepTime}>{step.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
const LAUNCH_STEPS = [
  { label: 'Backup de base de datos',           time: '00:42' },
  { label: 'Migración aplicada (12 cambios)',   time: '01:08' },
  { label: 'Capacitación al equipo · 4 personas',time: '02:30' },
  { label: 'Soft launch a 10% de huéspedes',    time: '02:55' },
  { label: '100% en producción · monitoreo on', time: '03:14' },
];

/* ─── 5.0 Measure mock — KPI dashboard ────────────────────────── */
function MeasureMock() {
  const kpis = [
    { lbl: 'Tiempo en check-in',    val: '4.6', unit: 'min', delta: '−62%', label: 'vs. proceso anterior',  spark: [10, 9, 8, 6, 5, 5, 4.6] },
    { lbl: 'Reservas duplicadas',    val: '0',  unit: '/sem', delta: '−100%', label: 'auto-resueltas por sistema', spark: [12, 9, 7, 4, 2, 1, 0] },
    { lbl: 'Upsell por huésped',     val: '$22',unit: 'usd',  delta: '+18%',  label: 'sugerencias en app',     spark: [12, 14, 14, 16, 19, 21, 22] },
    { lbl: 'Horas mensuales libres', val: '186',unit: 'h/mes',delta: '+186',  label: 'tiempo que el equipo recupera', spark: [40, 70, 95, 120, 150, 170, 186] },
  ];
  return (
    <div className={s.mockCard}>
      <div className={s.mockHead}>
        <div className={s.mockHeadL}>
          <span className={s.mockHeadDots}>
            <span className={s.mockHeadDot} /><span className={s.mockHeadDot} /><span className={s.mockHeadDot} />
          </span>
          <span className={s.mockHeadTitle}>Reporte mensual · Hotel Costa</span>
        </div>
        <span className={s.mockHeadCrumb}>mayo 2026 · firmado por dirección</span>
      </div>
      <div className={s.measMock}>
        <div className={s.measGrid}>
          {kpis.map((k) => (
            <div key={k.lbl} className={s.measCard}>
              <div className={s.measCardHead}>
                <span>{k.lbl.toUpperCase()}</span>
                <span className={s.measDelta}>{k.delta}</span>
              </div>
              <div className={s.measValueRow}>
                <span className={s.measValue}>{k.val}</span>
                <span className={s.measUnit}>{k.unit}</span>
              </div>
              <span className={s.measLabel}>{k.label}</span>
              <Sparkline data={k.spark} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Sparkline({ data }: { data: number[] }) {
  const W = 280;
  const H = 38;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = W / (data.length - 1);
  const pts = data.map((v, i) => `${(i * stepX).toFixed(1)},${(H - 4 - ((v - min) / range) * (H - 8)).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.measSpark} preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#4cb782" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#4cb782" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`0,${H} ${pts} ${W},${H}`} fill="url(#sparkGrad)" stroke="none" />
      <polyline points={pts} fill="none" stroke="#4cb782" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── CTA ─────────────────────────────────────────────────────── */
function CTA() {
  return (
    <section className={s.cta} id="contacto">
      <div className={s.ctaBg} aria-hidden="true" />
      <div className={s.container}>
        <h2 className={s.ctaTitle}>Empezá con un diagnóstico gratis.</h2>
        <p className={s.ctaSub}>
          30 minutos. Te mostramos dónde el software puede ahorrarte tiempo o abrirte ingresos. Sin compromiso, sin jerga.
        </p>
        <div className={s.ctaRow}>
          <Link href="/landing-aios-v2#contacto" className={s.ctaPrimary}>
            Agendar llamada
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
          <Link href="/landing-aios-v2#resultados" className={s.ctaSecondary}>
            Ver casos
          </Link>
        </div>
      </div>
    </section>
  );
}
