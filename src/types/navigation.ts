/** Icon keys resolved to components in components/layout/navIcons.ts (config stays serialisable). */
export type NavIconKey =
  | "overview"
  | "score"
  | "protection"
  | "human"
  | "detection"
  | "services"
  | "compliance"
  | "integrations";

export interface NavItem {
  id: string;
  /** Screen id from docs/references/SCREEN_INVENTORY.md, e.g. "S01". */
  screen: string;
  label: string;
  href: string;
  icon?: NavIconKey;
  /** One-line purpose, used in page headers. */
  description: string;
  children?: readonly NavItem[];
}

export interface NavGroup {
  id: string;
  label: string;
  items: readonly NavItem[];
}

/** A resolved location in the nav tree. */
export interface NavMatch {
  group: NavGroup;
  item: NavItem;
  parent?: NavItem;
}
