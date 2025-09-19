import { HighlightedComment, SubPet } from '../../shared/types/api';
interface PetCanvasProps {
    pet: SubPet;
    highlight: HighlightedComment | null;
    onRefresh: () => void;
    refreshing?: boolean;
}
export declare const PetCanvas: ({ pet, highlight, onRefresh, refreshing }: PetCanvasProps) => import("react/jsx-runtime").JSX.Element;
export {};
