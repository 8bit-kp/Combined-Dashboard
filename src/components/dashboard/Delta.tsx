import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatSigned } from "@/lib/format";
import { deltaTone, type MetricDirection } from "@/lib/status";

export interface DeltaProps {
  value: number;
  direction: MetricDirection;
  /** Appended after the number, e.g. "pts", "%" , "pp". */
  unit?: string;
  /** Comparison context, e.g. "vs Oct". */
  context?: string;
  fractionDigits?: number;
  className?: string;
}

const tones = {
  good: "text-good-text",
  critical: "text-critical-text",
  neutral: "text-ink-3",
  warning: "text-warning-text",
  info: "text-info-text",
} as const;

/** Change indicator. Arrow shows movement; colour shows whether the movement is favourable. */
export function Delta({ value, direction, unit = "", context, fractionDigits = 0, className }: DeltaProps) {
  const tone = deltaTone(value, direction);
  const Icon = value > 0 ? ArrowUpRight : value < 0 ? ArrowDownRight : Minus;
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs", className)}>
      <span className={cn("inline-flex items-center gap-0.5 font-mono tabular", tones[tone])}>
        <Icon aria-hidden className="size-3.5" />
        {formatSigned(value, fractionDigits)}
        {unit}
      </span>
      {context ? <span className="text-ink-3">{context}</span> : null}
    </span>
  );
}
