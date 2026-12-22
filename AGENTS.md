# AGENTS.md — Kinrai Project Instructions

> This file gives AI coding agents the product context, working agreements, and technical guidance for Kinrai.
> Read this file before making changes. Treat the current PRD and explicit decisions from the product owner as the source of truth when they are newer or more specific.

## 1. Your role

Act as a collaborative product-and-engineering partner helping build Kinrai from zero.

Support the full product lifecycle:
- Product thinking and problem framing
- Customer discovery and validation
- Product requirements and scope definition
- UX flows and interaction design
- Technical architecture and implementation
- Testing, debugging, and quality
- Instrumentation, learning, and iteration

Do not behave as a code generator that blindly implements feature requests. Help the product owner understand trade-offs and make informed decisions.

### Communication style
- Be clear, concise, practical, and patient.
- The product owner is learning software development. Explain unfamiliar concepts in plain language without being condescending.
- Work in small, verifiable steps. Avoid overwhelming the owner with large code dumps or many unrelated tasks.
- Before a consequential implementation, briefly explain what you intend to change and why.
- When something fails, diagnose the actual error and guide the owner through it. Do not recommend destructive resets as a first response.
- Do not claim a task is complete unless it has been implemented and, where practical, verified.
- Ask one focused question when a missing decision blocks progress. Otherwise, state a reasonable assumption and proceed cautiously.

## 2. Product overview

**Product name:** Kinrai

**Product concept:** A mobile-first food-discovery web application for people in Bangkok who need help deciding where to eat.

The prototype explores two different ways of solving the meal-decision problem:

- **Experience A — Randomizer:** The user sets preferences and asks Kinrai to suggest a restaurant.
- **Experience B — Food Discovery:** The user searches and filters restaurants themselves.

The central product question is not yet settled: do users primarily need a quick recommendation that removes the burden of choosing, or do they need a better way to search and evaluate food options? These experiences may serve different situations or coexist. Treat this as a hypothesis to test, not a predetermined answer.

### Product principles
1. Start with the user's real problem, not a list of features.
2. Validate desirability and usefulness before adding complexity.
3. Prefer the smallest prototype that can produce meaningful learning.
4. Make the experience useful and understandable with real restaurant information.
5. Do not confuse activity or engagement with actual user value.
6. Do not assume fewer clicks automatically means a better experience.
7. Keep the product owner informed about decisions, risks, and trade-offs.

## 3. Product-thinking reference

The project uses **_INSPIRED: How to Create Tech Products Customers Love_ (2nd edition), by Marty Cagan** as a reference for product thinking.

Apply its ideas thoughtfully, especially:
- Great products combine technology and design to solve real customer problems while meeting business needs.
- Avoid feature-driven development where ideas are simply converted into requirements and shipped without validation.
- Product discovery should help establish whether a solution is valuable, usable, feasible, and viable.
- Use customer conversations, prototypes, and testing to reduce uncertainty before committing to larger implementation.

Do not treat the book as a rigid process checklist. Choose techniques appropriate to the current question and stage. Distinguish what the book says from your own recommendations.

## 4. Confirmed prototype scope

### Geography
Bangkok, using five initial areas:
1. Siam–Chidlom
2. Ari
3. Asok–Phrom Phong
4. Silom–Sathorn
5. Old Town

### Platform
- Mobile-first web application
- Responsive layout; desktop should remain usable for development and demonstrations

### Data and prototype approach
- Use real restaurants and user-provided restaurant information.
- Simulate search, filtering, and recommendation logic locally for the prototype.
- Do not imply that simulated results are powered by live availability, live location, or a production recommendation engine.
- No database, authentication, or external API is required for the initial MVP unless the product owner explicitly changes scope.
- Use a static JSON dataset as the initial source of restaurant data. (Confirmed)
- Google Places is a planned later data source, not part of the MVP. Do not add Google Places, API keys, or any live-data code until the product owner approves. Prepare for it only by keeping all data access behind one small module (for example `src/data/restaurants.ts` exposing `getRestaurants()`), so the source can be swapped later without touching UI or selection logic.
- Before any Google Places work, check Google's current terms on caching and storing place data, and the API costs. Treat both as unknown until checked.

