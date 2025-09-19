import { SubPet, SentimentSnapshot } from '../../shared/types/api';
export declare const loadPetState: () => Promise<SubPet>;
export declare const updatePetFromSentiment: (snapshot: SentimentSnapshot) => Promise<SubPet>;
