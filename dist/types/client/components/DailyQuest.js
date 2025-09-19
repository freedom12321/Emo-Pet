import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const formatCountdown = (iso) => {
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
export const DailyQuestPanel = ({ quest, onComplete, message, onDismissMessage, }) => {
    if (!quest) {
        return (_jsx("div", { className: "rounded-3xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-600 shadow", children: "Daily quest data is loading..." }));
    }
    const target = quest.progress.target || 1;
    const progressPercent = Math.round((quest.progress.current / target) * 100);
    const canComplete = quest.status === 'pending';
    return (_jsxs("div", { className: "flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-rose-100 via-orange-100 to-amber-100 p-6 shadow-lg", children: [_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("span", { className: "text-xs font-semibold uppercase tracking-wide text-rose-500", children: "Daily Quest" }), _jsx("h3", { className: "text-xl font-semibold text-slate-900", children: quest.title }), _jsx("p", { className: "text-sm text-slate-700", children: quest.description })] }), _jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 text-sm", children: [_jsxs("span", { className: "font-medium text-rose-700", children: ["Reward: ", quest.reward] }), _jsx("span", { className: "text-rose-600", children: formatCountdown(quest.expiresAt) })] }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-rose-700", children: [_jsxs("span", { children: ["Progress ", quest.progress.current, "/", quest.progress.target] }), _jsxs("span", { children: [progressPercent, "%"] })] }), _jsx("div", { className: "mt-1 h-2 w-full rounded-full bg-white/60", children: _jsx("div", { className: "h-full rounded-full bg-rose-500", style: { width: `${Math.max(0, Math.min(100, progressPercent))}%` } }) })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [_jsx("button", { className: "rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white shadow hover:bg-slate-800 disabled:opacity-60", disabled: !canComplete, onClick: () => onComplete(quest.id), children: quest.status === 'completed' ? 'Quest Completed' : 'I Did the Quest' }), quest.acknowledgementUrl ? (_jsx("a", { className: "text-sm font-medium text-slate-800 underline", href: quest.acknowledgementUrl, target: "_blank", rel: "noreferrer", children: "View participation thread" })) : null] }), message ? (_jsxs("div", { className: "flex items-center justify-between rounded-2xl bg-white/70 px-4 py-2 text-sm text-slate-700", children: [_jsx("span", { children: message }), _jsx("button", { className: "text-xs font-semibold uppercase text-rose-600", onClick: onDismissMessage, children: "dismiss" })] })) : null] }));
};
//# sourceMappingURL=DailyQuest.js.map