import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { PetCanvas } from './components/PetCanvas';
import { MoodBars } from './components/MoodBars';
import { DailyQuestPanel } from './components/DailyQuest';
import { Leaderboard } from './components/Leaderboard';
import { useDashboard } from './hooks/useDashboard';
export const App = () => {
    const { loading, refreshing, error, pet, sentiment, highlight, alerts, quest, leaderboard, questMessage, refreshPet, completeQuest, clearQuestMessage, } = useDashboard();
    const alertChips = useMemo(() => alerts.map((alert) => (_jsx("span", { className: "rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600 shadow", children: alert }, alert))), [alerts]);
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-sky-100 via-rose-100 to-amber-100 pb-16", children: _jsxs("div", { className: "mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-8", children: [_jsxs("header", { className: "flex flex-col gap-3 rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-white/50 backdrop-blur", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx("span", { className: "text-xs font-semibold uppercase tracking-wide text-slate-500", children: "Emo-Pet \u00B7 Devvit Hackathon" }), _jsx("h1", { className: "text-3xl font-semibold text-slate-900", children: "Community Mood Monitor" }), _jsx("p", { className: "text-sm text-slate-600", children: "Every comment nudges your subreddit pet toward joy or gloom. Keep the vibes kind to level up cosmetics, unlock buffs, and climb the Healthiest Pets leaderboard." })] }), _jsx("div", { className: "flex flex-wrap items-center gap-2", children: alertChips.length > 0 ? (alertChips) : (_jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-emerald-500", children: "All clear\u2014keep the kindness flowing!" })) }), error ? _jsx("p", { className: "text-sm text-rose-600", children: error }) : null] }), pet ? (_jsx(PetCanvas, { pet: pet, highlight: highlight, onRefresh: refreshPet, refreshing: refreshing })) : (_jsx("div", { className: "rounded-3xl bg-white/70 p-6 text-sm text-slate-600 shadow", children: loading ? 'Booting up Emo-Pet dashboard…' : 'Pet data unavailable right now.' })), pet ? _jsx(MoodBars, { pet: pet, sentiment: sentiment }) : null, _jsx(DailyQuestPanel, { quest: quest, onComplete: async (id) => {
                        await completeQuest(id);
                    }, message: questMessage, onDismissMessage: clearQuestMessage }), _jsx(Leaderboard, { entries: leaderboard, currentSubreddit: pet?.subreddit ?? null })] }) }));
};
//# sourceMappingURL=App.js.map