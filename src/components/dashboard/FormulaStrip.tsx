import { Equal, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SourceChip, type SyncState } from "./SourceChip";

export interface FormulaInput {
  key: string;
  /** Generic source category. */
  label: string;
  state: SyncState;
  /** What this source contributes. */
  contributes: string;
}

export interface FormulaStripProps {
  inputs: readonly FormulaInput[];
  /** The metric the inputs combine into. */
  result: { label: string; detail?: string };
  note?: ReactNode;
  className?: string;
}

/** Provenance as a formula: source + source = metric (S04 variant of G-PROVENANCE). */
export function FormulaStrip({ inputs, result, note, className }: FormulaStripProps) {
  return (
    <section aria-label="How this metric is built" className={cn("rounded-lg border border-line bg-surface px-5 py-4", className)}>
      <p className="font-mono text-micro uppercase tracking-label text-ink-3">How this metric is built</p>
      <ol className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center">
        {inputs.map((i, n) => (
          <li key={i.key} className="flex items-center gap-3 lg:contents">
            {n > 0 ? <Plus aria-label="plus" className="size-4 shrink-0 text-ink-3" /> : null}
            <div className="min-w-0 space-y-1 lg:flex-1">
              <SourceChip label={i.label} state={i.state} />
              <p className="text-sm text-ink-2">{i.contributes}</p>
            </div>
          </li>
        ))}
        <li className="flex items-center gap-3 lg:contents">
          <Equal aria-label="equals" className="size-4 shrink-0 text-ink-3" />
          <div className="min-w-0 rounded-md bg-surface-2 px-3 py-2 lg:flex-1">
            <p className="text-sm font-medium text-ink">{result.label}</p>
            {result.detail ? <p className="font-mono text-xs text-ink-3">{result.detail}</p> : null}
          </div>
        </li>
      </ol>
      {note ? <p className="mt-3 border-t border-line pt-3 text-xs text-ink-3">{note}</p> : null}
    </section>
  );
}
