import { context, reddit } from '@devvit/web/server';

type ExtendedContext = {
  subredditName?: string | null;
  installation?: { subredditName?: string | null } | null;
  post?: { subredditName?: string | null } | null;
};

const resolveSubredditName = (): string => {
  const ctx = context as ExtendedContext;
  const name =
    ctx.subredditName ?? ctx.installation?.subredditName ?? ctx.post?.subredditName ?? null;

  if (!name || name.trim().length === 0) {
    throw new Error('Unable to determine subreddit name for post creation');
  }

  return name;
};

export const createPost = async () => {
  const subredditName = resolveSubredditName();

  return await reddit.submitCustomPost({
    splash: {
      appDisplayName: 'Emo-Pet Health Pulse',
    },
    subredditName,
    title: 'Emo-Pet Daily Health Check-in',
  });
};
