import { useMemo } from 'react';
import { PetCanvas } from './components/PetCanvas';
import { MoodBars } from './components/MoodBars';
import { DailyQuestPanel } from './components/DailyQuest';
import { Leaderboard } from './components/Leaderboard';
import { useDashboard } from './hooks/useDashboard';

export const App = () => {
  const {
    loading,
    refreshing,
    error,
    pet,
    sentiment,
    highlight,
    alerts,
    quest,
    leaderboard,
    questMessage,
    refreshPet,
    completeQuest,
    clearQuestMessage,
  } = useDashboard();

  const alertChips = useMemo(
    () =>
      alerts.map((alert) => (
        <span
          key={alert}
          className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600 shadow"
        >
          {alert}
        </span>
      )),
    [alerts]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-rose-100 to-amber-100 pb-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-8">
        <header className="flex flex-col gap-3 rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-white/50 backdrop-blur">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Emo-Pet · Devvit Hackathon
            </span>
            <h1 className="text-3xl font-semibold text-slate-900">Community Mood Monitor</h1>
            <p className="text-sm text-slate-600">
              Every comment nudges your subreddit pet toward joy or gloom. Keep the vibes kind to
              level up cosmetics, unlock buffs, and climb the Healthiest Pets leaderboard.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {alertChips.length > 0 ? (
              alertChips
            ) : (
              <span className="text-xs font-medium uppercase tracking-wide text-emerald-500">
                All clear—keep the kindness flowing!
              </span>
            )}
          </div>
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        </header>

        {pet ? (
          <PetCanvas
            pet={pet}
            highlight={highlight}
            onRefresh={refreshPet}
            refreshing={refreshing}
          />
        ) : (
          <div className="rounded-3xl bg-white/70 p-6 text-sm text-slate-600 shadow">
            {loading ? 'Booting up Emo-Pet dashboard…' : 'Pet data unavailable right now.'}
          </div>
        )}

        {pet ? <MoodBars pet={pet} sentiment={sentiment} /> : null}

        <DailyQuestPanel
          quest={quest}
          onComplete={async (id) => {
            await completeQuest(id);
          }}
          message={questMessage}
          onDismissMessage={clearQuestMessage}
        />

        <Leaderboard entries={leaderboard} currentSubreddit={pet?.subreddit ?? null} />
      </div>
    </div>
  );
};
