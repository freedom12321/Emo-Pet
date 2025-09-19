import { LeaderboardEntry, LeaderboardResponse } from '../../shared/types/api';
import { getSubredditScope, globalKey, loadOrCreate, writeJson } from './storage';
import { SubPet } from '../../shared/types/api';

const startOfWeek = (): string => {
  const now = new Date();
  const day = now.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day; // start week on Monday
  const monday = new Date(now.getTime() + diff * 24 * 60 * 60 * 1000);
  monday.setUTCHours(0, 0, 0, 0);
  return monday.toISOString();
};

const baseEntries = (scope: string): LeaderboardEntry[] => [
  {
    subreddit: scope,
    health: 82,
    moodScore: 28,
    streak: 1,
    trend: 'steady',
  },
  {
    subreddit: 'r/CozyCorner',
    health: 94,
    moodScore: 68,
    streak: 4,
    trend: 'up',
  },
  {
    subreddit: 'r/KindComments',
    health: 90,
    moodScore: 61,
    streak: 3,
    trend: 'up',
  },
  {
    subreddit: 'r/WholesomeMemes',
    health: 88,
    moodScore: 55,
    streak: 2,
    trend: 'steady',
  },
  {
    subreddit: 'r/CoffeeChat',
    health: 74,
    moodScore: 19,
    streak: -1,
    trend: 'down',
  },
];

const createLeaderboard = (scope: string): LeaderboardResponse => ({
  type: 'leaderboard',
  weekOf: startOfWeek(),
  entries: baseEntries(scope),
});

const jitterTrend = (entry: LeaderboardEntry): LeaderboardEntry => {
  const mood = Math.round(entry.moodScore + (Math.random() * 2 - 1) * 6);
  const health = Math.round(Math.min(Math.max(entry.health + (Math.random() * 2 - 1) * 4, 0), 100));
  let trend: LeaderboardEntry['trend'] = entry.trend;
  if (mood > entry.moodScore + 3) {
    trend = 'up';
  } else if (mood < entry.moodScore - 3) {
    trend = 'down';
  } else {
    trend = 'steady';
  }
  return {
    ...entry,
    moodScore: Math.min(Math.max(mood, -100), 100),
    health,
    trend,
  };
};

export const loadLeaderboard = async (): Promise<LeaderboardResponse> => {
  const scope = getSubredditScope();
  const key = globalKey('leaderboard');
  const leaderboard = await loadOrCreate<LeaderboardResponse>(key, () => createLeaderboard(scope));

  if (leaderboard.weekOf !== startOfWeek()) {
    const refreshed = createLeaderboard(scope);
    await writeJson(key, refreshed);
    return refreshed;
  }

  const entries = leaderboard.entries.map((entry) =>
    entry.subreddit === scope ? entry : jitterTrend(entry)
  );

  const updated: LeaderboardResponse = {
    ...leaderboard,
    entries,
  };

  await writeJson(key, updated);
  return updated;
};

export const syncLeaderboardWithPet = async (pet: SubPet): Promise<LeaderboardResponse> => {
  const leaderboard = await loadLeaderboard();
  const key = globalKey('leaderboard');

  const target = leaderboard.entries.find((entry) => entry.subreddit === pet.subreddit);
  const syncedEntry: LeaderboardEntry = {
    subreddit: pet.subreddit,
    health: pet.health,
    moodScore: pet.moodScore,
    streak: target ? target.streak : 1,
    trend: pet.moodScore >= (target?.moodScore ?? 0) ? 'up' : 'down',
  };

  if (target) {
    const updatedEntries = leaderboard.entries.map((entry) =>
      entry.subreddit === pet.subreddit ? syncedEntry : entry
    );
    const sorted = updatedEntries.sort((a, b) => b.health - a.health);
    const updated: LeaderboardResponse = { ...leaderboard, entries: sorted };
    await writeJson(key, updated);
    return updated;
  }

  const expanded = [...leaderboard.entries, syncedEntry].sort((a, b) => b.health - a.health);
  const updated: LeaderboardResponse = { ...leaderboard, entries: expanded.slice(0, 10) };
  await writeJson(key, updated);
  return updated;
};
