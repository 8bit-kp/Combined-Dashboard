"use client";

import { ListTree } from "lucide-react";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { ExportCsvButton } from "@/components/tables/ExportCsvButton";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { PolicyVM } from "@/types/compliance";

const columns: readonly Column<PolicyVM>[] = [
  {
    id: "name",
    header: "Policy",
    cell: (r) => (
      <>
        <span className="text-ink">{r.name}</span>
        {/* Phones: owner and last review fold under the name. */}
        <span className="mt-0.5 block text-xs text-ink-3 sm:hidden">
          {r.owner} · reviewed {r.lastReviewedLabel}
        </span>
      </>
    ),
    sortValue: (r) => r.name,
  },
  { id: "owner", header: "Owner", cell: (r) => <span className="text-ink-2">{r.owner}</span>, sortValue: (r) => r.owner, hideBelow: "sm" },
  {
    id: "reviewed",
    header: "Last reviewed",
    cell: (r) => <span className="whitespace-nowrap font-mono text-ink-2">{r.lastReviewedLabel}</span>,
    sortValue: (r) => r.lastReviewed ?? "",
    hideBelow: "sm",
  },
  {
    id: "status",
    header: "Status",
    align: "right",
    cell: (r) => <StatusBadge size="sm" tone={r.statusTone} label={r.statusLabel} />,
    sortValue: (r) => r.rank,
  },
];

const csvColumns = [
  { key: "name", header: "Policy" },
  { key: "owner", header: "Owner" },
  { key: "lastReviewedLabel", header: "Last reviewed" },
  { key: "statusLabel", header: "Status" },
] as const;

const rowTone = (r: PolicyVM) => (r.status === "overdue" ? "critical" : r.status === "due" ? "warning" : undefined);

/** S08-W04 · T08: policies needing attention first, then key policies; "View all" lists the whole library. */
export function PolicyLibrary({ title, rows, shown, fileKey }: { title: string; rows: readonly PolicyVM[]; shown: number; fileKey: string }) {
  const exportRows = rows.map((r) => ({ ...r }));
  return (
    <Card id="policies" className="h-full scroll-mt-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CardHeader level={2} eyebrow="Policy library" title={title} />
        <div className="flex shrink-0 flex-wrap gap-2">
          <ExportCsvButton filename={`policies-${fileKey}`} columns={csvColumns} rows={exportRows} />
          {rows.length > shown ? (
            <Drawer
              width="lg"
              title={`Policy library (${rows.length})`}
              description="Every policy, its owner and review status. Click a column to re-sort."
              trigger={
                <Button size="sm" icon={<ListTree />}>
                  View all {rows.length}
                </Button>
              }
            >
              <DataTable rows={rows} columns={columns} getRowId={(r) => r.id} caption="All policies" rowTone={rowTone} />
            </Drawer>
          ) : null}
        </div>
      </div>
      <DataTable rows={rows.slice(0, shown)} columns={columns} getRowId={(r) => r.id} caption={`Policy library: ${title}`} rowTone={rowTone} />
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        Showing {shown} of {rows.length}: overdue and due policies first, then key policies. &ldquo;Due&rdquo; means the scheduled review falls in the next three
        months.
      </p>
    </Card>
  );
}
