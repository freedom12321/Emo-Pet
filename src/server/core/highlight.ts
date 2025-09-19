import { HighlightedComment } from '../../shared/types/api';
import { loadOrCreate, scopedKey, writeJson, getSubredditScope } from './storage';

const sampleComments: ReadonlyArray<Omit<HighlightedComment, 'createdAt'>> = [
  {
    id: 'c_kindness_chain',
    author: 'u/KindnessKeeper',
    body: 'Sending a wave of positivity to everyone here—remember to drink water and take breaks 💧',
    permalink: 'https://reddit.com',
    score: 128,
  },
  {
    id: 'c_care_package',
    author: 'u/CozyCorgi',
    body: 'I dropped off a virtual care package with calming tea and warm socks for our Emo-Pet! ☕🧦',
    permalink: 'https://reddit.com',
    score: 214,
  },
  {
    id: 'c_group_hug',
    author: 'u/SupportSquad',
    body: 'Group hug thread! Reply with something wholesome that happened to you today 💞',
    permalink: 'https://reddit.com',
    score: 176,
  },
];

const pickSample = (): HighlightedComment => {
  const base = sampleComments[Math.floor(Math.random() * sampleComments.length)] ?? null;
  if (!base) {
    throw new Error('Highlight samples are not configured.');
  }
  const createdAt = new Date(Date.now() - Math.floor(Math.random() * 45) * 60 * 1000);
  return {
    ...base,
    createdAt: createdAt.toISOString(),
  };
};

export const loadHighlight = async (): Promise<HighlightedComment> => {
  const scope = getSubredditScope();
  const key = scopedKey('highlight', scope);
  const current = await loadOrCreate<HighlightedComment>(key, pickSample);

  const ageMinutes = (Date.now() - Date.parse(current.createdAt)) / (60 * 1000);
  if (ageMinutes < 30) {
    return current;
  }

  const refreshed = pickSample();
  await writeJson(key, refreshed);
  return refreshed;
};
