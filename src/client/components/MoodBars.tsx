import { SentimentSnapshot, SubPet } from '../../shared/types/api';

interface MoodBarsProps {
  pet: SubPet;
  sentiment: SentimentSnapshot | null;
}

const ProgressBar = ({
  value,
  color,
  label,
  suffix = '%',
}: {
  value: number;
  color: string;
  label: string;
  suffix?: string;
}) => (
  <div>
    <div className="flex items-center justify-between text-xs font-medium text-slate-600">
      <span>{label}</span>
      <span>
        {Math.round(value)}
        {suffix}
      </span>
    </div>
    <div className="mt-1 h-2 w-full rounded-full bg-slate-200">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  </div>
);

export const MoodBars = ({ pet, sentiment }: MoodBarsProps) => {
  const moodPercent = ((pet.moodScore + 100) / 200) * 100;
  const xpPercent = (pet.experience / pet.experienceToNext) * 100;

  const sentimentBlocks = sentiment
    ? [
        { label: 'Positive', value: sentiment.pos * 100, color: 'bg-emerald-400' },
        { label: 'Neutral', value: sentiment.neu * 100, color: 'bg-slate-400' },
        { label: 'Negative', value: sentiment.neg * 100, color: 'bg-amber-400' },
        { label: 'Toxicity', value: sentiment.toxicity * 100, color: 'bg-rose-400' },
      ]
    : [];

  return (
    <div className="grid gap-4 rounded-3xl bg-white/70 p-6 shadow ring-1 ring-white/40 backdrop-blur sm:grid-cols-2">
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Pet Vital Signs
        </h3>
        <ProgressBar value={pet.health} color="bg-emerald-500" label="Health" />
        <ProgressBar value={moodPercent} color="bg-sky-500" label="Mood Stability" />
        <ProgressBar value={xpPercent} color="bg-purple-500" label="Level Progress" />
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Sentiment Snapshot (last hour)
        </h3>
        {sentimentBlocks.length > 0 ? (
          sentimentBlocks.map((entry) => (
            <ProgressBar
              key={entry.label}
              value={entry.value}
              color={entry.color}
              label={entry.label}
            />
          ))
        ) : (
          <p className="text-sm text-slate-500">
            Sentiment data will appear after the first refresh.
          </p>
        )}
      </div>
    </div>
  );
};
