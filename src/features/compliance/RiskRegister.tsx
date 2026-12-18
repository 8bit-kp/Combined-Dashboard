"use client";

import { ListTree } from "lucide-react";
import { RiskMatrix } from "@/components/charts/RiskMatrix";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { RiskVM } from "@/types/compliance";
import type { StatusTone } from "@/types/status";

const LEVEL = ["Low", "Medium", "High"] as const;
const levelTone: Record<RiskVM["level"], StatusTone> = { high: "critical", medium: "warning", low: "neutral" };

const columns: readonly Column<RiskVM>[] = [
  { id: "title", header: "Risk", cell: (r) => <span className="text-ink">{r.title}</span>, sortValue: (r) => r.title },
  { id: "likelihood", header: "Likelihood", cell: (r) => LEVEL[r.likelihood], sortValue: (r) => r.likelihood, hideBelow: "sm" },
  { id: "impact", header: "Impact", cell: (r) => LEVEL[r.impact], sortValue: (r) => r.impact, hideBelow: "sm" },
  {
    id: "level",
    header: "Rating",
    cell: (r) => <StatusBadge size="sm" tone={levelTone[r.level]} label={LEVEL[["low", "medium", "high"].indexOf(r.level)] ?? r.level} />,
    sortValue: (r) => r.likelihood + r.impact,
  },
  {
    id: "opened",
    header: "Opened",
    cell: (r) => <span className="whitespace-nowrap font-mono text-ink-2">{r.openedLabel}</span>,
    sortValue: (r) => r.opened,
    hideBelow: "md",
  },
];

/** S08-W03 · C31 risk heatmap, with the open register in a drawer. */
export function RiskRegister({
  title,
  counts,
  total,
  note,
  rows,
}: {
  title: string;
  counts: number[][];
  total: number;
  note: string;
  rows: readonly RiskVM[];
}) {
  return (
    <Card className="h-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CardHeader level={2} eyebrow="Risk register" title={title} />
        {total > 0 ? (
          <Drawer
            width="lg"
            title={`Open risks (${total})`}
            description="Highest rated first. Click a column to re-sort."
            trigger={
              <Button size="sm" icon={<ListTree />}>
                View register
              </Button>
            }
          >
            <DataTable rows={rows} columns={columns} getRowId={(r) => r.id} caption="Open risks" pageSize={12} noun="risks" />
          </Drawer>
        ) : null}
      </div>
      <RiskMatrix counts={counts} label={`Open risks by likelihood and impact, ${total} total`} />
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">{note}</p>
    </Card>
  );
}
