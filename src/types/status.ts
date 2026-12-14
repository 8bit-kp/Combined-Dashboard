/** RAG status as defined in docs/data/DATA_DICTIONARY.md §1.1. */
export type RagStatus = "green" | "amber" | "red";

/** Visual tone for badges, notes and marks. Status tones are reserved for status meaning. */
export type StatusTone = "good" | "warning" | "critical" | "info" | "neutral";

export const ragToTone: Record<RagStatus, StatusTone> = {
  green: "good",
  amber: "warning",
  red: "critical",
};
