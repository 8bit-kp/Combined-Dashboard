import { cn } from "@/lib/cn";

export type SyncState = "healthy" | "delayed" | "error" | "internal";

export interface SourceChipProps {
  /** Generic source category, e.g. "EDR / XDR" (vendor names only on the Integrations screen — Q-14). */
  label: string;
  state?: SyncState;
  /** Freshness, e.g. "2 hrs ago". Shown after the label and in the accessible name. */
  detail?: string;
  className?: string;
}

const dot: Record<SyncState, string> = {
  healthy: "bg-good",
  delayed: "bg-warning",
  error: "bg-critical",
  internal: "bg-ink-3",
};

const stateWord: Record<SyncState, string> = {
  healthy: "synced",
  delayed: "delayed",
  error: "sync error",
  internal: "internal",
};

/** Data provenance chip: where a number comes from and how fresh it is. */
export function SourceChip({ label, state = "healthy", detail, className }: SourceChipProps) {
  return (
    <span
      className={cn("inline-flex h-5 max-w-full items-center gap-1.5 whitespace-nowrap rounded-sm border border-line px-1.5 font-mono text-micro text-ink-2", className)}
      title={`${label} · ${stateWord[state]}${detail ? ` · ${detail}` : ""}`}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dot[state])} />
      {label}
      {state !== "healthy" && state !== "internal" ? <span className="text-ink-3">· {stateWord[state]}</span> : null}
      {detail ? <span className="text-ink-3">· {detail}</span> : null}
    </span>
  );
}
