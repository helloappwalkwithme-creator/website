-- Emotionsräume-Test: Lead nach dem E-Mail-Tor.
-- Speichert Name, E-Mail, Muster und die kleinsten Räume.
-- Keine Einzelantworten.

create table if not exists public.emotionsraeume_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text,
  email text not null,
  lage text,
  pattern text,
  smallest_rooms text[] not null default '{}',
  room_scores jsonb not null default '{}'::jsonb,
  consent_result boolean not null,
  consent_marketing boolean not null default false,
  consent_text_version text not null default '2027-01',
  mail_status text
);

create index if not exists emotionsraeume_leads_email_idx
  on public.emotionsraeume_leads (lower(email));

alter table public.emotionsraeume_leads enable row level security;

revoke all on table public.emotionsraeume_leads from anon, authenticated;
