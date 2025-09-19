import { DailyQuest } from '../../shared/types/api';

const formatCountdown = (iso: string): string => {
  const delta = Date.parse(iso) - Date.now();
  if (!Number.isFinite(delta) || Number.isNaN(delta) || delta <= 0) {
    return 'expires soon';
  }
  const minutes = Math.floor(delta / (60 * 1000));
  if (minutes < 60) {
    return `${minutes}m left`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    const mins = minutes - hours * 60;
    return `${hours}h ${mins}m left`;
  }
  const days = Math.floor(hours / 24);
  const remHours = hours - days * 24;
  return `${days}d ${remHours}h left`;
};

interface DailyQuestProps {
  quest: DailyQuest | null;
  onComplete: (questId: string) => Promise<void>;
  message: string | null;
  onDismissMessage: () => void;
}

export const DailyQuestPanel = ({
  quest,
  onComplete,
  message,
  onDismissMessage,
}: DailyQuestProps) => {
  if (!quest) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600 shadow">
        Daily quest data is loading...
      </div>
    );
  }

  const target = quest.progress.target || 1;
  const progressPercent = Math.round((quest.progress.current / target) * 100);
  const canComplete = quest.status === 'pending';

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-rose-100 via-orange-100 to-amber-100 p-6 shadow-lg">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-rose-500">
          Daily Quest
        </span>
        <h3 className="text-xl font-semibold text-slate-900">{quest.title}</h3>
        <p className="text-sm text-slate-700">{quest.description}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="font-medium text-rose-700">Reward: {quest.reward}</span>
        <span className="text-rose-600">{formatCountdown(quest.expiresAt)}</span>
      </div>
      <div>
        <div className="flex items-center justify-between text-xs font-medium text-rose-700">
          <span>
            Progress {quest.progress.current}/{quest.progress.target}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="mt-1 h-2 w-full rounded-full bg-white/60">
          <div
            className="h-full rounded-full bg-rose-500"
            style={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:opacity-60"
          disabled={!canComplete}
          onClick={() => onComplete(quest.id)}
        >
          {quest.status === 'completed' ? 'Quest Completed' : 'I Did the Quest'}
        </button>
        {quest.acknowledgementUrl ? (
          <a
            className="text-sm font-medium text-slate-800 underline"
            href={quest.acknowledgementUrl}
            target="_blank"
            rel="noreferrer"
          >
            View participation thread
          </a>
        ) : null}
      </div>
      {message ? (
        <div className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-2 text-sm text-slate-700">
          <span>{message}</span>
          <button
            className="text-xs font-semibold uppercase text-rose-600"
            onClick={onDismissMessage}
          >
            dismiss
          </button>
        </div>
      ) : null}
    </div>
  );
};
