"use client";

import { CheckCircle2, ListTree } from "lucide-react";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { ExportCsvButton } from "@/components/tables/ExportCsvButton";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { FindingVM, SlaState } from "@/types/patch-compliance";
import type { StatusTone } from "@/types/status";

const slaTone: Record<SlaState, StatusTone> = { breached: "critical", due: "warning", "on-track": "good" };
const severityRank = { critical: 2, high: 1 } as const;
const slaRank: Record<SlaState, number> = { breached: 3, due: 2, "on-track": 1 };

const columns: readonly Column<FindingVM>[] = [
  {
    id: "device",
    header: "Device",
    cell: (r) => (
      <>
        <span className="whitespace-nowrap font-mono text-ink">{r.device}</span>
        {/* Phones: severity and group fold into the device cell. */}
        <span className="block text-xs text-ink-3 sm:hidden">
          {r.severity === "critical" ? "Critical" : "High"} · {r.groupLabel}
        </span>
      </>
    ),
    sortValue: (r) => r.device,
  },
  { id: "group", header: "Group", cell: (r) => r.groupLabel, sortValue: (r) => r.groupLabel, hideBelow: "md" },
  { id: "update", header: "Missing update", cell: (r) => r.update, hideBelow: "lg" },
  {
    id: "severity",
    header: "Severity",
    cell: (r) => <StatusBadge size="sm" tone={r.severity === "critical" ? "critical" : "warning"} label={r.severity === "critical" ? "Critical" : "High"} />,
    sortValue: (r) => severityRank[r.severity],
    hideBelow: "sm",
  },
  {
    id: "age",
    header: "Age",
    align: "right",
    cell: (r) => (
      <span className="whitespace-nowrap font-mono tabular text-ink">
        {r.ageDays} {r.ageDays === 1 ? "day" : "days"}
      </span>
    ),
    sortValue: (r) => r.ageDays,
  },
  {
    id: "sla",
    header: "SLA",
    cell: (r) => <StatusBadge size="sm" tone={slaTone[r.sla]} label={r.slaLabel} />,
    sortValue: (r) => slaRank[r.sla],
    align: "right",
  },
  { id: "status", header: "Status", cell: (r) => r.status, hideBelow: "lg" },
];

const csvColumns = [
  { key: "device", header: "Device" },
  { key: "groupLabel", header: "Group" },
  { key: "update", header: "Missing update" },
  { key: "severity", header: "Severity" },
  { key: "ageDays", header: "Age (days)" },
  { key: "slaLabel", header: "SLA" },
  { key: "status", header: "Status" },
] as const;

const rowTone = (r: FindingVM) => (r.sla === "breached" ? "critical" : r.sla === "due" ? "warning" : undefined);

export interface FindingsCardProps {
  rows: readonly FindingVM[];
  shown: number;
  breached: number;
  /** e.g. "corvane-2026-11-all" — used in the CSV filename. */
  fileKey: string;
  scopeLabel: string;
}

/** S04-W04: top findings past or near SLA, "View all" drawer (Q-10) and CSV export of every row in scope. */
export function FindingsCard({ rows, shown, breached, fileKey, scopeLabel }: FindingsCardProps) {
  const title =
    rows.length === 0
      ? "No open critical or high findings"
      : `${breached} past SLA · top ${shown} of ${rows.length}`;
  const exportRows = rows.map((r) => ({ ...r, severity: r.severity === "critical" ? "Critical" : "High" }));
  return (
    <Card id="findings" className="scroll-mt-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CardHeader level={2} eyebrow="Open critical & high findings, past or near SLA" title={title} />
        {rows.length > 0 ? (
          <div className="flex shrink-0 flex-wrap gap-2">
            <ExportCsvButton filename={`patch-findings-${fileKey}`} columns={csvColumns} rows={exportRows} />
            {rows.length > shown ? (
              <Drawer
                width="xl"
                title={`All open critical & high findings (${rows.length})`}
                description={`${scopeLabel} · sorted by severity, SLA and age. Click a column to re-sort.`}
                trigger={
                  <Button size="sm" icon={<ListTree />}>
                    View all {rows.length}
                  </Button>
                }
                footer={<ExportCsvButton filename={`patch-findings-${fileKey}`} columns={csvColumns} rows={exportRows} />}
              >
                <DataTable rows={rows} columns={columns} getRowId={(r) => r.id} caption="All open critical and high findings" pageSize={12} noun="findings" rowTone={rowTone} />
              </Drawer>
            ) : null}
          </div>
        ) : null}
      </div>
      {rows.length === 0 ? (
        <EmptyState icon={<CheckCircle2 />} title="Nothing past or near SLA" description="Critical and high findings appear here until they're patched." className="mt-5" />
      ) : (
        <DataTable className="mt-5" rows={rows.slice(0, shown)} columns={columns} getRowId={(r) => r.id} caption={`Top ${shown} open critical and high findings`} rowTone={rowTone} />
      )}
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        SLA: critical within 72 hours, high within 7 days. &ldquo;Due&rdquo; means a third or less of the window is left. Ages are counted to the end of the month.
      </p>
    </Card>
  );
}
