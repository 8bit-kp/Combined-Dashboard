"use client";

import { CalendarDays, Download, Info, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogClose } from "@/components/ui/Dialog";
import { Drawer } from "@/components/ui/Drawer";
import { SearchInput } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { Tooltip } from "@/components/ui/Tooltip";

const periods = [
  { value: "2026-11", label: "November 2026" },
  { value: "2026-10", label: "October 2026" },
  { value: "2026-09", label: "September 2026" },
] as const;

const findings = [
  { id: "CVE-2026-31337", asset: "erp-app-02", severity: "Critical", age: "5 days" },
  { id: "CVE-2026-28810", asset: "erp-db-01", severity: "Critical", age: "4 days" },
  { id: "CVE-2026-27455", asset: "fs-nyc-01", severity: "High", age: "9 days" },
  { id: "CVE-2026-26102", asset: "WS-FIN-114", severity: "High", age: "6 days" },
] as const;

export function ButtonsDemo() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  function simulateExport() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast({ tone: "good", title: "Board report ready", description: "Sample export generated — nothing left your browser." });
    }, 900);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" icon={<Download />} loading={loading} onClick={simulateExport}>
        Export board report
      </Button>
      <Button icon={<Plus />} onClick={() => toast({ title: "Secondary action", description: "Used for most page-level actions." })}>
        Add integration
      </Button>
      <Button variant="ghost" onClick={() => toast({ title: "Ghost action", description: "Low-emphasis, inline actions." })}>
        View all
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ tone: "critical", title: "Destructive action", description: "Always confirmed in a dialog first." })}
      >
        Remove
      </Button>
      <Button size="sm" onClick={() => toast({ title: "Small button", description: "Dense toolbars and table rows." })}>
        Small
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}

export function ControlsDemo() {
  const [period, setPeriod] = useState<string>(periods[0].value);
  const [group, setGroup] = useState("all");
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Select label="Reporting period" value={period} onValueChange={setPeriod} options={periods} icon={<CalendarDays />} />
        <Select
          label="Device group"
          showLabel
          size="sm"
          value={group}
          onValueChange={setGroup}
          options={[
            { value: "all", label: "All device groups" },
            { value: "win", label: "Windows workstations" },
            { value: "srv", label: "Production servers", description: "23 servers" },
            { value: "erp", label: "Legacy ERP", description: "4 servers" },
          ]}
        />
        <SearchInput aria-label="Search findings" placeholder="Search findings…" className="w-56" />
      </div>
      <Tabs defaultValue="month">
        <TabsList aria-label="Range">
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="quarter">Quarter</TabsTrigger>
          <TabsTrigger value="year">12 months</TabsTrigger>
        </TabsList>
        <TabsContent value="month" className="text-sm text-ink-2">Showing November 2026 against October.</TabsContent>
        <TabsContent value="quarter" className="text-sm text-ink-2">Showing Q4 2026 against Q3.</TabsContent>
        <TabsContent value="year" className="text-sm text-ink-2">Showing the trailing 12 months.</TabsContent>
      </Tabs>
      <p className="text-xs text-ink-3">
        Selected: <span className="font-mono text-ink-2">{period}</span> · <span className="font-mono text-ink-2">{group}</span>
      </p>
    </div>
  );
}

export function OverlaysDemo() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Connect an integration"
        description="Phase 0 simulates this flow; no data is sent anywhere."
        trigger={<Button icon={<Plus />}>Open dialog</Button>}
        footer={
          <>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button
              variant="primary"
              onClick={() => {
                setOpen(false);
                toast({ tone: "good", title: "Integration added", description: "Backup platform · syncing (simulated)." });
              }}
            >
              Connect
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-2">
          Dialogs trap focus, close on <kbd className="rounded-xs bg-surface-3 px-1 font-mono text-micro">Esc</kbd> and return
          focus to the trigger.
        </p>
      </Dialog>

      <Drawer
        title="Open findings"
        description="4 of 27 shown · sorted by severity"
        trigger={<Button>Open drawer</Button>}
      >
        <ul className="divide-y divide-line">
          {findings.map((f) => (
            <li key={f.id} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="font-mono text-sm text-ink">{f.id}</p>
                <p className="text-xs text-ink-3">
                  {f.asset} · open {f.age}
                </p>
              </div>
              <StatusBadge size="sm" tone={f.severity === "Critical" ? "critical" : "warning"} label={f.severity} />
            </li>
          ))}
        </ul>
      </Drawer>

      <Tooltip content="Service accounts with documented exceptions are excluded from MFA scope.">
        <button type="button" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-ink-2 hover:text-ink">
          <Info aria-hidden className="size-4" /> Hover or focus for tooltip
        </button>
      </Tooltip>
    </div>
  );
}
