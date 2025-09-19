import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const trendSymbol = {
    up: { icon: '▲', label: 'Rising', className: 'text-emerald-600' },
    down: { icon: '▼', label: 'Cooling', className: 'text-rose-600' },
    steady: { icon: '▬', label: 'Steady', className: 'text-slate-500' },
};
export const Leaderboard = ({ entries, currentSubreddit }) => {
    if (entries.length === 0) {
        return (_jsx("div", { className: "rounded-3xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600 shadow", children: "Leaderboard will populate after the first refresh." }));
    }
    return (_jsxs("div", { className: "rounded-3xl bg-white/70 p-6 shadow-lg ring-1 ring-white/40 backdrop-blur", children: [_jsx("div", { className: "flex items-center justify-between", children: _jsxs("div", { children: [_jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-slate-500", children: "Weekly Healthiest Pets" }), _jsx("h3", { className: "text-xl font-semibold text-slate-900", children: "Top 10 Subreddits" })] }) }), _jsx("div", { className: "mt-4 overflow-hidden rounded-2xl border border-slate-200", children: _jsxs("table", { className: "min-w-full divide-y divide-slate-200 text-sm", children: [_jsx("thead", { className: "bg-slate-50 text-xs uppercase tracking-wide text-slate-500", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3 text-left", children: "Subreddit" }), _jsx("th", { className: "px-4 py-3 text-left", children: "Health" }), _jsx("th", { className: "px-4 py-3 text-left", children: "Mood" }), _jsx("th", { className: "px-4 py-3 text-left", children: "Trend" }), _jsx("th", { className: "px-4 py-3 text-left", children: "Streak" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-100", children: entries.map((entry) => {
                                const trend = trendSymbol[entry.trend];
                                const isCurrent = currentSubreddit
                                    ? entry.subreddit.toLowerCase() === currentSubreddit.toLowerCase()
                                    : false;
                                return (_jsxs("tr", { className: isCurrent ? 'bg-amber-50/70 font-semibold text-amber-800' : 'text-slate-700', children: [_jsxs("td", { className: "px-4 py-3", children: [isCurrent ? (_jsx("span", { className: "rounded-full bg-amber-100 px-2 py-1 text-xs font-bold uppercase text-amber-700", children: "your pet" })) : null, ' ', entry.subreddit] }), _jsx("td", { className: "px-4 py-3", children: entry.health }), _jsx("td", { className: "px-4 py-3", children: entry.moodScore }), _jsx("td", { className: "px-4 py-3 text-slate-600", children: _jsxs("span", { className: trend.className, children: [trend.icon, " ", trend.label] }) }), _jsx("td", { className: "px-4 py-3", children: entry.streak >= 0 ? `+${entry.streak}` : entry.streak })] }, entry.subreddit));
                            }) })] }) })] }));
};
//# sourceMappingURL=Leaderboard.js.map