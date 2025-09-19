import {
  DailyQuest,
  QuestCompletionRequest,
  QuestCompletionResponse,
} from '../../shared/types/api';
import { getSubredditScope, loadOrCreate, scopedKey, writeJson } from './storage';

const createDailyQuest = (subreddit: string): DailyQuest => {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  return {
    id: `heal-${now.toISOString().slice(0, 10)}`,
    title: 'Heal the Emo-Pet',
    description:
      `Share a caring reply in today's check-in thread to boost r/${subreddit}'s pet mood. ` +
      'Tag a friend or drop a wholesome gif! 💖',
    reward: '+25 XP & "Sunrise Scarf" cosmetic',
    expiresAt: expiresAt.toISOString(),
    status: 'pending',
    progress: { current: 0, target: 20 },
    acknowledgementUrl: null,
  };
};

export const loadDailyQuest = async (): Promise<DailyQuest> => {
  const scope = getSubredditScope();
  const key = scopedKey('daily-quest', scope);
  const quest = await loadOrCreate<DailyQuest>(key, () => createDailyQuest(scope));

  if (Date.parse(quest.expiresAt) <= Date.now()) {
    const refreshed = createDailyQuest(scope);
    await writeJson(key, refreshed);
    return refreshed;
  }

  return quest;
};

export const completeDailyQuest = async (
  payload: QuestCompletionRequest
): Promise<QuestCompletionResponse> => {
  const scope = getSubredditScope();
  const key = scopedKey('daily-quest', scope);
  const quest = await loadDailyQuest();

  if (payload.id !== quest.id) {
    return {
      type: 'quest-complete',
      quest,
      message: 'The quest has already cycled—check back for the latest challenge!',
    };
  }

  if (quest.status === 'completed') {
    return {
      type: 'quest-complete',
      quest,
      message: 'Already completed—thanks for keeping the vibes high! 💫',
    };
  }

  const completed: DailyQuest = {
    ...quest,
    status: 'completed',
    progress: {
      ...quest.progress,
      current: quest.progress.target,
    },
    acknowledgementUrl: `https://www.reddit.com/r/${scope}/`,
  };

  await writeJson(key, completed);

  const name = payload.username ? `, ${payload.username}` : '';
  return {
    type: 'quest-complete',
    quest: completed,
    message: `Quest complete${name}! The pet feels your kindness. 🌟`,
  };
};
