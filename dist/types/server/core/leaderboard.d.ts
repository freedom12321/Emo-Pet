import { LeaderboardResponse } from '../../shared/types/api';
import { SubPet } from '../../shared/types/api';
export declare const loadLeaderboard: () => Promise<LeaderboardResponse>;
export declare const syncLeaderboardWithPet: (pet: SubPet) => Promise<LeaderboardResponse>;
