-- Expand service_unit to cover the project + subscription split that the
-- new catalog introduces. Postgres requires alter type … add value to run
-- outside a transaction block, but Supabase migrations are wrapped in one;
-- IF NOT EXISTS makes each addition safe to re-run, and we issue them one
-- at a time so a single failure doesn't abort the rest.

alter type public.service_unit add value if not exists 'ai_ops';
alter type public.service_unit add value if not exists 'cto_fractional';
alter type public.service_unit add value if not exists 'team_training';
alter type public.service_unit add value if not exists 'support_sla';
alter type public.service_unit add value if not exists 'quality_audit';
alter type public.service_unit add value if not exists 'ai_audit';
alter type public.service_unit add value if not exists 'discovery';
alter type public.service_unit add value if not exists 'sprint';
