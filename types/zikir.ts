export interface ZikirData {
  id: string; // Dynamic session ID
  text: string;
  arabic?: string;
  target: number;
  count: number;
}

export interface HistoryItem extends ZikirData {
  date: string;
  isFinished: boolean;
  // Counts per local day ("2026-12-27"). Missing on entries from older versions.
  days?: Record<string, number>;
}
