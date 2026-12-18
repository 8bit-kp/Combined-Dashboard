import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatRelativeMinutes } from "@/lib/format";
import { SourceChip, type SyncState } from "./SourceChip";

export interface ProvenanceItem {
  key: string;
  /** Generic source category. */
  label: string;
  /** What the source provides on this screen. */
  provides: string;
  state: SyncState;
  lastSyncMinutes?: number;
}

export interface ProvenanceStripProps {
  items: readonly ProvenanceItem[];
  /** Extra line under the sources, e.g. what period counts cover. */
  note?: ReactNode;
  className?: string;
}

/** "How these metrics are built": the source categories behind a screen and what each provides (G-PROVENANCE). */
export function ProvenanceStrip({ items, note, className }: ProvenanceStripProps) {
  return (
    <section aria-label="How these metrics are built" className={cn("rounded-lg border border-line bg-surface px-5 py-4", className)}>
      <p className="font-mono text-micro uppercase tracking-label text-ink-3">How these metrics are built</p>
      <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((i) => (
          <li key={i.key} className="min-w-0 space-y-1">
            <SourceChip label={i.label} state={i.state} />
            <p className="text-sm text-ink-2">{i.provides}</p>
            {(i.state === "delayed" || i.state === "error") && i.lastSyncMinutes !== undefined ? (
              <p className={cn("text-xs", i.state === "error" ? "text-critical-text" : "text-warning-text")}>Last synced {formatRelativeMinutes(i.lastSyncMinutes)}</p>
            ) : null}
          </li>
        ))}
      </ul>
      {note ? <p className="mt-3 border-t border-line pt-3 text-xs text-ink-3">{note}</p> : null}
    </section>
  );
}