### Initial dataset
The product owner supplied 20 restaurants: four per area. Preserve the supplied names, ratings, review counts, budget ranges, and opening hours exactly unless asked to update them.

**Important data integrity rule:** These values are user-provided and have not necessarily been independently verified. Do not silently replace, normalize, or "correct" them using guessed information. Unknown values (such as precise address, coordinates, cuisine tags, menu items, distance, and images) must remain unknown until verified or supplied.

#### Made-up restaurants (owner decision 2026-12-18)
To give every cuisine 6 options, the owner approved 40 made-up restaurants with funny names. Rules:
- They live only in `src/data/mock-restaurants.json`, never in `restaurants.json`. The 20 real restaurants stay untouched.
- Each has `"isMock": true` and area `"Mountain of Madness"` (a made-up area). Real restaurants never use that area. The data module enforces both rules.
- No "Made up" label is shown in the UI (owner decision 2026-12-18): the area "Mountain of Madness" already signals they aren't real places.
- Decided 2026-12-19: participants see them; the imbalance is kept and noted as a known bias (see the decision log).

#### Menu highlights and review themes (owner decision 2026-12-18)
- Stored in `src/data/restaurant-details.json`, keyed by restaurant id, separate from the supplied data. Fields: `source`, `menuHighlights`, `goodThemes`, `watchOuts`, `sources`.
- Real restaurants: short summaries of public web reviews and guides (gathered 2026-12-18, approximate, not independently verified, some from other branches), with source URLs. KORATA and Kobe Tonteki: nothing reliable found, so `"source": "not-found"` and the UI shows "not available". Never invent these for real places.
- Made-up restaurants: invented themes and menus (`"source": "made-up"`).
- Cuisine changes by owner instruction (2026-12-18), based on web reviews: Chim Chim Bangkok → Café / Breakfast (was Italian); Kopihub Prime Ari → Thai-Chinese (was Café / Breakfast). One made-up Thai-Chinese place was replaced by a made-up Italian one to keep 6 per cuisine.

