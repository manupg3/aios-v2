-- Referrals program
--
-- A profile gets a unique short code they can share. Visitors arriving at
-- /signup?ref=<code> get tagged: when they finish signup we create a
-- referrals row in 'registered' state and credit the referrer 10% off their
-- next invoice. When the referred user contracts any paid service the row
-- moves to 'contracted' and the credit jumps to 50% off for 2 months.
--
-- Codes and referrals live behind RLS so each profile only sees their own
-- rows. There is also a narrow public lookup view that exposes just
-- (profile_id, code) so the signup flow can resolve a code typed by an
-- unauthenticated visitor without leaking anything else.

-- ============================================================
-- Types
-- ============================================================

do $$ begin
  create type public.referral_status as enum
    ('invited', 'registered', 'contracted');
exception when duplicate_object then null; end $$;

-- ============================================================
-- referral_codes
-- ============================================================

create table if not exists public.referral_codes (
  profile_id  uuid primary key references public.profiles(id) on delete cascade,
  code        text unique not null,
  created_at  timestamptz not null default now()
);

alter table public.referral_codes enable row level security;

drop policy if exists "referral_codes select own" on public.referral_codes;
create policy "referral_codes select own"
  on public.referral_codes for select
  to authenticated using (profile_id = auth.uid());

drop policy if exists "referral_codes insert own" on public.referral_codes;
create policy "referral_codes insert own"
  on public.referral_codes for insert
  to authenticated with check (profile_id = auth.uid());

-- Narrow public lookup so the signup flow can resolve ?ref=CODE before the
-- visitor authenticates. Exposes only (code) → owner mapping, nothing else.
create or replace view public.referral_code_lookup as
  select profile_id, code from public.referral_codes;

grant select on public.referral_code_lookup to anon, authenticated;

-- ============================================================
-- referrals
-- ============================================================

create table if not exists public.referrals (
  id                          uuid primary key default gen_random_uuid(),
  referrer_id                 uuid not null references public.profiles(id) on delete cascade,
  referred_profile_id         uuid references public.profiles(id) on delete set null,
  referred_email              text,
  status                      public.referral_status not null default 'invited',
  registered_at               timestamptz,
  contracted_at               timestamptz,
  discount_register_percent   smallint not null default 10,
  discount_contract_percent   smallint not null default 50,
  discount_contract_months    smallint not null default 2,
  credit_applied              boolean not null default false,
  notes                       text,
  created_at                  timestamptz not null default now()
);

create index if not exists referrals_referrer_idx        on public.referrals (referrer_id);
create index if not exists referrals_referred_profile_idx on public.referrals (referred_profile_id);
create unique index if not exists referrals_one_per_referred
  on public.referrals (referred_profile_id) where referred_profile_id is not null;

alter table public.referrals enable row level security;

drop policy if exists "referrals select own" on public.referrals;
create policy "referrals select own"
  on public.referrals for select
  to authenticated using (
    referrer_id = auth.uid() or referred_profile_id = auth.uid()
  );

-- Writes happen through the service-role key from server actions (signup flow,
-- admin reconciliation). No client-facing insert/update policy on purpose.
