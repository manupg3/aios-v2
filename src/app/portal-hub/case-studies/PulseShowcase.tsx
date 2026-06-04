'use client';

import s from '../portal-hub.module.css';

const SOURCES = [
  { name: 'Meta Ads', color: '#1877f2' },
  { name: 'Google Ads', color: '#4285f4' },
  { name: 'Google Analytics', color: '#f9ab00' },
  { name: 'Search Console', color: '#34a853' },
  { name: 'CallRail', color: '#00bfa5' },
  { name: 'GHL CRM', color: '#f2994a' },
];

type Module = {
  group: string;
  title: string;
  body: string;
  impact: string;
  accent: string;
  icon: React.ReactNode;
};

const MODULES: Module[] = [
  // ─── Inteligencia
  {
    group: 'Inteligencia automatizada',
    title: 'Agente IA proactivo',
    body: 'Detecta caídas y desvíos en cada cliente antes de que te escriban quejándose.',
    impact: 'Ahorrá 6 h/semana de monitoreo manual',
    accent: '#5e6ad2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.2" /><path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" /></svg>
    ),
  },
  {
    group: 'Inteligencia automatizada',
    title: 'Reportes que se arman solos',
    body: 'El reporte semanal de cada cliente queda armado con análisis y recomendaciones.',
    impact: 'De 3 h por cliente a 5 min',
    accent: '#9b7ae0',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="17" x2="13" y2="17" /></svg>
    ),
  },
  {
    group: 'Inteligencia automatizada',
    title: 'Alertas inteligentes',
    body: 'Slack, WhatsApp o email apenas una métrica clave entra en zona roja.',
    impact: 'Reaccioná en minutos, no en semanas',
    accent: '#f2994a',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
    ),
  },
  {
    group: 'Inteligencia automatizada',
    title: 'Cotizaciones generadas por IA',
    body: 'Presupuestos armados por la IA del agente, listos para firma y con seguimiento de estado.',
    impact: 'De horas a minutos por cotización',
    accent: '#4cb782',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><path d="M9 14h6M9 18h4" /></svg>
    ),
  },

  // ─── Tracking
  {
    group: 'Tracking y métricas',
    title: 'Performance de ads',
    body: 'Meta, Google Ads y TikTok en una vista con CPL, ROAS y tendencias por cuenta.',
    impact: 'Cero alt-tab entre 5 plataformas',
    accent: '#4285f4',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" /></svg>
    ),
  },
  {
    group: 'Tracking y métricas',
    title: 'Tracking de llamadas',
    body: 'Cada llamada queda grabada, transcrita y atribuida a la campaña que la generó.',
    impact: 'Medí ROI de canales antes invisibles',
    accent: '#00bfa5',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    ),
  },
  {
    group: 'Tracking y métricas',
    title: 'Analytics web consolidado',
    body: 'GA4 + Search Console junto con tus campañas. Funnel completo, no fragmentos sueltos.',
    impact: 'Decisiones con data real, no anécdotas',
    accent: '#34a853',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 17V9M12 17v-5M17 17V7" /></svg>
    ),
  },
  {
    group: 'Tracking y métricas',
    title: 'SEO y posicionamiento',
    body: 'Rankings, búsquedas y oportunidades de Search Console por cliente y por palabra clave.',
    impact: 'Aprovechá oportunidades antes de que se enfríen',
    accent: '#34a853',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></svg>
    ),
  },

  // ─── CRM
  {
    group: 'CRM y ventas',
    title: 'Pipeline de ventas',
    body: 'Cada lead del cliente con su historial, comunicaciones y próxima acción definida.',
    impact: 'Trazabilidad del clic al cierre',
    accent: '#eb5757',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="6" height="16" rx="1" /><rect x="11" y="4" width="6" height="10" rx="1" /></svg>
    ),
  },
  {
    group: 'CRM y ventas',
    title: 'Contactos con scoring',
    body: 'Base unificada con clasificación automática según comportamiento, compras e interacciones.',
    impact: 'Foco solo en los leads que compran',
    accent: '#f2994a',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
  },
  {
    group: 'CRM y ventas',
    title: 'WhatsApp Business integrado',
    body: 'Atendé a los clientes finales por WhatsApp desde Pulse, con asistencia de IA en respuestas.',
    impact: 'Tiempo de respuesta < 2 min',
    accent: '#25d366',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
    ),
  },
  {
    group: 'CRM y ventas',
    title: 'Email marketing',
    body: 'Campañas, automatizaciones y nurturing con plantillas adaptadas al rubro del cliente.',
    impact: 'Setear campañas en horas, no semanas',
    accent: '#4ea1f3',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1 0 2 1 2 2v12c0 1-1 2-2 2H4c-1 0-2-1-2-2V6c0-1 1-2 2-2z" /><polyline points="22 6 12 13 2 6" /></svg>
    ),
  },

  // ─── Operación
  {
    group: 'Operación del estudio',
    title: 'Calendario y citas online',
    body: 'Tu cliente reserva según disponibilidad real. Las citas caen al CRM automáticamente.',
    impact: 'Cero ida y vuelta por agendar',
    accent: '#9b7ae0',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
    ),
  },
  {
    group: 'Operación del estudio',
    title: 'Gestión de equipo y tareas',
    body: 'Asignación, capacidad por persona y plazos por cliente. Quién tiene qué siempre a la vista.',
    impact: 'Sin reuniones de status que no llevan a nada',
    accent: '#5e6ad2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
    ),
  },
  {
    group: 'Operación del estudio',
    title: 'Facturación recurrente',
    body: 'Cobranza automatizada, integración con bancos y conciliación automática mes a mes.',
    impact: 'Cobranza al día sin chasing manual',
    accent: '#4cb782',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
    ),
  },
  {
    group: 'Operación del estudio',
    title: 'Documentos por cliente',
    body: 'Contratos, briefs, assets y propuestas centralizados con búsqueda inteligente.',
    impact: 'Encontrá lo que buscás en segundos',
    accent: '#eb5757',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
    ),
  },
];

