import { cn } from "@/lib/cn";
import type { StatusTone } from "@/types/status";

export interface AnalystNoteProps {
  title: string;
  children: React.ReactNode;
  tone?: StatusTone;
  /** Mono metadata line, e.g. "Consltek SOC · Nov 30". */
  byline?: string;
  className?: string;
}

const rails: Record<StatusTone, string> = {
  good: "before:bg-good",
  warning: "before:bg-warning",
  critical: "before:bg-critical",
  info: "before:bg-info",
  neutral: "before:bg-focus",
};

/** Human interpretation block: what the numbers mean and what to do next. */
export function AnalystNote({ title, children, tone = "neutral", byline, className }: AnalystNoteProps) {
  return (
    <aside
      className={cn(
        "relative rounded-md bg-surface-2 py-3 pl-4 pr-4 before:absolute before:inset-y-3 before:left-0 before:w-0.5 before:rounded-full",
        rails[tone],
        className,
      )}
    >
      <p className="text-sm font-medium text-ink">{title}</p>
      <div className="mt-1 text-sm text-ink-2">{children}</div>
      {byline ? <p className="mt-2 font-mono text-micro uppercase tracking-label text-ink-3">{byline}</p> : null}
    </aside>
  );
}
