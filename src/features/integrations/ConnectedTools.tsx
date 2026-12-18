"use client";

import { Plug, Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/tables/DataTable";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Dialog, DialogClose } from "@/components/ui/Dialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { availableIntegrations } from "@/data/config/integrations";
import { formatCompact } from "@/lib/format";
import type { IntegrationRowVM } from "@/types/integrations";

const columns: readonly Column<IntegrationRowVM>[] = [
  {
    id: "category",
    header: "Category",
    cell: (r) => (
      <>
        <span className="text-ink">{r.category}</span>
        {/* Phones and tablets: tool, feeds and method fold under the category. */}
        <span className="mt-0.5 block text-xs text-ink-2 md:hidden">{r.tool}</span>
        <span className="mt-0.5 block text-xs text-ink-3 lg:hidden">
          {r.feeds} · {r.method}
        </span>
      </>
    ),
    sortValue: (r) => r.category,
  },
  { id: "tool", header: "Tool", cell: (r) => <span className="text-ink-2">{r.tool}</span>, sortValue: (r) => r.tool, hideBelow: "md" },
  { id: "feeds", header: "Feeds these metrics", cell: (r) => <span className="text-ink-2">{r.feeds}</span>, hideBelow: "lg" },
  {
    id: "method",
    header: "Method",
    cell: (r) => <span className="whitespace-nowrap text-ink-2">{r.method}</span>,
    sortValue: (r) => r.method,
    hideBelow: "lg",
  },
  {
    id: "sync",
    header: "Last sync",
    cell: (r) => <span className="whitespace-nowrap font-mono text-ink-2">{r.lastSync}</span>,
    sortValue: (r) => r.lastSyncMinutes,
    hideBelow: "sm",
  },
  {
    id: "status",
    header: "Status",
    align: "right",
    cell: (r) => (
      <>
        <StatusBadge size="sm" tone={r.statusTone} label={r.statusLabel} />
        <span className="mt-1 block whitespace-nowrap font-mono text-xs text-ink-3 sm:hidden">{r.lastSync}</span>
      </>
    ),
    sortValue: (r) => ["error", "delayed", "healthy"].indexOf(r.status),
  },
];

const rowTone = (r: IntegrationRowVM) => (r.status === "error" ? "critical" : r.status === "delayed" ? "warning" : undefined);

function AddIntegration() {
  const toast = useToast();
  return (
    <Dialog
      title="Add an integration"
      description="Your Consltek team connects new tools and checks the data before it reaches your score. Pick what you would like connected next."
      trigger={
        <Button size="sm" icon={<Plus />}>
          Add integration
        </Button>
      }
      footer={
        <DialogClose asChild>
          <Button variant="ghost">Close</Button>
        </DialogClose>
      }
    >
      <ul className="divide-y divide-line">
        {availableIntegrations.map((a) => (
          <li key={a.key} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="text-sm text-ink">{a.label}</p>
              <p className="text-xs text-ink-3">Would feed: {a.feeds}</p>
            </div>
            <DialogClose asChild>
              <Button
                size="sm"
                onClick={() =>
                  toast({
                    tone: "good",
                    title: "Request noted",
                    description: `${a.label}: sample request only. Nothing was sent; your Consltek team would follow up.`,
                  })
                }
              >
                Request
              </Button>
            </DialogClose>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

/** S09-W03 · T09 connected tools. */
export function ConnectedTools({ title, rows, totalRows }: { title: string; rows: readonly IntegrationRowVM[]; totalRows: number }) {
  const issues = rows.filter((r) => r.issue);
  const records = rows.reduce((s, r) => s + r.records24h, 0);
  return (
    <Card id="sources" className="scroll-mt-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <CardHeader level={2} eyebrow="Connected tools" title={title} />
        <div className="shrink-0">
          <AddIntegration />
        </div>
      </div>
      <DataTable
        rows={rows}
        columns={columns}
        getRowId={(r) => r.id}
        caption={`Connected tools: ${title}`}
        rowTone={rowTone}
        empty={<EmptyState icon={<Plug />} title="Nothing to show" description="Every connected source synced on schedule." />}
      />
      {issues.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {issues.map((r) => (
            <li key={r.id} className="rounded-md border border-line bg-surface-2 px-3 py-2 text-sm">
              <span className="font-medium text-ink">{r.category}:</span> <span className="text-ink-2">{r.issue}.</span>{" "}
              {r.ticket ? <span className="font-mono text-xs text-ink-3">Ticket {r.ticket}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 border-t border-line pt-3 text-xs text-ink-3">
        Showing {rows.length} of {totalRows} sources · {formatCompact(records)} records in the last 24 hours. Tools connect read-only through each
        vendor&rsquo;s API.
      </p>
    </Card>
  );
}
