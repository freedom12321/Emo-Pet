import { HighlightedComment, SubPet } from '../../shared/types/api';

const moodConfig: Record<SubPet['mood'], { label: string; emoji: string; gradient: string }> = {
  ecstatic: {
    label: 'Ecstatic',
    emoji: '✨',
    gradient: 'from-amber-200 via-pink-200 to-purple-200',
  },
  happy: {
    label: 'Happy',
    emoji: '😊',
    gradient: 'from-sky-200 via-emerald-200 to-lime-200',
  },
  okay: {
    label: 'Okay',
    emoji: '😌',
    gradient: 'from-slate-200 via-gray-200 to-slate-100',
  },
  sick: {
    label: 'Under the Weather',
    emoji: '🤒',
    gradient: 'from-yellow-100 via-amber-100 to-red-100',
  },
  critical: {
    label: 'Critical',
    emoji: '😢',
    gradient: 'from-red-200 via-rose-200 to-orange-200',
  },
};

const formatRelativeTime = (iso: string): string => {
  const deltaMs = Date.now() - Date.parse(iso);
  if (Number.isNaN(deltaMs) || !Number.isFinite(deltaMs)) {
    return 'just now';
  }
  const minutes = Math.floor(deltaMs / (60 * 1000));
  if (minutes <= 1) {
    return 'just now';
  }
  if (minutes < 60) {
    return `${minutes}m ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

interface PetCanvasProps {
  pet: SubPet;
  highlight: HighlightedComment | null;
  onRefresh: () => void;
  refreshing?: boolean;
}

export const PetCanvas = ({ pet, highlight, onRefresh, refreshing = false }: PetCanvasProps) => {
  const mood = moodConfig[pet.mood];
  const experiencePct = Math.round((pet.experience / pet.experienceToNext) * 100);

  return (
    <div className="relative flex flex-col gap-4 rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-white/50 backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:w-1/2">
          <div
            className={`relative grid h-48 w-48 place-items-center rounded-full bg-gradient-to-br ${mood.gradient} shadow-lg transition-transform`}
          >
            <span className="text-6xl" aria-label={`${mood.label} mood`}>
              {mood.emoji}
            </span>
            <div className="absolute -bottom-3 flex gap-2 text-xs font-medium text-slate-600">
              {pet.cosmetics.map((item) => (
                <span
                  key={item}
                  className={`rounded-full bg-white/80 px-2 py-1 shadow ${
                    item === pet.activeCosmetic
                      ? 'border border-amber-400 text-amber-600'
                      : 'text-slate-500'
                  }`}
                >
                  {item.replace(/-/g, ' ')}
                </span>
              ))}
            </div>
          </div>
          <button
            className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:opacity-60"
            onClick={onRefresh}
            disabled={refreshing}
          >
            {refreshing ? 'Refreshing…' : 'Refresh Mood'}
          </button>
          <p className="text-xs text-slate-500">
            Last updated {formatRelativeTime(pet.lastUpdated)}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-3 sm:w-1/2">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              r/{pet.subreddit}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">Emo-Pet Status</h2>
            <p className="mt-2 text-sm text-slate-600">
              Mood: <span className="font-semibold text-slate-900">{mood.label}</span> (
              {pet.moodScore}) · Level {pet.level}
            </p>
            <p className="text-sm text-slate-600">
              XP {pet.experience}/{pet.experienceToNext} ({experiencePct}%)
            </p>
          </div>

          {highlight ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900">
              <p className="font-semibold">Top kind comment of the hour</p>
              <p className="mt-2 max-h-20 overflow-hidden text-emerald-800">{highlight.body}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-emerald-700">
                <span>@{highlight.author}</span>
                <span>{formatRelativeTime(highlight.createdAt)}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600">
              Kind comments will appear here once the community joins in.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
