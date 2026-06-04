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

const KPIS = [
  { label: 'Leads', value: '142', delta: '+18.4%', up: true },
  { label: 'Inversión', value: '$8.4k', delta: '-12.1%', up: false },
  { label: 'CPL', value: '$59', delta: '-22.6%', up: true },
  { label: 'Llamadas', value: '64', delta: '+6.7%', up: true },
];

const FEATURES: Array<{ title: string; body: string; icon: React.ReactNode }> = [
  {
    title: 'Una pantalla por cliente',
    body: 'Todas las campañas, métricas y conversiones del cliente consolidadas. Cero alt-tab entre 6 plataformas.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 10h18M9 18v2M15 18v2M7 20h10" />
      </svg>
    ),
  },
  {
    title: 'Agente IA proactivo',
    body: 'Detecta caídas de performance y desvíos antes que el cliente te escriba. Te dice qué pasa y qué hacer.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" />
      </svg>
    ),
  },
  {
    title: 'Reportes que se arman solos',
    body: 'El reporte semanal para el cliente queda armado con análisis y recomendaciones. Solo tenés que aprobarlo.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    title: 'Alertas por canal',
    body: 'Slack, WhatsApp o email. El equipo se entera al instante si una métrica clave entra en zona roja.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
    ),
  },
];

const HEADLINE_OUTCOMES = [
  { value: '40 h', label: 'ahorradas por semana en cada agencia' },
  { value: '+22%', label: 'margen promedio por cliente' },
  { value: '< 5 min', label: 'para armar un reporte semanal' },
  { value: '6/6', label: 'integraciones nativas en vivo' },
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

      {/* Live dashboard preview */}
      <div className={s.panel} style={{ overflow: 'hidden' }}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Acme Helicopters · últimos 30 días</h2>
            <span className={s.panelSub}>Vista en vivo de un cliente real (demo)</span>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--green, #4cb782)',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--green, #4cb782)',
                boxShadow: '0 0 0 4px rgba(76,183,130,0.15)',
              }}
            />
            En vivo
          </span>
        </div>
        <div
          className={s.panelBodyPadded}
          style={{
            display: 'grid',
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 8,
            }}
          >
            {KPIS.map((k) => (
              <div
                key={k.label}
                style={{
                  padding: 14,
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  background: 'var(--surface-2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{k.label}</span>
                <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>
                  {k.value}
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: k.up ? 'var(--green, #4cb782)' : 'var(--pink, #eb5757)',
                  }}
                >
                  {k.delta}
                </span>
              </div>
            ))}
          </div>

          {/* Agent voice */}
          <div
            style={{
              padding: 14,
              border: '1px solid var(--border)',
              borderRadius: 10,
              background:
                'linear-gradient(135deg, rgba(94,106,210,0.10), rgba(76,183,130,0.04))',
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #5e6ad2 0%, #9b7ae0 100%)',
                color: 'white',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 12,
                flexShrink: 0,
              }}
            >
              P
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: 'var(--text-3)',
                  marginBottom: 4,
                }}
              >
                Agente Pulse · ahora
              </div>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>
                El CPL en Google Ads subió 34% en los últimos 7 días, principalmente por la
                campaña «Brand · Generic». Las llamadas en CallRail siguen estables — te recomiendo
                limitar las pujas en cuatro grupos de anuncios.
              </p>
            </div>
          </div>
        </div>
      </div>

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

      {/* Features */}
      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Qué hace Pulse por tu agencia</h2>
            <span className={s.panelSub}>Lo que cambia el día a día del equipo</span>
          </div>
        </div>
        <div
          className={s.panelBodyPadded}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 12,
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                padding: 14,
                border: '1px solid var(--border)',
                borderRadius: 10,
                background: 'var(--surface)',
                display: 'flex',
                gap: 12,
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'rgba(94,106,210,0.15)',
                  color: 'var(--accent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {f.icon}
              </span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 3 }}>{f.title}</div>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.55 }}>
                  {f.body}
                </p>
              </div>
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
