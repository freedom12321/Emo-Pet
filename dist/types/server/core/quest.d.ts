import { DailyQuest, QuestCompletionRequest, QuestCompletionResponse } from '../../shared/types/api';
export declare const loadDailyQuest: () => Promise<DailyQuest>;
export declare const completeDailyQuest: (payload: QuestCompletionRequest) => Promise<QuestCompletionResponse>;
