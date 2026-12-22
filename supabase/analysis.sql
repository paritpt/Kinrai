-- Kinrai: queries for reading the test data.
-- Use: Supabase > SQL Editor > New query > paste ONE query > Run.
-- Results can be downloaded as CSV (button above the results).
-- All queries leave out P99 (the owner's own test runs).
--
-- Reminder: ~8 participants is an exploratory sample. Look at each person's
-- row and at medians; don't treat averages or differences as statistics.


-- 1. ONE ROW PER PART: the main table to look at.
--    Each participant has two rows (part 1 and part 2, one per experience).
with parts as (
  select
    participant_id,
    session_id,
    part,
    experience,
    max(language)                                                              as language,
    max(payload->>'experienceOrder') filter (where event_name = 'session_started')  as exp_order,      -- AB / BA
    max(payload->>'knowsWhatToEat')  filter (where event_name = 'session_started')  as knew_what_to_eat, -- yes / kind_of / no
    max(payload->>'outcome')         filter (where event_name = 'session_completed') as outcome,       -- accepted / no_suitable_option / (empty = didn't finish)
    round(max((payload->>'durationMs')::numeric) filter (where event_name = 'session_completed') / 1000) as seconds,
    count(*) filter (where event_name = 'shuffle_clicked')                     as shuffles,        -- Randomizer: "Nah, next one"
    count(*) filter (where event_name = 'search_submitted')                    as searches,        -- Discovery
    count(*) filter (where event_name = 'filter_applied')                      as filter_taps,     -- Discovery
    count(*) filter (where event_name = 'restaurant_opened')                   as details_opened,  -- both
    max(payload->>'restaurantId')    filter (where event_name = 'restaurant_accepted') as chosen_restaurant,
    max((payload->>'score')::int)    filter (where event_name = 'confidence_rated')    as confidence, -- 1–5 (empty = skipped or gave up)
    count(*) filter (where event_name = 'experience_left')                     as times_left_app
  from events
  where participant_id <> 'P99'
    and part is not null
    and experience is not null
  group by participant_id, session_id, part, experience
)
select *,
  chosen_restaurant like 'mock-%' as chose_made_up_place  -- the known bias: made-up places
from parts
order by participant_id, part;


-- 2. RANDOMIZER vs DISCOVERY at a glance (uses the same per-part table).
with parts as (
  select
    participant_id, session_id, part, experience,
    max(payload->>'outcome') filter (where event_name = 'session_completed') as outcome,
    max((payload->>'durationMs')::numeric) filter (where event_name = 'session_completed') / 1000 as seconds,
    max((payload->>'score')::int) filter (where event_name = 'confidence_rated') as confidence
  from events
  where participant_id <> 'P99' and part is not null and experience is not null
  group by participant_id, session_id, part, experience
)
select
  experience,
  count(*)                                              as parts_started,
  count(*) filter (where outcome = 'accepted')          as chose_a_place,
  count(*) filter (where outcome = 'no_suitable_option') as gave_up,
  count(*) filter (where outcome is null)               as did_not_finish,
  round(percentile_cont(0.5) within group (order by seconds)::numeric) as median_seconds,
  round(avg(confidence), 1)                             as avg_confidence
from parts
group by experience;


-- 3. EVERYTHING ONE PERSON DID, in order (change P03 to the person you want).
select client_ts, part, experience, event_name, payload
from events
where participant_id = 'P03'
order by client_ts;


-- 4. WHICH PLACES PEOPLE CHOSE, per experience.
select payload->>'restaurantId' as restaurant, experience, count(*) as times_chosen
from events
where event_name = 'restaurant_accepted' and participant_id <> 'P99'
group by 1, 2
order by times_chosen desc;


-- 5. WHAT PEOPLE TYPED in Discovery's search, and how many results they got.
select participant_id, client_ts, payload->>'query' as query, (payload->>'resultCount')::int as results
from events
where event_name = 'search_submitted' and participant_id <> 'P99'
order by participant_id, client_ts;


-- 6. HOW MANY EVENTS PER PERSON (quick check that data is arriving).
select participant_id, min(client_ts) as started, count(*) as events
from events
group by participant_id
order by participant_id;
