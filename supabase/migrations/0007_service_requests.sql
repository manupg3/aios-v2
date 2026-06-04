-- Track client intent on catalog items — clicking 'Suscribirse' or
-- 'Presupuestar' from /catalog drops a row here so the admin team can
-- follow up. Writes happen with the admin client (service role) so RLS
-- only needs to gate reads.

do $$ begin
  create type public.service_request_type as enum ('subscribe', 'quote');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.service_request_status as enum ('new', 'contacted', 'won', 'lost');
exception when duplicate_object then null; end $$;

create table if not exists public.service_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  profile_id  uuid references public.profiles(id) on delete set null,
  email       text not null,
  client_name text,
  company     text,
  unit        public.service_unit not null,
  type        public.service_request_type not null,
  status      public.service_request_status not null default 'new',
  notes       text
);

create index if not exists service_requests_created_at_idx
  on public.service_requests (created_at desc);

create index if not exists service_requests_status_idx
  on public.service_requests (status, created_at desc);

create index if not exists service_requests_profile_idx
  on public.service_requests (profile_id, created_at desc);

alter table public.service_requests enable row level security;

drop policy if exists "service_requests admin all" on public.service_requests;
create policy "service_requests admin all"
  on public.service_requests for all
  to authenticated
  using (true)
  with check (true);
