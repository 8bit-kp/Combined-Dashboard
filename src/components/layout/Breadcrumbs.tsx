"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useGlobalQuery } from "@/hooks/useGlobalQuery";
import { findNavMatch } from "@/lib/nav";
import { withQuery } from "@/lib/search-params";
import type { NavGroup } from "@/types/navigation";

/** Section › parent › current, derived from the nav config and pathname. */
export function Breadcrumbs({ groups }: { groups: readonly NavGroup[] }) {
  return (
    <Suspense fallback={<Trail groups={groups} query="" />}>
      <TrailWithQuery groups={groups} />
    </Suspense>
  );
}

function TrailWithQuery({ groups }: { groups: readonly NavGroup[] }) {
  return <Trail groups={groups} query={useGlobalQuery()} />;
}

function Trail({ groups, query }: { groups: readonly NavGroup[]; query: string }) {
  const pathname = usePathname();
  const match = findNavMatch(groups, pathname);
  if (!match) return null;

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm">
        <li className="hidden shrink-0 font-mono text-micro uppercase tracking-label text-ink-3 sm:block">{match.group.label}</li>
        {match.parent ? (
          <>
            <Sep className="hidden sm:block" />
            <li className="hidden min-w-0 sm:block">
              <Link href={withQuery(match.parent.href, query)} className="truncate rounded-sm text-ink-2 hover:text-ink">
                {match.parent.label}
              </Link>
            </li>
          </>
        ) : null}
        <Sep className="hidden sm:block" />
        <li className="min-w-0">
          <span aria-current="page" className="block truncate font-medium text-ink">
            {match.item.label}
          </span>
        </li>
      </ol>
    </nav>
  );
}

function Sep({ className }: { className?: string }) {
  return (
    <li aria-hidden className={className}>
      <ChevronRight className="size-3.5 text-ink-3" />
    </li>
  );
}
