import { DailyQuest, HighlightedComment, LeaderboardEntry, QuestCompletionResponse, SentimentSnapshot, SubPet } from '../../shared/types/api';
export declare const useDashboard: () => {
    readonly refreshAll: () => Promise<void>;
    readonly refreshPet: () => Promise<void>;
    readonly completeQuest: (questId: string) => Promise<QuestCompletionResponse | null>;
    readonly clearQuestMessage: () => void;
    readonly loading: boolean;
    readonly refreshing: boolean;
    readonly error: string | null;
    readonly pet: SubPet | null;
    readonly sentiment: SentimentSnapshot | null;
    readonly highlight: HighlightedComment | null;
    readonly alerts: string[];
    readonly quest: DailyQuest | null;
    readonly leaderboard: LeaderboardEntry[];
    readonly questMessage: string | null;
};
