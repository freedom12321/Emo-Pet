# Emo-Pet: Subreddit-Powered Virtual Pets

Emo-Pet turns a subreddit into a virtual pet whose health, mood, and progression mirror the tone of community conversations. Positive, supportive comments level the pet up and unlock cosmetics; heated threads trigger alerts and daily healing quests.

## Highlights

- Real-time dashboard with animated pet canvas, health/mood gauges, and sentiment breakdowns.
- Daily quest card wired to the backend for completion tracking and community call-to-action text.
- Rolling "Top kind comment" highlight and dynamic alert chips when toxicity spikes or health drops.
- Weekly "Healthiest Pets" leaderboard sharing a global view across subreddits.
- Redis-backed state services for pet progression, sentiment snapshots, quests, highlights, and leaderboard data.

## Project Layout

- `src/client` – Devvit Web React client (dashboard UI and hooks)
  - `components/` – Pet canvas, mood bars, quest panel, leaderboard
  - `hooks/useDashboard.ts` – Orchestrates API calls, polling, and quest actions
- `src/server` – Express server deployed with the app package
  - `core/` – Domain services for sentiment simulation, pet state, quests, highlights, leaderboard
  - `index.ts` – REST API (`/api/pet`, `/api/quest`, `/api/leaderboard`)
- `src/shared` – Shared TypeScript models between client and server
- `design.md` – Product brief used to scope this build

## Prerequisites

- Node.js 22+
- An authenticated Devvit CLI session (`npm run login`)

## Local Development

1. Install dependencies: `npm install`
2. Start the Devvit preview: `npm run dev`
3. Follow the CLI prompts to open the interactive post and watch the dashboard update.
4. Use the "Refresh Mood" button or complete the daily quest to exercise the new APIs.

## Build & Release Commands

- `npm run build` – Bundle both client and server (used for submission uploads)
- `npm run deploy` – Upload a new version to the Developer Platform
- `npm run launch` – Submit the build for review once ready
- `npm run check` – Type-check, lint, and format before committing

## Next Steps for Submission

1. Swap the simulated sentiment service with real Reddit comment ingestion (Cloudflare Worker or Devvit scheduled jobs) and plug in VADER + toxicity scoring.
2. Prepare a polished Interactive Post demo in a public test subreddit and capture a short walkthrough video.
3. Complete the Developer Platform app listing with screenshots, README summary, and links to the demo post.
4. Submit the listing URL plus the demo post URL to the hackathon portal.

Refer to [developers.reddit.com/docs/quickstart](https://developers.reddit.com/docs/quickstart/) for end-to-end deployment instructions.
