import { navigation } from "@/data/config/navigation";
import type { NavGroup, NavMatch } from "@/types/navigation";
import { findNavMatch } from "../nav";

export function getNavigation(): readonly NavGroup[] {
  return navigation;
}

export function getNavItem(pathname: string): NavMatch {
  const match = findNavMatch(navigation, pathname);
  if (!match) throw new Error(`No navigation entry for ${pathname}`);
  return match;
}
