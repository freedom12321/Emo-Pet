import { context, redis } from '@devvit/web/server';
const DEFAULT_SCOPE = 'local-dev';
export const getSubredditScope = () => context.subredditName ?? DEFAULT_SCOPE;
export const scopedKey = (suffix, scope = getSubredditScope()) => `emo-pet:${scope}:${suffix}`;
export const globalKey = (suffix) => `emo-pet:global:${suffix}`;
export const readJson = async (key) => {
    const raw = await redis.get(key);
    if (!raw) {
        return null;
    }
    try {
        return JSON.parse(raw);
    }
    catch (error) {
        console.error(`Failed to parse JSON for ${key}`, error);
        return null;
    }
};
export const writeJson = async (key, value) => {
    await redis.set(key, JSON.stringify(value));
};
export const loadOrCreate = async (key, factory) => {
    const existing = await readJson(key);
    if (existing) {
        return existing;
    }
    const created = factory();
    await writeJson(key, created);
    return created;
};
//# sourceMappingURL=storage.js.map