import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getMyProfile } from '@/lib/db/portal';
import { OnboardingFlow } from './OnboardingFlow';

export const metadata = { title: 'Aios · Portal · Onboarding' };

export default async function OnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const profile = await getMyProfile();
  if (profile?.onboarding_completed_at) {
    redirect('/');
  }

  return (
    <OnboardingFlow
      initial={{
        first_name: profile?.first_name ?? '',
        last_name: profile?.last_name ?? '',
        company_name: profile?.company_name ?? '',
        industry: profile?.industry ?? '',
        country: profile?.country ?? '',
        phone: profile?.phone ?? '',
        contact_email: profile?.contact_email ?? '',
      }}
      loginEmail={user.email ?? ''}
    />
  );
}
