-- Leads captured from the landing-aios contact form.
-- Inserts are performed server-side with the anon key, so RLS must allow
-- INSERT for the `anon` role. SELECT is intentionally restricted to
-- authenticated users (e.g. admin-hub).

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  company     text,
  role        text,
  budget      text,
  message     text not null,
  source      text not null default 'landing-aios'
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

drop policy if exists "anon can insert leads"  on public.leads;
drop policy if exists "auth can read leads"    on public.leads;

create policy "anon can insert leads"
  on public.leads for insert
  to anon
  with check (true);

create policy "auth can read leads"
  on public.leads for select
  to authenticated
  using (true);
