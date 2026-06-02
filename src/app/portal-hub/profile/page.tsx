import s from '../portal-hub.module.css';
import { getMyProfile, getMySubscriptions } from '@/lib/db/portal';
import { profileDisplayName } from '@/lib/db/types';
import { fmtDate, SERVICE_LABEL } from '../../admin-hub/_lib/format';
import { createClient } from '@/lib/supabase/server';
import { Reveal } from '../_components/Reveal';
import { ProfileForm } from './ProfileForm';
import { DangerZone } from './DangerZone';

const STATUS_LABEL: Record<string, string> = {
  lead: 'Nuevo',
  active: 'Activo',
  paused: 'Pausado',
  churned: 'Inactivo',
};

const STATUS_COLOR: Record<string, string> = {
  lead: 'var(--amber)',
  active: 'var(--green)',
  paused: 'var(--text-3)',
  churned: 'var(--pink)',
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const [{ data: { user } }, profile, subscriptions] = await Promise.all([
    supabase.auth.getUser(),
    getMyProfile(),
    getMySubscriptions(),
  ]);
  const activeSubs = subscriptions.filter((s) => s.status === 'active');
  const authEmail = user?.email ?? '';

  const displayName = profile ? profileDisplayName(profile) : 'Cliente';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || 'C';

  const statusKey = profile?.account_status ?? 'lead';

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
              <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 4px' }}>
                {profile?.company_name || displayName}
              </h2>
              <p className={s.muted} style={{ fontSize: 13, margin: '0 0 14px' }}>
                {profile?.industry || 'Industria sin definir'}
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: STATUS_COLOR[statusKey],
                  }}
                />
                {STATUS_LABEL[statusKey]}
              </div>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  textAlign: 'left',
                }}
              >
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 4 }}>Cliente desde</div>
                  <div style={{ fontSize: 13 }}>
                    {profile?.started_at ? fmtDate(profile.started_at) : '—'}
                  </div>
                </div>
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 4 }}>Próxima renovación</div>
                  <div style={{ fontSize: 13 }}>
                    {profile?.next_renewal ? fmtDate(profile.next_renewal) : '—'}
                  </div>
                </div>
                <div>
                  <div className={s.formLabel} style={{ marginBottom: 6 }}>Servicios activos</div>
                  {activeSubs.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Sin servicios contratados</span>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {activeSubs.map((sub) => (
                        <span key={sub.id} className={s.tag}>{SERVICE_LABEL[sub.unit]}</span>
                      ))}
                    </div>
                  )}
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
              <ProfileForm profile={profile} />
            </div>
          </div>
        </Reveal>
      </div>

      {authEmail && (
        <Reveal variant="fadeUp" delay={3}>
          <div style={{ marginTop: 16 }}>
            <DangerZone email={authEmail} />
          </div>
        </Reveal>
      )}
    </>
  );
}
