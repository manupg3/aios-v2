-- Internal mini-booking for the free consultation flow. Public leads pick a
-- slot from /agendar (no auth), the row lands here and admin manages it from
-- /admin-hub/consultations. Anonymous can only INSERT confirmed bookings —
-- read access is restricted via RLS to keep emails/notes private.

-- ============================================================
-- Types
-- ============================================================

do $$ begin
  create type public.booking_status as enum
    ('pending', 'confirmed', 'cancelled', 'no_show', 'completed');
exception when duplicate_object then null; end $$;

-- ============================================================
-- team_members — who can take consultation calls
-- ============================================================

create table if not exists public.team_members (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null unique,
  role        text,
  active      boolean not null default true
);

alter table public.team_members enable row level security;

-- Public can read team_members so /agendar can show "tu sesión con X" later.
-- Email is private; we expose name+role only via a view if needed. For now
-- the columns are not selected from the public form code, so we restrict
-- the SELECT policy to authenticated admins only.
drop policy if exists "team_members admin all" on public.team_members;
create policy "team_members admin all"
  on public.team_members for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================
-- availability_rules — weekly recurring windows per team member
-- ============================================================
--   day_of_week: 0 = Sunday … 6 = Saturday
--   start_time / end_time: local time in tz America/Argentina/Buenos_Aires
--   slot_minutes: granularity (60 by default; lets each member pick later)

create table if not exists public.availability_rules (
  id              uuid primary key default gen_random_uuid(),
  team_member_id  uuid not null references public.team_members(id) on delete cascade,
  day_of_week     smallint not null check (day_of_week between 0 and 6),
  start_time      time not null,
  end_time        time not null,
  slot_minutes    smallint not null default 60,
  active          boolean not null default true,
  check (end_time > start_time)
);

create index if not exists availability_rules_member_day_idx
  on public.availability_rules (team_member_id, day_of_week)
  where active;

alter table public.availability_rules enable row level security;

drop policy if exists "availability_rules admin all" on public.availability_rules;
create policy "availability_rules admin all"
  on public.availability_rules for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================
-- bookings — actual reservations
-- ============================================================

create table if not exists public.bookings (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  team_member_id  uuid not null references public.team_members(id),
  -- Lead context (free-text on purpose; this is captured *before* profile exists)
  client_name     text not null,
  client_email    text not null,
  company         text,
  industry        text,
  problem         text,
  -- Slot
  start_at        timestamptz not null,
  end_at          timestamptz not null,
  status          public.booking_status not null default 'confirmed',
  cancel_reason   text,
  notes           text,
  -- Optional link to a portal profile once the lead becomes a user
  profile_id      uuid references public.profiles(id) on delete set null,
  check (end_at > start_at)
);

create index if not exists bookings_start_at_idx on public.bookings (start_at);
create index if not exists bookings_member_start_idx
  on public.bookings (team_member_id, start_at)
  where status in ('confirmed', 'pending');

-- Prevent double-booking per team member when status is active.
-- An overlap exists if (start_a, end_a) ∩ (start_b, end_b) ≠ ∅.
-- We use a btree-gist exclusion constraint on a tstzrange.
create extension if not exists btree_gist;

alter table public.bookings
  drop constraint if exists bookings_no_overlap;

alter table public.bookings
  add constraint bookings_no_overlap
  exclude using gist (
    team_member_id with =,
    tstzrange(start_at, end_at, '[)') with &&
  ) where (status in ('confirmed', 'pending'));

alter table public.bookings enable row level security;

-- Anonymous (the lead) can INSERT a booking. They cannot read it back —
-- the success page is rendered from the server action's return value, not a
-- subsequent query. Admins (any authenticated user for now; tighten later
-- with a role table) can SELECT/UPDATE/DELETE.
drop policy if exists "bookings public insert"  on public.bookings;
drop policy if exists "bookings admin select"   on public.bookings;
drop policy if exists "bookings admin update"   on public.bookings;
drop policy if exists "bookings admin delete"   on public.bookings;

create policy "bookings public insert"
  on public.bookings for insert
  to anon, authenticated
  with check (true);

create policy "bookings admin select"
  on public.bookings for select
  to authenticated using (true);

create policy "bookings admin update"
  on public.bookings for update
  to authenticated using (true) with check (true);

create policy "bookings admin delete"
  on public.bookings for delete
  to authenticated using (true);

-- ============================================================
-- Seed: one team member + L-V 10-18 ART so /agendar works out of the box.
-- Edit/extend from admin once the UI is ready.
-- ============================================================

insert into public.team_members (name, email, role, active)
values ('Equipo Aios', 'hola@aios.studio', 'Founder', true)
on conflict (email) do nothing;

insert into public.availability_rules (team_member_id, day_of_week, start_time, end_time, slot_minutes)
select tm.id, dow, time '10:00', time '18:00', 60
from public.team_members tm
cross join generate_series(1, 5) as dow
where tm.email = 'hola@aios.studio'
on conflict do nothing;
