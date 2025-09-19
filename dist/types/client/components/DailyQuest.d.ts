import { DailyQuest } from '../../shared/types/api';
interface DailyQuestProps {
    quest: DailyQuest | null;
    onComplete: (questId: string) => Promise<void>;
    message: string | null;
    onDismissMessage: () => void;
}
export declare const DailyQuestPanel: ({ quest, onComplete, message, onDismissMessage, }: DailyQuestProps) => import("react/jsx-runtime").JSX.Element;
export {};
