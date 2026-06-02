-- Portal schema: per-user profile + the entities visible from the client portal
-- (subscriptions, projects, invoices). One profile = one auth user. Other
-- tables reference profiles.id (which equals auth.users.id).
--
-- Reads are gated by RLS so each user only sees their own rows. Writes from
-- the portal side are only allowed on profiles (users updating their own
-- data). Subscriptions / projects / invoices are written from the admin side
-- using the service_role key (bypasses RLS).

-- ============================================================
-- Types
-- ============================================================

do $$ begin
  create type public.service_unit as enum
    ('agents', 'automations', 'ai_apps', 'products', 'consulting', 'web');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.account_status as enum ('lead', 'active', 'paused', 'churned');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.subscription_status as enum ('active', 'paused', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_status as enum
    ('discovery', 'in_progress', 'review', 'shipped', 'on_hold');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_health as enum ('on_track', 'at_risk', 'off_track');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.invoice_status as enum
    ('draft', 'sent', 'paid', 'overdue', 'void');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.invoice_currency as enum ('USD', 'EUR', 'ARS');
exception when duplicate_object then null; end $$;

-- ============================================================
-- profiles
-- ============================================================

create table if not exists public.profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  first_name      text,
  last_name       text,
  contact_email   text,
  phone           text,
  country         text,
  company_name    text,
  industry        text,
  account_status  public.account_status not null default 'lead',
  started_at      timestamptz,
  next_renewal    timestamptz
);

alter table public.profiles enable row level security;

drop policy if exists "profiles select own"  on public.profiles;
drop policy if exists "profiles insert own"  on public.profiles;
drop policy if exists "profiles update own"  on public.profiles;

create policy "profiles select own"
  on public.profiles for select
  to authenticated using (id = auth.uid());

create policy "profiles insert own"
  on public.profiles for insert
  to authenticated with check (id = auth.uid());

create policy "profiles update own"
  on public.profiles for update
  to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- ============================================================
-- subscriptions
-- ============================================================

create table if not exists public.subscriptions (
  id            uuid primary key default gen_random_uuid(),
  profile_id    uuid not null references public.profiles(id) on delete cascade,
  unit          public.service_unit not null,
  status        public.subscription_status not null default 'active',
  started_at    timestamptz not null default now(),
  cancelled_at  timestamptz,
  created_at    timestamptz not null default now()
);

create index if not exists subscriptions_profile_idx on public.subscriptions (profile_id);

alter table public.subscriptions enable row level security;

drop policy if exists "subscriptions select own" on public.subscriptions;
create policy "subscriptions select own"
  on public.subscriptions for select
  to authenticated using (profile_id = auth.uid());

-- ============================================================
-- projects
-- ============================================================

create table if not exists public.projects (
  id            uuid primary key default gen_random_uuid(),
  profile_id    uuid not null references public.profiles(id) on delete cascade,
  name          text not null,
  unit          public.service_unit not null,
  status        public.project_status not null default 'discovery',
  health        public.project_health not null default 'on_track',
  progress      smallint not null default 0 check (progress between 0 and 100),
  description   text,
  started_at    timestamptz not null default now(),
  due_at        timestamptz,
  budget        numeric(12,2),
  spent         numeric(12,2) not null default 0,
  owner         text,
  created_at    timestamptz not null default now()
);

create index if not exists projects_profile_idx on public.projects (profile_id);

alter table public.projects enable row level security;

drop policy if exists "projects select own" on public.projects;
create policy "projects select own"
  on public.projects for select
  to authenticated using (profile_id = auth.uid());

-- ============================================================
-- invoices
-- ============================================================

create table if not exists public.invoices (
  id            uuid primary key default gen_random_uuid(),
  profile_id    uuid not null references public.profiles(id) on delete cascade,
  project_id    uuid references public.projects(id) on delete set null,
  number        text not null,
  status        public.invoice_status not null default 'draft',
  amount        numeric(12,2) not null,
  currency      public.invoice_currency not null default 'USD',
  concept       text not null,
  issued_at     timestamptz not null default now(),
  due_at        timestamptz not null,
  paid_at       timestamptz,
  created_at    timestamptz not null default now()
);

create index if not exists invoices_profile_idx on public.invoices (profile_id);

alter table public.invoices enable row level security;

drop policy if exists "invoices select own" on public.invoices;
create policy "invoices select own"
  on public.invoices for select
  to authenticated using (profile_id = auth.uid());

-- ============================================================
-- Auto-create profile row on auth signup. Pulls first_name from the
-- user_metadata.name we set in the signup server action.
-- ============================================================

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
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Backfill profiles for users that signed up before this migration ran.
insert into public.profiles (id, contact_email, started_at)
select id, email, created_at from auth.users
on conflict (id) do nothing;

-- ============================================================
-- updated_at touch
-- ============================================================

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute procedure public.touch_updated_at();
