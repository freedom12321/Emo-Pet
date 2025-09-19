import { context, redis } from '@devvit/web/server';

const DEFAULT_SCOPE = 'local-dev';

export const getSubredditScope = (): string => context.subredditName ?? DEFAULT_SCOPE;

export const scopedKey = (suffix: string, scope: string = getSubredditScope()): string =>
  `emo-pet:${scope}:${suffix}`;

export const globalKey = (suffix: string): string => `emo-pet:global:${suffix}`;

export const readJson = async <T>(key: string): Promise<T | null> => {
  const raw = await redis.get(key);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Failed to parse JSON for ${key}`, error);
    return null;
  }
};

export const writeJson = async <T>(key: string, value: T): Promise<void> => {
  await redis.set(key, JSON.stringify(value));
};

export const loadOrCreate = async <T>(key: string, factory: () => T): Promise<T> => {
  const existing = await readJson<T>(key);
  if (existing) {
    return existing;
  }
  const created = factory();
  await writeJson(key, created);
  return created;
};
