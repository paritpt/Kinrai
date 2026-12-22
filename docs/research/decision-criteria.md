# Kinrai decision criteria (decide BEFORE looking at results)

Status: **proposal, owner to adjust and confirm** before reviewing data. Written 2026-12-22.

Why write this first: so we judge the results against what we said in advance, instead of reading the data to fit what we hoped. With about 8 people this is a direction-finding round, not proof. Counts below are "people out of those who tried it".

## What we are deciding
Which direction to develop next:
- **A, Randomizer:** "I don't know what to eat" → Kinrai picks for me.
- **B, Discovery:** one place to compare options → replaces checking Google Maps reviews.
- **Both**, each for a different situation.
- **Neither** as built → rethink the problem.

## Signals we look at (per person, per experience)
| Signal | Where it comes from |
|---|---|
| Outcome: chose a place / gave up / didn't finish | Query 1 `outcome` |
| Time to decide | Query 1 `seconds` |
| Effort: shuffles, searches, filter taps, details opened | Query 1 |
| Confidence in their choice (1–5) | Query 1 `confidence` |
| Situation: already knew what to eat? (yes / kind of / no) | Query 1 `knew_what_to_eat` |
| A real situation they'd use it in | Interview Q9–Q10 |
| Would replace part of current habit | Interview Q11 |
| Keep only one | Interview Q12 |

**Strongest evidence = behaviour + a concrete real-life situation.** "I like it" on its own does not count.

## A (Randomizer) is worth developing if most of these hold
- At least **5 of 8** chose a place in A (didn't give up or drop out).
- Of the people who said **"no idea"** before A, at least **2 of 3** chose a place, with confidence **4–5**.
- At least **4 of 8** describe a **real situation** where they'd use it (Q9), e.g. "with friends when nobody decides".
- Shuffling doesn't drag on: most choose within about **5** "next" taps.

## B (Discovery) is worth developing if most of these hold
- At least **5 of 8** chose a place in B.
- At least **4 of 8** say it could replace **checking Google Maps / reviews** for them (Q11), and name what it replaces.
- People use the at-a-glance info: they choose after opening **few** detail views, and mention the 👍/⚠️ themes or comparing as useful.
- "Missing information" (Q7) is about things we could realistically add (photos, distance, open now), not "I'd still go to Google Maps anyway".

## "Both, for different situations" if
- People who **already knew** what they wanted do better in B, and people with **no idea** do better in A (outcome, confidence or what they say). **And**
- In Q9–Q10, people name **different** situations for each.

## "Neither as built" if
- Fewer than **4 of 8** chose a place in **both** experiences, **or**
- Most say they'd keep using their current way (Google Maps, asking friends) and can't name a situation for either.
→ Next step would be more discovery interviews about the real problem, not more features.

## Things that could fool us (check before concluding)
- **Made-up places (known bias):** about 2 in 3 Randomizer suggestions are made up, while Discovery shows real places first. If A does worse, check `chose_made_up_place` and the interview: was it the idea, or the fake places?
- **Order effect:** the second experience may feel easier (practice) or more tiring. Compare AB people with BA people.
- **Fun factor:** playful wording and novelty can make anything feel good once. Weight real situations and current-habit replacement over "it was fun".
- **Language:** compare Thai and English participants if both groups exist.
- **Small sample:** one or two people can swing everything. Read each person's story; don't over-trust averages.
- **Speed isn't automatically better:** a fast choice with low confidence is not a win.

## How we'll review
1. Fill one row per person (query 1 numbers + interview notes).
2. Go person by person, then look for patterns.
3. Check each block above, write which conditions held and which didn't.
4. Decide, and write the decision and reasons in AGENTS.md (section 12).
