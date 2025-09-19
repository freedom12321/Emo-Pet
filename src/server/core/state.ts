import { SubPet, SentimentSnapshot } from '../../shared/types/api';
import { loadOrCreate, scopedKey, writeJson, getSubredditScope } from './storage';
import { resolveMood } from './mood';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const defaultPet = (subreddit: string): SubPet => {
  const now = new Date().toISOString();
  return {
    subreddit,
    moodScore: 28,
    health: 82,
    level: 3,
    experience: 45,
    experienceToNext: 90,
    cosmetics: ['default', 'leaf-cape'],
    activeCosmetic: 'default',
    mood: 'happy',
    statusSince: now,
    lastUpdated: now,
  };
};

export const loadPetState = async (): Promise<SubPet> => {
  const scope = getSubredditScope();
  const key = scopedKey('pet-state', scope);
  return loadOrCreate<SubPet>(key, () => defaultPet(scope));
};

const persistPetState = async (pet: SubPet): Promise<void> => {
  const key = scopedKey('pet-state', pet.subreddit);
  await writeJson(key, pet);
};

const healthDeltaFromMood = (score: number): number => {
  if (score >= 60) {
    return 4;
  }
  if (score >= 25) {
    return 2;
  }
  if (score >= -10) {
    return 0;
  }
  if (score >= -40) {
    return -3;
  }
  return -6;
};

const experienceGainFromSentiment = (snapshot: SentimentSnapshot): number => {
  const netPositivity = snapshot.pos - snapshot.toxicity * 1.5;
  if (netPositivity <= 0) {
    return 0;
  }
  return Math.round(netPositivity * 30);
};

const experienceToNextLevel = (currentTarget: number, levelUps: number): number => {
  let target = currentTarget;
  for (let i = 0; i < levelUps; i += 1) {
    target = clamp(Math.round(target * 1.2), 60, 220);
  }
  return target;
};

export const updatePetFromSentiment = async (snapshot: SentimentSnapshot): Promise<SubPet> => {
  const pet = await loadPetState();
  const rawScore = (snapshot.pos - snapshot.toxicity * 1.4) * 100;
  const moodScore = clamp(Math.round(rawScore), -100, 100);
  const newMood = resolveMood(moodScore);
  const nowIso = new Date().toISOString();

  const healthDelta = healthDeltaFromMood(moodScore);
  const health = clamp(pet.health + healthDelta, 0, 100);

  let experience = pet.experience + experienceGainFromSentiment(snapshot);
  let experienceToNext = pet.experienceToNext;
  let level = pet.level;
  let levelUps = 0;

  while (experience >= experienceToNext) {
    experience -= experienceToNext;
    level += 1;
    levelUps += 1;
  }

  if (levelUps > 0) {
    experienceToNext = experienceToNextLevel(experienceToNext, levelUps);
  }

  const updated: SubPet = {
    ...pet,
    moodScore,
    mood: newMood,
    health,
    level,
    experience,
    experienceToNext,
    statusSince: newMood === pet.mood ? pet.statusSince : nowIso,
    lastUpdated: nowIso,
  };

  await persistPetState(updated);
  return updated;
};
