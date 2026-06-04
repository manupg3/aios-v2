-- Track every client login attempt against the portal so the admin can
-- see who's coming in, when, and from where. Writes happen from the
-- portal-hub login server action with the admin client (service role), so
-- RLS only needs to gate reads.

do $$ begin
  create type public.login_method as enum ('password', 'magiclink', 'invite', 'recovery');
exception when duplicate_object then null; end $$;

create table if not exists public.client_logins (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  user_id     uuid references auth.users(id) on delete set null,
  email       text not null,
  method      public.login_method not null default 'password',
  success     boolean not null default true,
  failure_reason text,
  ip_address  text,
  user_agent  text
);

create index if not exists client_logins_created_at_idx
  on public.client_logins (created_at desc);

create index if not exists client_logins_user_created_idx
  on public.client_logins (user_id, created_at desc);

create index if not exists client_logins_email_created_idx
  on public.client_logins (lower(email), created_at desc);

alter table public.client_logins enable row level security;

drop policy if exists "client_logins admin all" on public.client_logins;
create policy "client_logins admin all"
  on public.client_logins for all
  to authenticated
  using (true)
  with check (true);
