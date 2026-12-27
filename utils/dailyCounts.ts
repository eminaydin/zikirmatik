import type { HistoryItem, ZikirData } from "../types/zikir";

// Local calendar day, e.g. "2026-12-27".
export const dayKey = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

// Entries saved by older versions have no daily counts. All we know about them is the
// day they were last used, so their whole count stays on that day.
export const daysOf = (item: HistoryItem): Record<string, number> =>
  item.days ??
  (item.count > 0 ? { [dayKey(new Date(item.date))]: item.count } : {});

export const dailyTotals = (history: HistoryItem[]) => {
  const totals = new Map<string, number>();
  for (const item of history) {
    for (const [day, count] of Object.entries(daysOf(item))) {
      totals.set(day, (totals.get(day) || 0) + count);
    }
  }
  return totals;
};

// Saves the current state of a dhikr in the history. Only counts added since the last
// save go to today; a reset lowers the count but keeps what was already counted.
// previousCount is used when the entry is not in the history (new, or deleted there).
export const recordInHistory = (
  history: HistoryItem[],
  data: ZikirData,
  previousCount = data.count,
  now = new Date(),
): HistoryItem[] => {
  const index = history.findIndex((h) => h.id === data.id);
  const existing = index === -1 ? undefined : history[index];
  const added = data.count - (existing ? existing.count : previousCount);
  const days = existing ? { ...daysOf(existing) } : {};
  if (added > 0) {
    const today = dayKey(now);
    days[today] = (days[today] || 0) + added;
  }

  const entry: HistoryItem = {
    id: data.id || now.getTime().toString(),
    text: data.text,
    ...existing,
    count: data.count,
    target: data.target,
    arabic: data.arabic,
    isFinished: data.target > 0 && data.count >= data.target,
    date: now.toISOString(),
    days,
  };
  return existing
    ? history.map((h, i) => (i === index ? entry : h))
    : [...history, entry];
};
