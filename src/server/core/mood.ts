import { PET_MOOD_THRESHOLDS, PetMood } from '../../shared/types/api';

export const resolveMood = (score: number): PetMood => {
  if (score >= PET_MOOD_THRESHOLDS.ecstatic) {
    return 'ecstatic';
  }
  if (score >= PET_MOOD_THRESHOLDS.happy) {
    return 'happy';
  }
  if (score >= PET_MOOD_THRESHOLDS.okay) {
    return 'okay';
  }
  if (score >= PET_MOOD_THRESHOLDS.sick) {
    return 'sick';
  }
  return 'critical';
};
