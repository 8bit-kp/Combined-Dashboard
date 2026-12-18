import { ArrowDown, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { platformStages } from "@/data/config/integrations";
import { cn } from "@/lib/cn";
import type { FlowTileVM } from "@/types/integrations";
import type { SourceState } from "@/types/sources";

const dot: Record<SourceState, string> = { healthy: "bg-good", delayed: "bg-warning", error: "bg-critical", internal: "bg-ink-3" };
const stateWord: Record<SourceState, string> = { healthy: "syncing", delayed: "sync delayed", error: "sync failing", internal: "run by Consltek" };

function Arrow({ horizontalAt }: { horizontalAt?: "lg" }) {
  return (
    <div aria-hidden className="flex items-center justify-center py-1 text-ink-3">
      <ArrowDown className={cn("size-4", horizontalAt && "lg:hidden")} />
      {horizontalAt ? <ArrowRight className="hidden size-4 lg:block" /> : null}
    </div>
  );
}

function Stage({ title, body, highlight, children }: { title: string; body: string; highlight?: boolean; children?: ReactNode }) {
  return (
    <div className={cn("h-full rounded-lg border bg-surface-2 p-4", highlight ? "border-accent/60" : "border-line")}>
      <p className="text-sm font-medium text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-2">{body}</p>
      {children}
    </div>
  );
}

/** S09-W01: customer tools → Consltek platform → score engine → this dashboard. */
export function DataFlow({ tiles, refreshMinutes }: { tiles: readonly FlowTileVM[]; refreshMinutes: number }) {
  const [platform, engine, dashboard] = platformStages;
  return (
    <Card id="flow" className="scroll-mt-20">
      <CardHeader level={2} eyebrow="How data flows" title="Customer tools → Consltek platform → score and dashboard" />
      <ul aria-label="Data sources" className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
        {tiles.map((t) => (
          <li
            key={t.id}
            className={cn("min-w-0 rounded-md border px-3 py-2.5", t.state === "internal" ? "border-dashed border-line-strong" : "border-line")}
            title={t.detail}
          >
            <p className="flex items-start gap-2 text-sm text-ink">
              <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", dot[t.state])} />
              <span className="min-w-0">{t.label}</span>
              <span className="sr-only">: {stateWord[t.state]}</span>
            </p>
            <p className="mt-0.5 pl-4 text-xs text-ink-3">{t.state === "internal" ? (t.detail ?? t.sends) : t.sends}</p>
          </li>
        ))}
      </ul>
      <Arrow />
      <div className="grid gap-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-3">
        <Stage title={platform.title} body={platform.body.replace("15 min", `${refreshMinutes} min`)}>
          <p className="mt-3 border-t border-dashed border-line-strong pt-2 text-xs text-ink-2">
            <span className="font-medium text-ink">{platform.extra.title}:</span> {platform.extra.body}
          </p>
        </Stage>
        <Arrow horizontalAt="lg" />
        <Stage title={engine.title} body={engine.body} />
        <Arrow horizontalAt="lg" />
        <Stage title={dashboard.title} body={dashboard.body} highlight />
      </div>
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        Dot colour shows each source&rsquo;s live sync status. Dashed tiles are run by Consltek rather than a connected tool.
      </p>
    </Card>
  );
}
