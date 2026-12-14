"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { ExportCsvButton } from "@/components/tables/ExportCsvButton";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { UrlSegmented, UrlSelect } from "@/components/ui/UrlFilters";
import type { FindingRow } from "../sample-data";

const columns: readonly Column<FindingRow>[] = [
  {
    id: "device",
    header: "Device",
    cell: (r) => <span className="font-mono text-ink">{r.device}</span>,
    sortValue: (r) => r.device,
  },
  { id: "group", header: "Group", cell: (r) => r.group, sortValue: (r) => r.group, hideBelow: "md" },
  { id: "update", header: "Missing update", cell: (r) => r.update, hideBelow: "lg" },
  {
    id: "severity",
    header: "Severity",
    cell: (r) => <StatusBadge size="sm" tone={r.severity === "Critical" ? "critical" : "warning"} label={r.severity} />,
    sortValue: (r) => (r.severity === "Critical" ? 2 : 1),
  },
  {
    id: "age",
    header: "Age",
    align: "right",
    cell: (r) => <span className="font-mono tabular text-ink">{r.ageDays} d</span>,
    sortValue: (r) => r.ageDays,
  },
  {
    id: "sla",
    header: "SLA",
    cell: (r) => (
      <StatusBadge
        size="sm"
        tone={r.sla === "Breached" ? "critical" : r.sla === "Due soon" ? "warning" : "good"}
        label={r.slaDetail}
      />
    ),
    sortValue: (r) => (r.sla === "Breached" ? 3 : r.sla === "Due soon" ? 2 : 1),
  },
  { id: "status", header: "Status", cell: (r) => r.status, hideBelow: "lg" },
];

const csvColumns = [
  { key: "device", header: "Device" },
  { key: "group", header: "Group" },
  { key: "update", header: "Missing update" },
  { key: "severity", header: "Severity" },
  { key: "ageDays", header: "Age (days)" },
  { key: "slaDetail", header: "SLA" },
  { key: "status", header: "Status" },
] as const;

/** Showcase: URL filters → filtered rows → sortable, paginated table + CSV export of exactly what is shown. */
export function TableDemo({ rows }: { rows: readonly FindingRow[] }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <UrlSegmented
          param="ds-severity"
          label="Severity"
          defaultValue="all"
          options={[
            { value: "all", label: "All" },
            { value: "critical", label: "Critical" },
            { value: "high", label: "High" },
          ]}
        />
        <UrlSelect
          param="ds-group"
          label="Group"
          defaultValue="all"
          options={[
            { value: "all", label: "All groups" },
            { value: "erp", label: "Legacy ERP" },
            { value: "srv", label: "Production servers" },
            { value: "ws", label: "Workstations" },
          ]}
        />
      </div>
      <Suspense fallback={<Skeleton className="h-64 w-full rounded-md" />}>
        <FilteredTable rows={rows} />
      </Suspense>
    </div>
  );
}

const groupMatch: Record<string, (g: string) => boolean> = {
  erp: (g) => g === "Legacy ERP",
  srv: (g) => g === "Production servers",
  ws: (g) => g.startsWith("Workstations"),
};

function FilteredTable({ rows }: { rows: readonly FindingRow[] }) {
  const params = useSearchParams();
  const sev = params.get("ds-severity");
  const group = params.get("ds-group");
  const filtered = rows.filter(
    (r) =>
      (sev !== "critical" || r.severity === "Critical") &&
      (sev !== "high" || r.severity === "High") &&
      (!group || !groupMatch[group] || groupMatch[group](r.group)),
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-ink-3">
          <span className="font-mono text-ink-2">{filtered.length}</span> of {rows.length} open findings
        </p>
        <ExportCsvButton
          filename="open-patch-findings"
          columns={csvColumns}
          rows={filtered.map((r) => ({ ...r }))}
        />
      </div>
      <DataTable
        rows={filtered}
        columns={columns}
        getRowId={(r) => r.device}
        caption="Open patch findings"
        initialSort={{ id: "sla", direction: "desc" }}
        pageSize={5}
        noun="findings"
        rowTone={(r) => (r.sla === "Breached" ? "critical" : undefined)}
        empty={<p className="rounded-md border border-dashed border-line-strong py-8 text-center text-sm text-ink-2">No findings match these filters.</p>}
      />
    </div>
  );
}
