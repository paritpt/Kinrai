-- Kinrai test events: ONE table, events only (restaurant data stays in the app).
-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Safe to run again: it only creates things that don't exist yet.

create table if not exists public.events (
  event_id        text primary key,          -- random id made on the phone; stops the same event being saved twice when a send is retried
  participant_id  text not null check (participant_id ~ '^P(0[1-9]|[1-9][0-9])$'),  -- P01–P99, never a name
  session_id      text not null,             -- one visit to the study link
  experience      text check (experience in ('randomizer', 'discovery')),  -- null for events outside a part (e.g. language_selected)
  part            smallint check (part in (1, 2)),
  language        text not null check (language in ('en', 'th')),
  event_name      text not null,
  payload         jsonb not null default '{}'::jsonb,  -- the event's details (cuisine, restaurant id, score, ...)
  client_ts       timestamptz not null,      -- when it happened, by the phone's clock
  server_ts       timestamptz not null default now()  -- when it reached the server
);

-- Faster "WHERE participant_id = ... ORDER BY client_ts" queries when analysing.
create index if not exists events_participant_time on public.events (participant_id, client_ts);

-- Lock the table: Row Level Security ON with NO policies means the public
-- keys can't read or write anything. Only the app's server (using the secret
-- key, which bypasses RLS) can insert.
alter table public.events enable row level security;
revoke all on public.events from anon, authenticated;
grant select, insert on public.events to service_role;

-- Handy queries for later (not run now):
--   select participant_id, count(*) from events group by 1 order by 1;
--   select * from events where participant_id = 'P03' order by client_ts;
