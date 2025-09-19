export type PetMood = 'ecstatic' | 'happy' | 'okay' | 'sick' | 'critical';

export const PET_MOOD_THRESHOLDS = {
  ecstatic: 60,
  happy: 25,
  okay: -10,
  sick: -40,
} as const;

export interface SubPet {
  subreddit: string;
  moodScore: number; // -100..+100
  health: number; // 0..100
  level: number;
  experience: number; // current XP in level
  experienceToNext: number; // XP needed to level up
  cosmetics: string[];
  activeCosmetic: string | null;
  mood: PetMood;
  statusSince: string; // ISO
  lastUpdated: string; // ISO
}

export interface SentimentSnapshot {
  subreddit: string;
  windowStart: string; // ISO
  windowEnd: string; // ISO
  pos: number; // 0..1
  neu: number; // 0..1
  neg: number; // 0..1
  toxicity: number; // 0..1
  sampleSize: number;
}

export interface HighlightedComment {
  id: string;
  author: string;
  body: string;
  permalink: string;
  score: number;
  createdAt: string; // ISO
}

export interface PetResponse {
  type: 'pet';
  pet: SubPet;
  sentiment: SentimentSnapshot;
  highlight: HighlightedComment | null;
  alerts: string[];
}

export type QuestStatus = 'pending' | 'completed' | 'cooldown';

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  reward: string;
  expiresAt: string;
  status: QuestStatus;
  progress: {
    current: number;
    target: number;
  };
  acknowledgementUrl: string | null;
}

export interface QuestResponse {
  type: 'quest';
  quest: DailyQuest;
}

export interface QuestCompletionRequest {
  id: string;
  username?: string | null;
}

export interface QuestCompletionResponse {
  type: 'quest-complete';
  quest: DailyQuest;
  message: string;
}

export type LeaderboardTrend = 'up' | 'down' | 'steady';

export interface LeaderboardEntry {
  subreddit: string;
  health: number;
  moodScore: number;
  streak: number;
  trend: LeaderboardTrend;
}

export interface LeaderboardResponse {
  type: 'leaderboard';
  weekOf: string;
  entries: LeaderboardEntry[];
}

export interface TickResponse {
  type: 'tick';
  pet: SubPet;
  sentiment: SentimentSnapshot;
}
