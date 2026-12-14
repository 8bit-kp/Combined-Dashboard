import type { NavGroup, NavItem, NavMatch } from "@/types/navigation";

/** Find the nav entry for a pathname (exact match), including its parent if nested. Pure — safe for client code. */
export function findNavMatch(groups: readonly NavGroup[], pathname: string): NavMatch | undefined {
  for (const group of groups) {
    for (const item of group.items) {
      if (item.href === pathname) return { group, item };
      const child = item.children?.find((c) => c.href === pathname);
      if (child) return { group, item: child, parent: item };
    }
  }
  return undefined;
}

export function flattenNav(groups: readonly NavGroup[]): NavItem[] {
  return groups.flatMap((g) => g.items.flatMap((i) => [i, ...(i.children ?? [])]));
}
