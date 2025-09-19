import { SentimentSnapshot, SubPet } from '../../shared/types/api';
interface MoodBarsProps {
    pet: SubPet;
    sentiment: SentimentSnapshot | null;
}
export declare const MoodBars: ({ pet, sentiment }: MoodBarsProps) => import("react/jsx-runtime").JSX.Element;
export {};
