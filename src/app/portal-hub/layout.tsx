import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import s from './portal-hub.module.css';
import { ThemeShell } from './_components/ThemeShell';
import { Sidebar } from './_components/Sidebar';
import { Topbar } from './_components/Topbar';
import { getMyProfile } from '@/lib/db/portal';
import { profileDisplayName } from '@/lib/db/types';
import type { Notification } from '../admin-hub/_lib/types';

export const metadata: Metadata = {
  title: 'Aios · Portal',
  description: 'Tu espacio en Aios: servicios contratados, suscripciones y facturación.',
};

const AUTH_PATHS = [
  '/portal-hub/login',
  '/portal-hub/signup',
  '/portal-hub/forgot-password',
  '/portal-hub/reset-password',
  '/portal-hub/auth',
];
const ONBOARDING_PATH = '/portal-hub/onboarding';
const ONBOARDING_BYPASS_PATHS = ['/portal-hub/reset-password'];

const EMPTY_NOTIFICATIONS: Notification[] = [];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const internalPath = h.get('x-pathname') ?? '';
  const isAuth = AUTH_PATHS.some((p) => internalPath === p || internalPath.startsWith(p + '/'));

  if (isAuth) {
    return <ThemeShell>{children}</ThemeShell>;
  }

  const profile = await getMyProfile();

  const onboardingBypass = ONBOARDING_BYPASS_PATHS.some(
    (p) => internalPath === p || internalPath.startsWith(p + '/'),
  );
  if (
    profile &&
    !profile.onboarding_completed_at &&
    internalPath !== ONBOARDING_PATH &&
    !onboardingBypass
  ) {
    redirect('/onboarding');
  }

  if (internalPath === ONBOARDING_PATH) {
    return <ThemeShell>{children}</ThemeShell>;
  }

  const displayName = profile ? profileDisplayName(profile) : 'Cliente';
  const displayEmail = profile?.contact_email ?? '';

  return (
    <ThemeShell>
      <div className={s.shell}>
        <Sidebar clientName={displayName} clientEmail={displayEmail} />
        <div className={s.main}>
          <Topbar updates={EMPTY_NOTIFICATIONS} notifications={EMPTY_NOTIFICATIONS} />
          <div className={s.content}>{children}</div>
        </div>
      </div>
    </ThemeShell>
  );
}
