export type PetMood = 'ecstatic' | 'happy' | 'okay' | 'sick' | 'critical';
export declare const PET_MOOD_THRESHOLDS: {
    readonly ecstatic: 60;
    readonly happy: 25;
    readonly okay: -10;
    readonly sick: -40;
};
export interface SubPet {
    subreddit: string;
    moodScore: number;
    health: number;
    level: number;
    experience: number;
    experienceToNext: number;
    cosmetics: string[];
    activeCosmetic: string | null;
    mood: PetMood;
    statusSince: string;
    lastUpdated: string;
}
export interface SentimentSnapshot {
    subreddit: string;
    windowStart: string;
    windowEnd: string;
    pos: number;
    neu: number;
    neg: number;
    toxicity: number;
    sampleSize: number;
}
export interface HighlightedComment {
    id: string;
    author: string;
    body: string;
    permalink: string;
    score: number;
    createdAt: string;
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
