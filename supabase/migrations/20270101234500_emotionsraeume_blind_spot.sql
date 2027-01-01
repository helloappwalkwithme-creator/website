-- Kurze Zusammenfassung des blinden Flecks. Keine Einzelantworten.
alter table public.emotionsraeume_leads
  add column if not exists blind_spot text;
