import { CalendarCheck, Inbox } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDateShort } from "@/lib/format";
import type { DecisionVM, ExecutiveOverviewVM } from "@/types/executive";

function DecideBy({ d }: { d: DecisionVM }) {
  const date = formatDateShort(d.decideBy);
  if (d.urgency === "overdue") return <StatusBadge size="sm" tone="critical" label={`Overdue · ${date}`} />;
  if (d.urgency === "soon") return <StatusBadge size="sm" tone="critical" label={`${date} · ${d.daysLeft} ${d.daysLeft === 1 ? "day" : "days"}`} />;
  return <span className="font-mono text-sm tabular text-ink-2">{date}</span>;
}

export function DecisionsCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const ds = vm.decisions;
  return (
    <Card id="decisions" className="scroll-mt-20 lg:col-span-8" flush>
      <div className="p-5 pb-0">
        <CardHeader
          level={2}
          eyebrow="Decisions needed from leadership"
          title={ds.length === 0 ? "Nothing waiting on leadership" : `${ds.length} open ${ds.length === 1 ? "item" : "items"}`}
        />
      </div>
      {ds.length === 0 ? (
        <EmptyState icon={<Inbox />} title="No open decisions this month" description="New items appear here when the vCISO raises them." className="m-5" />
      ) : (
        <>
          {/* Table from md up */}
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Decisions needed from leadership</caption>
              <thead>
                <tr className="border-y border-line font-mono text-micro uppercase tracking-label text-ink-3">
                  <th scope="col" className="w-10 py-2.5 pl-5 font-normal">#</th>
                  <th scope="col" className="py-2.5 pr-4 font-normal">Item</th>
                  <th scope="col" className="py-2.5 pr-4 font-normal">Recommended action</th>
                  <th scope="col" className="py-2.5 pr-4 font-normal">Owner</th>
                  <th scope="col" className="py-2.5 pr-5 text-right font-normal">Decide by</th>
                </tr>
              </thead>
              <tbody>
                {ds.map((d) => (
                  <tr key={d.id} className="border-b border-line last:border-0 align-top">
                    <td className="py-3 pl-5 font-mono text-ink-3">{d.number}</td>
                    <th scope="row" className="py-3 pr-4 font-normal text-ink">{d.item}</th>
                    <td className="py-3 pr-4 text-ink-2">{d.recommendedAction}</td>
                    <td className="whitespace-nowrap py-3 pr-4 text-ink-2">{d.owner}</td>
                    <td className="whitespace-nowrap py-3 pr-5 text-right">
                      <DecideBy d={d} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Stacked list on phones */}
          <ol className="mt-4 divide-y divide-line border-t border-line md:hidden">
            {ds.map((d) => (
              <li key={d.id} className="space-y-1.5 px-5 py-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm text-ink">
                    <span className="mr-1.5 font-mono text-ink-3">{d.number}</span>
                    {d.item}
                  </p>
                </div>
                <p className="text-sm text-ink-2">{d.recommendedAction}</p>
                <div className="flex items-center justify-between gap-3 text-xs text-ink-3">
                  <span>Owner: {d.owner}</span>
                  <DecideBy d={d} />
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </Card>
  );
}

export function UpcomingCard({ vm }: { vm: ExecutiveOverviewVM }) {
  const items = vm.upcoming;
  return (
    <Card className="lg:col-span-4">
      <CardHeader level={2} eyebrow="Upcoming · next 90 days" title={items.length === 0 ? "Nothing scheduled" : `${items.length} scheduled ${items.length === 1 ? "activity" : "activities"}`} />
      {items.length === 0 ? (
        <EmptyState icon={<CalendarCheck />} title="Nothing in the next 90 days" description="Scheduled tests, renewals and reviews will appear here." className="mt-5" />
      ) : (
        <ol className="mt-5 space-y-4">
          {items.map((u) => {
            const [mon = "", day = ""] = formatDateShort(u.date).split(" ");
            return (
              <li key={u.id} className="flex gap-3">
                <time dateTime={u.date} className="grid w-12 shrink-0 place-items-center rounded-md border border-line bg-surface-2 py-1.5 text-center">
                  <span className="font-mono text-micro uppercase tracking-label text-ink-3">{mon}</span>
                  <span className="font-mono text-lg font-medium leading-none tabular text-ink">{day}</span>
                </time>
                <div className="min-w-0 pt-0.5">
                  <p className="text-sm text-ink">{u.title}</p>
                  <p className="text-xs text-ink-2">
                    <span className="text-ink-3">Action:</span> {u.action}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}
