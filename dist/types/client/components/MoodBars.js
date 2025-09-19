import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const ProgressBar = ({ value, color, label, suffix = '%', }) => (_jsxs("div", { children: [_jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-slate-600", children: [_jsx("span", { children: label }), _jsxs("span", { children: [Math.round(value), suffix] })] }), _jsx("div", { className: "mt-1 h-2 w-full rounded-full bg-slate-200", children: _jsx("div", { className: `h-full rounded-full ${color}`, style: { width: `${Math.max(0, Math.min(100, value))}%` } }) })] }));
export const MoodBars = ({ pet, sentiment }) => {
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
    return (_jsxs("div", { className: "grid gap-4 rounded-3xl bg-white/70 p-6 shadow ring-1 ring-white/40 backdrop-blur sm:grid-cols-2", children: [_jsxs("div", { className: "flex flex-col gap-4", children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-wide text-slate-500", children: "Pet Vital Signs" }), _jsx(ProgressBar, { value: pet.health, color: "bg-emerald-500", label: "Health" }), _jsx(ProgressBar, { value: moodPercent, color: "bg-sky-500", label: "Mood Stability" }), _jsx(ProgressBar, { value: xpPercent, color: "bg-purple-500", label: "Level Progress" })] }), _jsxs("div", { className: "flex flex-col gap-4", children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-wide text-slate-500", children: "Sentiment Snapshot (last hour)" }), sentimentBlocks.length > 0 ? (sentimentBlocks.map((entry) => (_jsx(ProgressBar, { value: entry.value, color: entry.color, label: entry.label }, entry.label)))) : (_jsx("p", { className: "text-sm text-slate-500", children: "Sentiment data will appear after the first refresh." }))] })] }));
};
//# sourceMappingURL=MoodBars.js.map