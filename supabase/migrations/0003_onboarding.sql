-- Onboarding: track whether the user finished the in-portal onboarding flow,
-- and grant a free `consulting` subscription on signup. Existing users are
-- backfilled so they also get the free consulting line and pass through
-- onboarding the next time they hit the portal.

alter table public.profiles
  add column if not exists onboarding_completed_at timestamptz;

-- Replace the signup trigger so it also inserts the free consulting
-- subscription. We don't have a unique constraint on (profile_id, unit) so
-- we guard the insert with `where not exists`.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  meta_name text;
begin
  meta_name := nullif(trim(new.raw_user_meta_data->>'name'), '');

  insert into public.profiles (id, first_name, contact_email, started_at)
  values (new.id, meta_name, new.email, now())
  on conflict (id) do nothing;

  insert into public.subscriptions (profile_id, unit, status)
  select new.id, 'consulting', 'active'
  where not exists (
    select 1 from public.subscriptions
    where profile_id = new.id and unit = 'consulting'
  );

  return new;
end;
$$;

-- Backfill: every existing profile that doesn't yet have the consulting
-- subscription gets one.
insert into public.subscriptions (profile_id, unit, status)
select p.id, 'consulting'::public.service_unit, 'active'::public.subscription_status
from public.profiles p
where not exists (
  select 1 from public.subscriptions s
  where s.profile_id = p.id and s.unit = 'consulting'
);
