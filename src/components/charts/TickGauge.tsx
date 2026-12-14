import { cn } from "@/lib/cn";

export interface TickGaugeProps {
  /** 0–100 */
  value: number;
  /** 0–100; drawn as a longer ink tick. */
  target?: number;
  /** Accessible summary, e.g. "Security score 82 of 100, target 85". */
  label: string;
  /** Number of ticks across the 180° sweep. */
  ticks?: number;
  className?: string;
  /** Centre content (value, caption). */
  children?: React.ReactNode;
}

const W = 240;
const CX = 120;
const CY = 124;
const R_OUT = 112;
const R_IN = 92;

function polar(r: number, t: number) {
  // t: 0 (left) → 1 (right) across the upper half
  const a = Math.PI - t * Math.PI;
  return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) };
}

/** Signature 180° tick gauge. Filled ticks in the accent mark colour, the rest recede. */
export function TickGauge({ value, target, label, ticks = 41, className, children }: TickGaugeProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const filledUpTo = (clamped / 100) * (ticks - 1);

  return (
    <div className={cn("relative mx-auto w-full max-w-[280px]", className)}>
      <svg viewBox={`0 0 ${W} 132`} role="img" aria-label={label} className="block w-full overflow-visible">
        {Array.from({ length: ticks }, (_, i) => {
          const t = i / (ticks - 1);
          const a = polar(R_IN, t);
          const b = polar(R_OUT, t);
          const on = i <= filledUpTo;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              strokeWidth={3}
              strokeLinecap="round"
              className={on ? "animate-tick-in stroke-focus" : "stroke-context"}
              style={on ? { animationDelay: `${i * 14}ms` } : undefined}
            />
          );
        })}
        {target !== undefined ? (
          (() => {
            const t = Math.max(0, Math.min(100, target)) / 100;
            const a = polar(R_IN - 10, t);
            const b = polar(R_OUT + 6, t);
            // Target: longer tick + end dot (shape, not colour, distinguishes it from filled ticks).
            return (
              <g className="stroke-ink fill-ink">
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={2} strokeLinecap="round" />
                <circle cx={b.x} cy={b.y} r={3} strokeWidth={2} className="stroke-surface-2" />
              </g>
            );
          })()
        ) : null}
      </svg>
      {children ? (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">{children}</div>
      ) : null}
    </div>
  );
}
