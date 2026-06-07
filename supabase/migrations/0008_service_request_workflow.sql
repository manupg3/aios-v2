-- Make service requests first-class objects for both the client portal and
-- admin hub workflow. Client-submitted information lives in dedicated fields;
-- admin follow-up can attach a quote file/link, a message and a meeting.

alter table public.service_requests
  add column if not exists client_need text,
  add column if not exists client_context text,
  add column if not exists quote_file_url text,
  add column if not exists quote_file_name text,
  add column if not exists admin_message text,
  add column if not exists meeting_url text,
  add column if not exists meeting_scheduled_at timestamptz,
  add column if not exists last_admin_action_at timestamptz;

create index if not exists service_requests_email_idx
  on public.service_requests (email, created_at desc);

drop policy if exists "service_requests admin all" on public.service_requests;
drop policy if exists "service_requests select own" on public.service_requests;

create policy "service_requests select own"
  on public.service_requests for select
  to authenticated
  using (profile_id = auth.uid());

insert into storage.buckets (id, name, public)
values ('service-request-quotes', 'service-request-quotes', true)
on conflict (id) do update set public = true;
