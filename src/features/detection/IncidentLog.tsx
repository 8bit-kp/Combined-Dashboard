"use client";

import { ShieldCheck } from "lucide-react";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { ExportCsvButton } from "@/components/tables/ExportCsvButton";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDateShort } from "@/lib/format";
import type { IncidentVM } from "@/types/detection";
import type { StatusTone } from "@/types/status";

const severityTone: Record<IncidentVM["severity"], StatusTone> = {
  high: "critical",
  medium: "warning",
  low: "neutral",
};
const severityLabel: Record<IncidentVM["severity"], string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};
const severityRank: Record<IncidentVM["severity"], number> = {
  high: 3,
  medium: 2,
  low: 1,
};

const columns: readonly Column<IncidentVM>[] = [
  {
    id: "date",
    header: "Date",
    cell: (r) => <span className="whitespace-nowrap font-mono text-ink">{formatDateShort(r.date)}</span>,
    sortValue: (r) => r.date,
  },
  {
    id: "type",
    header: "Type",
    cell: (r) => (
      <>
        <span className="whitespace-nowrap text-ink">{r.typeLabel}</span>
        {/* Narrow screens: summary (below md), then severity and containment (below sm) fold under the type. */}
        <span className="mt-0.5 block text-xs text-ink-3 md:hidden">{r.summary}</span>
        <span className="mt-0.5 block text-xs text-ink-3 sm:hidden">
          {severityLabel[r.severity]} · contained in {r.containLabel}
        </span>
      </>
    ),
    sortValue: (r) => r.typeLabel,
  },
  {
    id: "summary",
    header: "What happened",
    cell: (r) => <span className="text-ink-2">{r.summary}</span>,
    hideBelow: "md",
  },
  {
    id: "severity",
    header: "Severity",
    cell: (r) => <StatusBadge size="sm" tone={severityTone[r.severity]} label={severityLabel[r.severity]} />,
    sortValue: (r) => severityRank[r.severity],
    hideBelow: "sm",
  },
  {
    id: "contain",
    header: "Time to contain",
    align: "right",
    cell: (r) => <span className="whitespace-nowrap font-mono tabular text-ink">{r.containLabel}</span>,
    sortValue: (r) => r.containMinutes,
    hideBelow: "sm",
  },
  {
    id: "status",
    header: "Status",
    cell: (r) => <StatusBadge size="sm" tone="good" label={r.status} />,
    hideBelow: "lg",
  },
];

const csvColumns = [
  { key: "date", header: "Date" },
  { key: "typeLabel", header: "Type" },
  { key: "summary", header: "What happened" },
  { key: "severity", header: "Severity" },
  { key: "containMinutes", header: "Time to contain (min)" },
  { key: "status", header: "Status" },
] as const;

export interface IncidentLogProps {
  eyebrow: string;
  title: string;
  rows: readonly IncidentVM[];
  emptyNote: string;
  fileKey: string;
}

/** S06-W04 · T06 incident log: sortable, paginated past 10, CSV export of every row. */
export function IncidentLog({ eyebrow, title, rows, emptyNote, fileKey }: IncidentLogProps) {
  return (
    <Card id="incidents" className="scroll-mt-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CardHeader level={2} eyebrow={eyebrow} title={title} />
        {rows.length > 0 ? (
          <div className="shrink-0">
            <ExportCsvButton filename={`incidents-${fileKey}`} columns={csvColumns} rows={rows.map((r) => ({ ...r }))} />
          </div>
        ) : null}
      </div>
      {rows.length === 0 ? (
        <EmptyState icon={<ShieldCheck />} title="Nothing reached incident level" description={emptyNote} />
      ) : (
        <DataTable
          rows={rows}
          columns={columns}
          getRowId={(r) => r.id}
          caption={`${eyebrow}: ${title}`}
          pageSize={10}
          noun="incidents"
          rowTone={(r) => (r.type === "breach" ? "critical" : undefined)}
        />
      )}
    </Card>
  );
}
