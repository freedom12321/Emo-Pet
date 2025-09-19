import { LeaderboardEntry } from '../../shared/types/api';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentSubreddit: string | null;
}

const trendSymbol: Record<
  LeaderboardEntry['trend'],
  { icon: string; label: string; className: string }
> = {
  up: { icon: '▲', label: 'Rising', className: 'text-emerald-600' },
  down: { icon: '▼', label: 'Cooling', className: 'text-rose-600' },
  steady: { icon: '▬', label: 'Steady', className: 'text-slate-500' },
};

export const Leaderboard = ({ entries, currentSubreddit }: LeaderboardProps) => {
  if (entries.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600 shadow">
        Leaderboard will populate after the first refresh.
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white/70 p-6 shadow-lg ring-1 ring-white/40 backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Weekly Healthiest Pets
          </p>
          <h3 className="text-xl font-semibold text-slate-900">Top 10 Subreddits</h3>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">Subreddit</th>
              <th className="px-4 py-3 text-left">Health</th>
              <th className="px-4 py-3 text-left">Mood</th>
              <th className="px-4 py-3 text-left">Trend</th>
              <th className="px-4 py-3 text-left">Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map((entry) => {
              const trend = trendSymbol[entry.trend];
              const isCurrent = currentSubreddit
                ? entry.subreddit.toLowerCase() === currentSubreddit.toLowerCase()
                : false;
              return (
                <tr
                  key={entry.subreddit}
                  className={
                    isCurrent ? 'bg-amber-50/70 font-semibold text-amber-800' : 'text-slate-700'
                  }
                >
                  <td className="px-4 py-3">
                    {isCurrent ? (
                      <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold uppercase text-amber-700">
                        your pet
                      </span>
                    ) : null}{' '}
                    {entry.subreddit}
                  </td>
                  <td className="px-4 py-3">{entry.health}</td>
                  <td className="px-4 py-3">{entry.moodScore}</td>
                  <td className="px-4 py-3 text-slate-600">
                    <span className={trend.className}>
                      {trend.icon} {trend.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {entry.streak >= 0 ? `+${entry.streak}` : entry.streak}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