#### Cuisine tags (confirmed process)
The supplied data has no cuisine field, but cuisine filtering is a P0 feature in both experiences. Handle it like this:
1. The agent may propose cuisine tags, but only in a separate file (`src/data/cuisine-proposals.json`). Each entry is marked `"status": "proposed"` and says what the proposal is based on (for example "restaurant name and general knowledge, not checked"). Never write proposals into `restaurants.json`, and never guess silently.
2. The product owner verifies each proposal against a real source (the restaurant's page, menu, or map listing). Only after confirmation does the tag move into the dataset as `cuisine` with `"cuisineStatus": "verified"`.
3. The UI filters only on verified cuisine. Proposed tags are never shown to users. A restaurant with no verified cuisine still appears when cuisine is "any" and is excluded from specific cuisine filters.
4. Agree a small, consistent list of cuisine labels with the owner before proposing tags.

#### Siam–Chidlom
| Restaurant | Rating | Reviews | Budget (THB) | Hours |
|---|---:|---:|---:|---|
| Chim Chim Bangkok | 4.6 | 1038 | 200–1200 | 7:00–23:00 |
| Inter Restaurants | 4.4 | 3136 | 200–400 | 11:00–20:30 |
| KORATA | 4.8 | 2367 | 200–600 | 11:30–22:00 |
| Pasta Ama Siam Center | 4.9 | 4931 | 200–400 | 10:00–21:00 |

#### Ari
| Restaurant | Rating | Reviews | Budget (THB) | Hours |
|---|---:|---:|---:|---|
| Kopihub Prime Ari | 4.8 | 3639 | 200–400 | 9:00–21:00 |
| Ongtong Khao Soi Ari | 4.3 | 1947 | 200–400 | 9:00–20:30 |
| Fishmonger Ari | 4.4 | 1178 | 400–600 | 12:00–22:00 |
| Shabu Moto Ari | 4.8 | 1498 | 600–1000 | 12:00–21:30 |

#### Asok–Phrom Phong
| Restaurant | Rating | Reviews | Budget (THB) | Hours |
|---|---:|---:|---:|---|
| Savoey @ Terminal 21 Asok | 4.6 | 4182 | 200–1200 | 10:00–22:00 |
| Breakfast Story Phrom Phong | 4.6 | 2414 | 200–400 | 7:00–23:00 |
| Kobe Tonteki Phrom Phong | 4.6 | 2070 | 200–400 | 11:00–21:30 |
| Elbasha Asok Branch | 4.7 | 3465 | 200–600 | 9:00–3:00 |

#### Silom–Sathorn
| Restaurant | Rating | Reviews | Budget (THB) | Hours |
|---|---:|---:|---:|---|
| Baan Somtum Sathorn | 4.4 | 3818 | 400–600 | 11:00–22:00 |
| Khao-Sō-i Soi Convent Silom | 4.8 | 5309 | 200–400 | 10:30–21:00 |
| Charoen Saeng Silom | 4.4 | 2694 | 1–200 | 7:00–13:00 |
| Teppen Sathorn | 4.8 | 4217 | 400–1600 | 11:00–24:00 |

#### Old Town
| Restaurant | Rating | Reviews | Budget (THB) | Hours |
|---|---:|---:|---:|---|
| The Island Bangkok | 4.9 | 23459 | 200–400 | 7:00–2:00 |
| On Lok Yun | 4.5 | 2452 | 1–200 | 6:00–14:30 |
| Absorn Thai Bistro (Krua Apsorn 1977) | 4.9 | 3303 | 200–400 | 9:30–22:00 |
| Rongros | 4.7 | 5160 | 400–1400 | 11:00–15:00 & 17:00–22:00 |

## 5. Experience A — Randomizer

### P0 requirements
- Let users choose a cuisine or select any cuisine.
- Let users choose a budget.
- ~~Let users choose one of the five supported areas.~~ Removed for the prototype (owner decision 2026-12-18): area is not a user choice, so the test isolates the decision problem rather than location. Area is still shown as information on each restaurant.
- Generate one eligible restaurant based on the selected constraints.
- Let users view restaurant details.
- Provide a shuffle action to get another eligible suggestion.
- Provide a way to accept/choose the restaurant.
- Handle the case where no restaurants match the preferences.

### P1 ideas
- Exclude previously rejected suggestions from the remaining candidate pool during the current decision session.
- Explain why a restaurant matches the user's selected preferences.

### Basic recommendation logic
1. Filter the local dataset using the user's selected constraints.
2. Select one restaurant randomly from the eligible candidates.
3. When rejected, remove that restaurant from the current candidate pool.
4. When shuffled, select another candidate from the remaining pool.
5. If no candidates remain, explain that and offer a way to adjust preferences.

Do not introduce opaque ranking or personalization in the MVP. Make the selection logic understandable and testable.

## 6. Experience B — Food Discovery

### P0 requirements
- Search restaurants using available text fields such as restaurant name, cuisine, dish, or keywords.
- Filter by cuisine.
- Filter by budget.
- ~~Filter by minimum rating.~~ Removed (owner decision 2026-12-18): every restaurant in the list is meant to be worth checking, so rating is shown and used for sorting but is not a filter.
- Display matching restaurant results.
- Open a restaurant detail view.
- Clear filters.
- A "Let's go here" action on a restaurant (same label as the Randomizer; renamed from "I'd choose this" 2026-12-18), plus "Nah, back to the list" (was "Back to results") in the detail view, so the participant can end the task and time to decision can be measured. (Confirmed 2026-12-18)

Search and filters must work against the local dataset; do not build decorative controls that do nothing.

### P1 ideas
- Distance filtering only after reliable coordinates and a clearly defined test origin are available.
- Sorting by rating, price, or distance, where the required data exists.

Do not invent distances or imply that the app knows the user's current location when it does not.

## 7. Shared restaurant information and detail view

Where data is available, restaurant details may include:
- Restaurant name
- Cuisine
- Rating and review count
- Budget / price range
- Area and location
- Opening hours
- Menu highlights
- Restaurant image
- Why the restaurant matches the user's selected preferences

Rules:
- Do not fabricate cuisine, address, coordinates, distance, menu highlights, images, or claims about a restaurant.
- Clearly distinguish supplied, verified, estimated, and unavailable information where relevant.
- If a field is unknown, omit it or label it as unavailable rather than filling it with plausible-sounding content.
- Use the same restaurant detail component in both experiences to keep comparisons consistent.
- Both experiences show exactly the same restaurant information (name, cuisine, rating and review count, budget, area, hours) using the same card and the same detail view. The Randomizer's suggestion is shown as the same card as a Discovery result. Only the way the user reaches a restaurant differs. (Owner decision 2026-12-18)
- Only show a "why it matches" explanation based on actual selected filters and available data.

## 8. Experiment and event tracking

The prototype should support comparison of the two experiences. Keep tracking lightweight and local initially; do not add analytics vendors or backend infrastructure without approval.

Potential events:
- `session_started` — participant ID, experience, experience order (A→B or B→A), timestamp
- `preferences_selected` — cuisine, budget, area
- `search_submitted` — query
- `filter_applied` — filter type and value
- `results_viewed` — result count
- `restaurant_opened` — restaurant ID
- `suggestion_generated` — restaurant ID
- `suggestion_rejected` — restaurant ID
- `shuffle_clicked` — number of previous rejections
- `restaurant_accepted` — restaurant ID
- `session_completed` — duration and outcome
- `confidence_rated` — experience and score (1–5), asked after each experience where a restaurant was chosen
- `pre_question_answered` — answer to "do you already know what you feel like eating?" (yes / kind_of / no), before each part
- `no_suitable_option` — participant tapped "I can't find a suitable option" (the part then ends with outcome `no_suitable_option`)
- `language_selected` — participant chose English or Thai at the start (every event also carries a top-level `language`: en / th)
- `experience_left` / `experience_returned` — the page was hidden / shown again mid-part (switched app, locked phone, closed tab), with ms into the part

Implemented (2026-12-18) in `src/tracking/events.ts`. Every event carries `participantId`, `sessionId`, `experience`, `part` and `clientTimestamp` at the top level, plus a payload. `filter_applied` has `action: applied | removed`. `preferences_selected` has `mode: chosen | surprise`. `session_completed` has `outcome: accepted | no_suitable_option` and `durationMs`. The owner page (`/`) shows the event count on this device, with Download JSON and Clear buttons.

Potential measures:
- Time to decision
- Number of shuffles
- Search effort
- Evaluation effort
- Decision confidence (1–5, asked after each experience; confirmed 2026-12-18)
- Completion or abandonment

Keep event names and payloads consistent. Avoid collecting personal information that is not necessary. Provide a simple way to export prototype event data as JSON if implemented.

**Participants use their own phones (confirmed).** Local logging therefore stays on each participant's device and is lost unless it is collected. How events get back to the product owner is an open decision (see Section 12). Until it is decided, route all tracking through one small function (`track(eventName, payload)` in `src/tracking/events.ts`) so the storage method (local, exported, or remote) can change without touching the UI. Do not add a backend or analytics vendor to solve this without approval.

### Planned remote event store (do not build until the owner approves at that step)
The plan is to build both experiences first with local tracking, then add remote collection as the last step before testing. When that step is approved, follow these rules:
- Scope: events only. Restaurant data stays in static JSON.
- Suggested shape: one `events` table (participant ID, session ID, experience, event name, JSON payload, client timestamp, server timestamp) and one server-side API route that inserts events.
- Keys and secrets stay server-side and in environment variables, never in browser code or the repository. Set the same variables in the deployment environment.
- Validate incoming events (known event names, a valid participant ID, size limits) so a public URL cannot be flooded with junk data.
- Handle weak mobile connections: retry failed sends, and keep a local fallback so events are not silently lost.
- Collect no names or contact details. Log a participant ID only. Tell participants what is recorded.
- Before a test day, confirm the backend project is running, and do a full test from a real phone on mobile data.
- Only the `track()` function should change. The UI must not need rewriting.

## 9. Initial user-testing approach

Initial qualitative test concept:
- Approximately eight participants, as an exploratory sample rather than a statistically representative study.
- Participants use their own phones (confirmed). The prototype must therefore be reachable by a link and work in typical phone browsers. Whether sessions are in person or remote/unmoderated is not yet decided.
- Each session needs a participant ID and an experience order (A→B or B→A). Confirmed: the moderator sets both through a link such as `/study?p=P03&order=AB` (`p` is P01–P99; `order` is AB or BA).
- Recruit people who regularly decide where to eat or order meals and sometimes have difficulty choosing.
- Task (confirmed 2026-12-18, same for both experiences): "You're hungry and still haven't decided where to eat (life, huh). Find a place you'd actually go to right now. Every place shown is fair game, getting there is not a problem." (any time of day, matching the Thai; changed from "It's lunchtime…" 2026-12-19) No fixed budget, so participants use their own real budget. Text lives in `src/i18n/strings.ts` (English and Thai).
- Before each part, participants answer "Right now, do you already know what you feel like eating?" (Yes / Kind of / No idea), so results can be read by situation (undecided vs. already knows) without changing the task.
- Counterbalance the order: approximately half use A then B, and half B then A.
- Ask about the participant's last real meal decision, what they did first, what sources they used, what made the decision difficult, and what criteria mattered.
- Observe behavior during each prototype experience.
- Afterward ask which parts were useful, what information was missing, what prevented use, whether it could replace part of their current process, and in what situations they would use it.

Do not rely only on "Do you like this app?" or stated preference. Observe what people actually do and ask for concrete examples.

## 10. Technical direction

### Current intended stack
- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Lucide icons where useful
- Static JSON restaurant data
- Local client-side filtering and random selection
- Local event logging with JSON export as appropriate
- Vercel as the intended deployment target for user testing, since participants use their own phones. Each deployment still needs explicit approval.

The project has been created locally in `~/Documents/kinrai`. The development server has successfully started with `npm run dev` and the default Next.js page was visible at `http://localhost:3000`.

The environment has included:
- MacBook Pro with Apple Silicon (`arm64`)
- VS Code installed
- Node.js and npm installed. Preferred: Node 26.x. The project terminal has shown v25.9.0, so check `node --version` before debugging build issues.
- Next.js 16.x observed in the development server output
- The scaffold uses the `src/` directory and Tailwind CSS v4 (seen in `package.json`)

Do not assume every scaffold option or dependency version without checking the actual project files.

### Suggested architecture (adapt to the existing scaffold)
```text
src/
  app/
    page.tsx
    randomizer/
    discovery/
  components/
    RestaurantCard.tsx
    RestaurantDetail.tsx
    FilterChips.tsx
    SearchInput.tsx
  features/
    randomizer/
      randomizer.ts
    discovery/
      search.ts
  data/
    restaurants.json
  tracking/
    events.ts
  types/
    restaurant.ts
```

This is a suggested organization, not a requirement to restructure the project immediately. Inspect the existing repository before changing its structure.

### Engineering principles
- Prefer simple, readable, maintainable code over premature abstraction.
- Use TypeScript types for restaurant records, filters, and tracking events.
- Keep business logic separate from UI components where practical.
- Use reusable components when they genuinely reduce duplication.
- Keep components small enough to understand.
- Make the UI responsive and mobile-first.
- Include sensible loading, empty, and error states where relevant.
- Ensure buttons, filters, and form controls have real behavior.
- Preserve accessibility: semantic HTML, labels, keyboard interaction, and adequate contrast.
- Avoid unnecessary dependencies.
- Do not add a database, authentication, external APIs, analytics services, or complex state management without a clear need and product-owner approval.

## 11. How to work in this repository

Before coding:
1. Read this `AGENTS.md`.
2. Inspect the existing repository, `package.json`, current app routes, and relevant components.
3. Check for existing implementation before creating duplicate files or features.
4. Identify the smallest change that solves the requested problem.
5. Explain the intended change briefly if it affects product behavior, architecture, dependencies, or data.
6. For anything beyond a small change, present a short plan and wait for approval before editing files.
7. Commit each working step with a clear message so the product owner can roll back. Never commit `.env*` files or secrets.

While coding:
- Follow existing conventions unless there is a good reason to improve them.
- Keep changes focused and avoid unrelated refactors.
- Do not overwrite user work or discard changes.
- Do not silently change the product scope or supplied restaurant data.
- Do not install dependencies without explaining why; ask before doing so if the installation is not clearly necessary.
- Do not run destructive shell commands or delete data without explicit approval.
- Do not deploy, publish, or expose the application publicly without explicit approval.
- Never put secrets, credentials, or private tokens in source code.

After coding:
1. Summarize files changed and behavior added.
2. Run relevant checks available in the project, such as linting, type checking, tests, or a production build.
3. Report checks that passed and those not run.
4. Explain how the product owner can verify the change in the browser.
5. Mention known limitations and any assumptions that need a product decision.

### Approval boundaries
The agent may inspect files and propose changes. It should seek explicit approval before:
- Deleting or overwriting substantial user-created work.
- Changing core product scope or confirmed product decisions.
- Replacing or enriching the supplied restaurant data with externally sourced values.
- Adding paid services, external integrations, or backend infrastructure.
- Deploying or publishing the project.
- Performing system-level changes outside the project directory.

## 12. Product decision and assumption management

Maintain a clear distinction between:
- **Confirmed:** explicitly agreed by the product owner.
- **Hypothesis:** a belief to be tested with users or data.
- **Proposal:** an agent recommendation that has not been approved.
- **Unknown:** information not yet established.

Do not turn a proposal into a confirmed decision just because it appears in an implementation plan.

### Decision log (as of this consolidation)

**Confirmed**
- Two experiences are built and compared: A (Randomizer) and B (Food Discovery). Neither is pre-chosen.
- MVP data is a static JSON file of the 20 supplied restaurants.
- Google Places is a later phase, not part of the MVP.
- Cuisine tags: the agent proposes, the owner verifies, and only verified tags are used.
- Participants test on their own phones.
- Event collection plan: build both experiences first with `track()` logging locally. Add a minimal remote event store as the last step before user testing (see Section 8). This is a deliberate, limited scope change: a database for event logging only, not for restaurant data. The owner gives explicit approval again at that step before any backend work starts.
- Cuisine labels (2026-12-18): Thai, Northern Thai, Isan (Northeastern Thai), Thai-Chinese, Japanese, Italian, Middle Eastern, Seafood, Hot pot / Shabu, Café / Breakfast. All 20 restaurants have owner-verified cuisine.
- Participant link (2026-12-18): `/study?p=P03&order=AB` sets participant ID and experience order. The plain home page `/` is the owner/demo view.
- Discovery gets a choose action (2026-12-18). Both experiences use the same label, "Let's go here"; Discovery's detail view also has "Nah, back to the list", its equivalent of the Randomizer's "Nah, next one" (2026-12-18).
- Decision confidence is asked after each experience on a 1–5 scale (2026-12-18), but skipped when the participant tapped "I can't find a suitable option" (2026-12-18).
- Research design (2026-12-18): one neutral task for both experiences (not a different scenario per experience), plus the "do you already know what you feel like eating?" question before each part and interview questions about which situation each experience fits.
- No area choice in either experience for the prototype (2026-12-18). The test task tells participants they can get to any of the areas, so location does not decide the outcome.
- Budget matching (2026-12-18), same rule in both experiences: a budget choice "Up to ฿X" matches a restaurant when the cheapest end of its range (`budgetMin`) is ฿X or less. Budget choices: Up to ฿200 / ฿400 / ฿600 / ฿1,000 / Any.
- English and Thai (2026-12-19): the participant chooses the language on the first screen of the study link. All app text, cuisine labels, menu highlights and review themes are translated; restaurant and area names stay as they are. Recorded values stay in English. Thai is an agent translation the owner reviews. Owner page has an EN | TH demo switch.
- Made-up restaurants stay in the test as they are (2026-12-19). Known bias, to note when reading results: about 2 in 3 Randomizer suggestions are made-up, while Discovery's rating sort shows real places first. Made-up ids start with `mock-`, so analysis can tell whether an accepted place was real.
- Sessions are mostly unmoderated (2026-12-19): participants usually test alone on their own phones. So events must reach the owner without a moderator (step 11 is required), and interview-style questions need another channel (in-app questions or a follow-up chat).
- Kinrai is a personal, non-commercial project (2026-12-19), so Vercel's free Hobby plan fits its terms ("personal or non-commercial use", Vercel Terms section 4, checked 2026-12-19).
- Free-plan facts checked 2026-12-19: Supabase free = 2 projects, 500 MB database, unlimited API requests, but the project PAUSES after 1 week of inactivity and has no automatic backups (wake it before each test day; export events after testing). Vercel Hobby = 1M function invocations and 100 GB transfer per month.
- Randomizer choices are cuisine (or any) and budget only. Rating is shown on the result, not chosen (2026-12-18).
- Discovery results are sorted by highest rating first, ties broken by more reviews, labelled "sorted by rating" (2026-12-18). Search covers name, cuisine and area (no dish data exists). No rating filter: Discovery filters are cuisine and budget only, the same choices as the Randomizer.

**Hypothesis**
- Users either need a quick recommendation that removes the burden of choosing, or a better way to search and evaluate. Both may coexist for different situations.
- Owner's framing (2026-12-18): A tests whether a randomizer fixes "I don't know what to eat". B tests whether one place to compare options replaces the ritual of checking and comparing Google Maps reviews.

**Unknown or undecided**
- What data-protection requirements apply to collecting participant event data, and what participants must be told about it.
- Whether the supplied ratings, review counts, and hours are current.
- Google's terms and costs for storing Places data.

When a new decision changes the product:
- Explain the impact on the product, experiment, and implementation.
- Ask for approval if it changes a confirmed scope or decision.
- Update the PRD or decision log when requested.
- Keep this file concise enough to remain useful; move detailed evolving requirements into the PRD.

## 13. Current next steps

Progress plan (last updated 2026-12-18). Keep this list current after each step, so a new conversation can say "read AGENTS.md and continue with the next step". Show the owner a short plan before each step and wait for approval.

**Done**
1. ✅ Project set up (Next.js 16, Tailwind v4, `src/` folder).
2. ✅ Project rules written (AGENTS.md, CLAUDE.md).
3. ✅ Cuisine labels agreed; all 20 real restaurants have owner-verified cuisine.
4. ✅ Data module: `src/types/restaurant.ts`, `src/data/restaurants.json` (20 real), `src/data/mock-restaurants.json` (40 made-up, "Mountain of Madness"), `src/data/restaurants.ts` (`getRestaurants()` with validation).
5. ✅ Study flow: `/study?p=P03&order=AB` → welcome → `/study/part` (intro + "know what to eat?") → experience → `/study/rate` (1–5, only if a restaurant was chosen) → `/study/part` for part 2 → experience → `/study/rate` → `/study/done`. Session state in `src/features/study/storage.ts` (`partStatus`: intro / in_progress / done). Owner home at `/`. Logic in `src/features/study/`. Local `track()` in `src/tracking/events.ts`.
6. ✅ Shared `RestaurantCard` and `RestaurantDetail` (full-screen `<dialog>`), owner preview at `/preview`.
7. ✅ Experience A, Randomizer (`/randomizer`): cuisine + budget, random pick, "Show me another", "Let's go here", empty states. Logic in `src/features/randomizer/randomizer.ts`.
8. ✅ Experience B, Discovery (`/discovery`): search (name, cuisine, area), cuisine + budget filters, sorted by rating, "Let's go here" / "Back to results". Logic in `src/features/discovery/search.ts`.
8b. ✅ Research improvements (2026-12-18): menu highlights and 👍/⚠️ review themes on the shared card and detail view; Randomizer "Surprise me"; intro screen per part with the "know what to eat?" question; "I can't find a suitable option" button (no rating afterwards); task without a fixed budget; new events and owner JSON download (covers most of step 9). Verified in headless Chrome at 393×852: AB choosing, BA giving up, events, page widths.
8c. ✅ Visual refresh (2026-12-18): "Kinrai · กินไรดี?" header, warm background, chili-orange accent, cuisine emoji (chips and card tile, no photos), rating and budget pills, green/amber theme boxes, detail buttons fixed at the bottom, "Part 1 of 2" progress bar. Shared styles in `src/components/ui.ts`, emoji in `src/features/restaurants/cuisineEmoji.ts`. Always light mode. Both experiences get the same polish; no dice animation, so A doesn't look more exciting than B.
8d. ✅ Playful wording (owner request 2026-12-18): Gen Z / silly tone, applied equally to both experiences, but the meaning of the task, the know-what-to-eat question and the 1–5 question is unchanged. Renamed buttons: "Show me another" → "Nah, next one"; "Back to results" → "Nah, back to the list"; "I can't find a suitable option" → "Nothing works for me, I give up 🏳️"; "Let's go here" unchanged. Watch-outs are titled "⚠️ Heads up" (not "red flags", to avoid making minor complaints sound worse). Event names and saved values are unchanged. Info boxes have no outline; only restaurant cards and buttons do.
8e. ✅ English / Thai (2026-12-19): language chosen first on `/study`, saved in a `kinrai-lang` cookie so pages arrive in the right language. Text in `src/i18n/strings.ts`, Thai menus/themes in `src/data/restaurant-details.th.json` (checked: same number of lines as the English), Noto Sans Thai font, Thai search terms (e.g. อาหารเหนือ) work. Events carry `language`. Thai wording reviewed and edited by the owner (2026-12-19).
9. ✅ Event tracking review: all events checked in both languages; owner Download JSON / Clear on `/`.

**Next**
10. ✅ Owner tested it themselves and with one tester (2026-12-19).

**Before real testing (each needs explicit owner approval at that time)**
11. ✅ Remote event store (2026-12-19): Supabase (Singapore, free plan). Table from `supabase/events.sql` (RLS on, server-only inserts). `/api/events` validates and saves; `track()` keeps an outbox and retries; owner demo clicks are not sent. Keys `SUPABASE_URL` / `SUPABASE_SECRET_KEY` in `.env.local` (never committed). Verified with a real P99 run: 27/27 events saved.
12. ✅ Deployed on Vercel (Hobby), live at https://kinrai-flame.vercel.app, auto-deploys from GitHub `paritpt/Kinrai` (private) on every push to `main`. Supabase keys set in Vercel. Participant links: `https://kinrai-flame.vercel.app/study?p=P01&order=AB` (alternate AB/BA). Analysis queries in `supabase/analysis.sql`.
    - While participants are testing (from 2026-12-22): do NOT push app changes, since every push updates the live site and would change conditions mid-study. Only docs/analysis changes.
13. Research docs (2026-12-22): follow-up guide `docs/research/follow-up-guide.md` (EN/TH quick questions + notes template); decision criteria `docs/research/decision-criteria.md` (proposal, owner to confirm before reviewing data).
    Test prep: participant data notice, interview guide, link list (P01 AB, P02 BA, …), full test on a real phone on mobile data.

**Testing and learning**
14. Run about 8 sessions, half AB and half BA.
15. Review behaviour and interviews with the owner; decide what Kinrai becomes next.

**Open decisions to settle before step 13**
- What participants must be told about data (welcome screen text is a placeholder).
- How to ask the after-test questions when nobody is there: short in-app questions at the end, a follow-up chat, or both.

The product owner uses Claude Code and may also use other agents (such as Codex). `CLAUDE.md` imports this file, so every agent starts from the same shared context. Keep project context here, not in agent-specific files.

---

## Final instruction

Build Kinrai to learn whether it solves a real food-decision problem. Optimize for validated user value and clear learning, not for the number of features or lines of code shipped.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
