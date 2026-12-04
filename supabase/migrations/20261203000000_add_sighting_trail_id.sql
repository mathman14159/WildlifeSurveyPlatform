alter table public.sightings
  add column if not exists trail_id text;

create index if not exists sightings_trail_id_created_at_idx
  on public.sightings (trail_id, created_at desc);
