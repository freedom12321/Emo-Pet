import { SentimentSnapshot } from '../../shared/types/api';
import { getSubredditScope, loadOrCreate, scopedKey, writeJson } from './storage';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

const jitter = (value: number, amplitude: number): number =>
  value + (Math.random() * 2 - 1) * amplitude;

const defaultSnapshot = (subreddit: string): SentimentSnapshot => {
  const now = new Date();
  const windowStart = new Date(now.getTime() - 60 * 60 * 1000);
  return {
    subreddit,
    windowStart: windowStart.toISOString(),
    windowEnd: now.toISOString(),
    pos: 0.64,
    neu: 0.23,
    neg: 0.13,
    toxicity: 0.08,
    sampleSize: 58,
  };
};

export const loadSentimentSnapshot = async (): Promise<SentimentSnapshot> => {
  const scope = getSubredditScope();
  const key = scopedKey('sentiment', scope);
  return loadOrCreate<SentimentSnapshot>(key, () => defaultSnapshot(scope));
};

export const simulateSentimentTick = async (): Promise<SentimentSnapshot> => {
  const scope = getSubredditScope();
  const key = scopedKey('sentiment', scope);
  const snapshot = await loadSentimentSnapshot();
  const now = new Date();
  const windowStart = new Date(now.getTime() - 60 * 60 * 1000);

  let pos = clamp(jitter(snapshot.pos, 0.05), 0.1, 0.9);
  let neg = clamp(jitter(snapshot.neg, 0.04), 0.05, 0.7);
  let neu = clamp(1 - pos - neg, 0.05, 0.8);

  // Renormalize if rounding pushed totals over 1
  const total = pos + neg + neu;
  if (total > 1) {
    pos /= total;
    neg /= total;
    neu = clamp(1 - pos - neg, 0.05, 0.8);
  }

  let toxicity = clamp(jitter(snapshot.toxicity, 0.02), 0.01, 0.6);
  if (toxicity > neg) {
    toxicity = clamp(neg * 0.85, 0.01, 0.5);
  }

  const sampleBase = snapshot.sampleSize || 40;
  const sampleSize = clamp(Math.round(sampleBase * (0.85 + Math.random() * 0.4)), 20, 400);

  const updated: SentimentSnapshot = {
    subreddit: scope,
    windowStart: windowStart.toISOString(),
    windowEnd: now.toISOString(),
    pos,
    neu,
    neg,
    toxicity,
    sampleSize,
  };

  await writeJson(key, updated);
  return updated;
};
