import s from '../portal-hub.module.css';
import { getCurrentClient } from '../_lib/current-client';
import { fmtDate, SERVICE_LABEL } from '../../admin-hub/_lib/format';
import { StatusPill } from '../_components/StatusPill';
import { Reveal } from '../_components/Reveal';

export default function ProfilePage() {
  const client = getCurrentClient();
  const initials = client.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const [firstName, ...lastParts] = client.contactName.split(' ');
  const lastName = lastParts.join(' ');

  return (
    <>
      <Reveal variant="fadeUp" delay={0}>
        <header className={s.pageHead}>
          <div>
            <h1 className={s.pageTitle}>Perfil</h1>
            <p className={s.pageSub}>Información de tu empresa y contactos en Aios</p>
          </div>
        </header>
      </Reveal>

      <div className={s.profileGrid}>
        <Reveal variant="fadeUp" delay={1}>
          <div className={s.panel}>
            <div className={s.panelBodyPadded} style={{ textAlign: 'center' }}>
              <div className={s.profileAvatar} style={{ margin: '0 auto 16px' }}>{initials}</div>
              <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 4px' }}>{client.name}</h2>
              <p className={s.muted} style={{ fontSize: 13, margin: '0 0 14px' }}>{client.industry}</p>
              <div style={{ display: 'inline-flex' }}>
                <StatusPill status={client.status} />
              </div>

              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' }}>
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 4 }}>Cliente desde</div>
                  <div style={{ fontSize: 13 }}>{fmtDate(client.startedAt)}</div>
                </div>
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 4 }}>Próxima renovación</div>
                  <div style={{ fontSize: 13 }}>{client.nextRenewal ? fmtDate(client.nextRenewal) : '—'}</div>
                </div>
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 6 }}>Servicios activos</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {client.servicesContracted.map((u) => (
                      <span key={u} className={s.tag}>{SERVICE_LABEL[u]}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal variant="fadeUp" delay={2}>
          <div className={s.panel}>
            <div className={s.panelHead}>
              <h2 className={s.panelTitle}>Datos de la empresa</h2>
            </div>
            <div className={s.panelBodyPadded}>
              <div className={s.formGroup}>
                <label className={s.formLabel}>Nombre legal</label>
                <input className={s.formInput} defaultValue={client.name} />
              </div>
              <div className={s.formGroup}>
                <label className={s.formLabel}>Industria</label>
                <input className={s.formInput} defaultValue={client.industry} />
              </div>
              <div className={s.formRow}>
                <div className={s.formGroup}>
                  <label className={s.formLabel}>Nombre</label>
                  <input className={s.formInput} defaultValue={firstName} />
                </div>
                <div className={s.formGroup}>
                  <label className={s.formLabel}>Apellido</label>
                  <input className={s.formInput} defaultValue={lastName} />
                </div>
              </div>
              <div className={s.formGroup}>
                <label className={s.formLabel}>Email de contacto</label>
                <input type="email" className={s.formInput} defaultValue={client.contactEmail} />
              </div>
              <div className={s.formRow}>
                <div className={s.formGroup}>
                  <label className={s.formLabel}>Teléfono</label>
                  <input className={s.formInput} placeholder="+54 11 …" />
                </div>
                <div className={s.formGroup}>
                  <label className={s.formLabel}>País</label>
                  <input className={s.formInput} defaultValue="Argentina" />
                </div>
              </div>

              <div className={s.formActions}>
                <button className={s.btn}>Cancelar</button>
                <button className={`${s.btn} ${s.btnPrimary}`}>Guardar cambios</button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal variant="fadeUp" delay={3}>
        <div className={s.panel} style={{ marginTop: 16 }}>
          <div className={s.panelHead}>
            <div>
              <h2 className={s.panelTitle}>Preferencias de notificación</h2>
              <span className={s.panelSub}>Cómo querés que te avisemos</span>
            </div>
          </div>
          <div className={s.panelBodyPadded}>
            {[
              { label: 'Actualizaciones de proyectos', desc: 'Hitos, entregables y cambios de estado', email: true, inApp: true },
              { label: 'Facturación', desc: 'Nuevas facturas y recordatorios de pago', email: true, inApp: true },
              { label: 'Reuniones y agenda', desc: 'Confirmaciones y reagendados', email: true, inApp: false },
              { label: 'Novedades del producto', desc: 'Mejoras, nuevos servicios y noticias', email: false, inApp: true },
            ].map((p, i) => (
              <div key={p.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 0',
                borderBottom: i < 3 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{p.desc}</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className={`${s.filterChip} ${p.inApp ? s.filterChipActive : ''}`}>In-app</span>
                  <span className={`${s.filterChip} ${p.email ? s.filterChipActive : ''}`}>Email</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
