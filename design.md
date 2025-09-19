1) What we’re building (tight scope that scores)

Emo-Pet: A subreddit-native virtual pet whose mood/health evolves from the community’s comments.

Positive & supportive comments → pet thrives, levels up, unlocks cosmetics.

Heated/hostile threads → pet gets sick/sad; community must “heal” it via kind replies or daily mini-quests.

Weekly cross-subreddit ladder: “Healthiest Pets on Reddit.”

Why this fits & scores:

UGC is central (comments/posts directly drive the game). 


Daily/recurring content via rolling sentiment windows, daily quests, weekly events, & a ladder. 


Devvit Web + Interactive Posts (exactly what the hackathon asks for). 


We’ll keep it polished & near-GA: a clean UI, README, app listing, demo post, and simple onboarding. 


2) Must-hit submission checklist

App listing URL from Developer Platform (after upload). Include a clear README. 


Demo post link in a public test subreddit (or install the reviewer-access app). Judges review on desktop. 


Optional but helpful: 60–90s demo video & feedback form for the bonus prize. 


Comply with Devvit Rules. 

3) Architecture (simple & shippable)

Front end (Devvit Web + React/Phaser):

Interactive Post canvas renders the pet sprite, health/mood bars, and UI (cosmetics, quests, ladder).

Lightweight animation with Phaser or pure React spritesheets.

Back end (edge/serverless):

A tiny API (Cloudflare Workers / Vercel / Fly) that:

Pulls recent comments per subreddit (Reddit API via Devvit or service call).

Runs fast sentiment & toxicity scoring.

Start with VADER (fast) + toxic-bert (HF inference API or on your server) for a toxicity gate.

If time: swap VADER with a small HF pipeline (e.g., distilroberta-sst2) for better nuance.

Aggregates to a rolling score: mood = w₁·positivity − w₂·toxicity over last N hours (decay).

Persists state (KV/SQLite/Firestore).

Rate-limited cron (every 10–15 min) to refresh scores & update pet state.

Data model (minimal):

SubPet {
  subreddit: string
  moodScore: float  // -100..+100 (decayed)
  health: int       // 0..100
  level: int
  cosmetics: string[]  // unlocked ids
  lastUpdated: ISO datetime
}
SentimentSnapshot {
  subreddit: string
  windowStart, windowEnd
  pos, neu, neg, toxicity   // normalized 0..1
  sampleSize: int
}

4) Game mechanics (polished + “Reddit-y”)

Core loop (always on):

Every refresh: compute moodScore → map to pet state (e.g., Ecstatic / Happy / Okay / Sick / Critical).

Show a feed overlay: “Top kind comment of the hour,” “Heated thread alert,” etc. (drives discussion).

Daily quests (recurring content):

“Heal the pet: reply with a helpful tip” → rewards community flair or pet cosmetics.

“Kindness chain”: if a comment chain hits X positive ratio, pet gains a shield for 24h.

UGC boosters (to win UGC category):

Image drops: let users submit a tiny fan-art sticker (reviewed via mod queue or auto-filters) that can stick to the pet’s habitat.

Emote crafting: users combine emojis in a comment (e.g., :seed: + :water:) to craft a buff that temporarily boosts mood if the thread stays civil.

Cross-sub competition:

Weekly Healthiest Pets Leaderboard (top 10 subs).

Seasonal events (Halloween “spook-o-meter,” Winter “warmth drive”) to encourage positive content waves.

5) Sentiment/Moderation plan (fast + safe)

Phase 1 (ship fast):

Sentiment: VADER (lexicon) for polarity ∈ [−1, +1].

Toxicity: unitary/toxic-bert small-model thresholding.

Phase 2 (if time):

Replace VADER with HF DistilRoBERTa-SST2 or a Reddit-tuned compact model.

Add anti-spam & bot filtering, and simple language detection to skip unsupported languages.

This balances accuracy & cost, and it’s well-trodden (tons of Reddit sentiment guides/pipelines exist)

6) Dev plan you can follow today (T-minus one day)

A. Create the app

Follow Devvit Web Quickstart → scaffold a React template. 


Implement a single Interactive Post that renders the pet panel (sprite + bars + “Heal” button that opens a modal with today’s quest). 


Add a clean README (how to play, how scoring works, links to demo post).

B. Backend & scoring
4) Spin up a Cloudflare Worker (or Vercel serverless).
5) Endpoint /score/:subreddit → pulls last N minutes of comments (API) and returns {pos, neg, tox, mood}.
6) Cron job (Worker Scheduled/Queue) to compute and persist SubPet.

C. Game logic & UI polish
7) State machine mapping moodScore → 5 visual states; preload 5 sprite sheets.
8) Implement Daily Quest modal (simple write-up + “I participated” button that posts templated comment into a thread).
9) Add Leaderboard view (top 10 by weekly health average).

D. Submission
10) Upload app to the Developer Platform to get app listing URL.
11) Create a public test subreddit and demo post running your app; confirm desktop works.
12) (Optional) Record a 60–90s video.
13) Submit app listing + demo post link on Devpost (meets What to Submit). 


7) Judging-rubric mapping (make it obvious)

Delightful UX: soft animations, playful copy, crisp icons, no clutter. 


Polish: stable refresh; obvious onboarding tooltip; README with clear rules; error-state illustrations. 


Reddit-y: showcases comments, highlights top wholesome replies, weekly megathread integration. 


UGC/Daily: fan-art stickers + emote crafting + daily quests + weekly ladder. 


8) Implementation notes & guardrails

Respect Devvit Rules (no scraping private data; safe content; rate limits; transparent behavior). 


Cache aggressively; sentiment windows (e.g., 6h half-life) to smooth spikes.

Fallback if API fails: freeze pet state with a toast “Taking a nap—back soon.”

Accessibility: keyboard focus rings; alt text for sprites; motion-reduced mode.

9) Directory sketch
/app
  /src
    /components
      PetCanvas.tsx
      MoodBars.tsx
      Leaderboard.tsx
      DailyQuest.tsx
    /lib
      api.ts           // fetch to Worker
      scoringMap.ts    // mood → sprite, colors
    main.tsx
  devvit.config.ts
/worker
  index.ts            // /score, /leaderboard, cron
  reddit.ts           // comment fetch helpers
  sentiment.ts        // VADER + toxicity model
README.md

10) README outline (copy-paste ready)

Title: Emo-Pet: Subreddit-Powered Virtual Pets

How it works (1 paragraph).

Play: Open the Demo Post → watch mood change; complete Daily Quest; peek the Ladder.

Scoring: rolling 24h window, exponential decay; mood = pos − tox.

Tech: Devvit Web (React), Worker (sentiment + storage).

Links: App listing URL, demo post URL, video (optional).