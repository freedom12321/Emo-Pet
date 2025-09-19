import { LeaderboardEntry } from '../../shared/types/api';
interface LeaderboardProps {
    entries: LeaderboardEntry[];
    currentSubreddit: string | null;
}
export declare const Leaderboard: ({ entries, currentSubreddit }: LeaderboardProps) => import("react/jsx-runtime").JSX.Element;
export {};
