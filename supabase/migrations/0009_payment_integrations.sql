-- Tracks which payment processors a client has "connected" from their
-- billing page. Placeholder UI for now (no OAuth, no webhooks) — clicking
-- a card opens a modal and a row is upserted on confirm. The connected
-- state is shown back as "Conectado" on the card.

do $$ begin
  create type public.payment_provider as enum ('mercado_pago', 'stripe');
exception when duplicate_object then null; end $$;

create table if not exists public.payment_integrations (
  profile_id   uuid not null references public.profiles(id) on delete cascade,
  provider     public.payment_provider not null,
  connected_at timestamptz not null default now(),
  primary key (profile_id, provider)
);

create index if not exists payment_integrations_profile_idx
  on public.payment_integrations (profile_id);

alter table public.payment_integrations enable row level security;

drop policy if exists "payment_integrations owner select" on public.payment_integrations;
create policy "payment_integrations owner select"
  on public.payment_integrations for select
  to authenticated
  using (profile_id = auth.uid());

drop policy if exists "payment_integrations owner insert" on public.payment_integrations;
create policy "payment_integrations owner insert"
  on public.payment_integrations for insert
  to authenticated
  with check (profile_id = auth.uid());

drop policy if exists "payment_integrations owner delete" on public.payment_integrations;
create policy "payment_integrations owner delete"
  on public.payment_integrations for delete
  to authenticated
  using (profile_id = auth.uid());