const MODULE_GROUPS = [
  'Inteligencia automatizada',
  'Tracking y métricas',
  'CRM y ventas',
  'Operación del estudio',
];

const HEADLINE_OUTCOMES = [
  { value: '40 h', label: 'ahorradas por semana en cada agencia' },
  { value: '+22%', label: 'margen promedio por cliente' },
  { value: '< 5 min', label: 'para armar un reporte semanal' },
  { value: '16', label: 'módulos en una sola plataforma' },
];

const QUOTE = {
  text: 'Antes pasaba 3 horas por cliente armando el reporte del lunes. Hoy lo abro, reviso lo que ya armó Pulse, lo apruebo y listo. Recuperamos un día entero por semana.',
  author: 'Lucía M.',
  role: 'Head of Ops · agencia performance · 28 clientes',
};

export function PulseShowcase() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '28px 26px',
          background:
            'linear-gradient(135deg, rgba(94,106,210,0.10) 0%, rgba(155,122,224,0.08) 40%, rgba(76,183,130,0.05) 100%)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <PulseMark />
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
            }}
          >
            Caso interno · producto Aios
          </span>
        </div>
        <h2
          style={{
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            margin: '0 0 10px',
            color: 'var(--text)',
            lineHeight: 1.15,
          }}
        >
          Pulse — el sistema operativo que creamos para agencias
        </h2>
        <p
          style={{
            fontSize: 14.5,
            color: 'var(--text-2)',
            lineHeight: 1.6,
            margin: '0 0 18px',
            maxWidth: 720,
          }}
        >
          No solo construimos IA para nuestros clientes. Usamos el mismo método para crear nuestros
          propios productos. Pulse es el último: una pantalla por cliente con un agente que detecta
          problemas antes que el cliente te escriba.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <a
            href="https://aioshq.cloud/landing-new"
            target="_blank"
            rel="noreferrer"
            className={`${s.btn} ${s.btnPrimary}`}
            style={{ padding: '10px 18px', fontSize: 13 }}
          >
            Conocer Pulse →
          </a>
          <a
            href="https://aioshq.cloud/landing-new"
            target="_blank"
            rel="noreferrer"
            className={s.btn}
            style={{ padding: '10px 18px', fontSize: 13 }}
          >
            Probar gratis
          </a>
        </div>
      </div>

      {/* Headline outcomes */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 10,
        }}
      >
        {HEADLINE_OUTCOMES.map((o) => (
          <div key={o.label} className={s.kpiCard}>
            <span className={s.kpiValue}>{o.value}</span>
            <span className={s.kpiMeta}>{o.label}</span>
          </div>
        ))}
      </section>

      {/* All modules — organised by group, every module is a card with
          icon / title / business problem / impact line */}
      {MODULE_GROUPS.map((group) => {
        const items = MODULES.filter((m) => m.group === group);
        return (
          <div key={group} className={s.panel}>
            <div className={s.panelHead}>
              <div>
                <h2 className={s.panelTitle}>{group}</h2>
                <span className={s.panelSub}>
                  {items.length} módulos · todo dentro de Pulse, sin sumar herramientas
                </span>
              </div>
            </div>
            <div
              className={s.panelBodyPadded}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 10,
              }}
            >
              {items.map((m) => (
                <ModuleCard key={m.title} module={m} />
              ))}
            </div>
          </div>
        );
      })}

      {/* Sources */}
      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>6 plataformas, una sola pantalla</h2>
            <span className={s.panelSub}>Conexiones nativas. No te las arma tu equipo.</span>
          </div>
        </div>
        <div
          className={s.panelBodyPadded}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 8,
          }}
        >
          {SOURCES.map((src) => (
            <div
              key={src.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                border: '1px solid var(--border)',
                borderRadius: 10,
                background: 'var(--surface)',
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  background: `${src.color}22`,
                  color: src.color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {src.name[0]}
              </span>
              <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>
                {src.name}
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontSize: 10,
                  fontWeight: 600,
                  color: 'var(--green, #4cb782)',
                }}
              >
                ● live
              </span>
            </div>
          ))}
        </div>
      </div>


      {/* Quote */}
      <div
        style={{
          padding: '22px 24px',
          border: '1px solid var(--border)',
          borderRadius: 14,
          background: 'var(--surface)',
          display: 'flex',
          gap: 16,
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            fontSize: 36,
            color: 'var(--accent)',
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
          }}
        >
          “
        </span>
        <div>
          <p
            style={{
              margin: '0 0 12px',
              fontSize: 15,
              fontStyle: 'italic',
              color: 'var(--text)',
              lineHeight: 1.55,
            }}
          >
            {QUOTE.text}
          </p>
          <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
            <strong style={{ color: 'var(--text-2)' }}>{QUOTE.author}</strong> · {QUOTE.role}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>¿Tu agencia tiene 5+ clientes activos?</h2>
            <span className={s.panelSub}>
              Probá Pulse gratis 14 días. Sin tarjeta, sin instalación, conexión en menos de 10 min.
            </span>
          </div>
          <a
            href="https://aioshq.cloud/landing-new"
            target="_blank"
            rel="noreferrer"
            className={`${s.btn} ${s.btnPrimary}`}
          >
            Probar Pulse gratis
          </a>
        </div>
      </div>
    </div>
  );
}

function PulseMark() {
  return (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: 6,
        background: 'linear-gradient(135deg, #5e6ad2 0%, #9b7ae0 100%)',
        color: 'white',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: 12,
        boxShadow: '0 4px 14px -4px rgba(94,106,210,0.6)',
      }}
    >
      P
    </span>
  );
}

function ModuleCard({ module: m }: { module: Module }) {
  return (
    <div
      style={{
        padding: 14,
        border: '1px solid var(--border)',
        borderRadius: 10,
        background: 'var(--surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: `${m.accent}22`,
            color: m.accent,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {m.icon}
        </span>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', minWidth: 0 }}>
          {m.title}
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.5 }}>
        {m.body}
      </p>
      <div
        style={{
          marginTop: 'auto',
          paddingTop: 8,
          borderTop: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontSize: 11.5,
          color: m.accent,
          fontWeight: 600,
        }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        {m.impact}
      </div>
    </div>
  );
}
