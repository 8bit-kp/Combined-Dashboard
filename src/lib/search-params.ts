/**
 * Global dashboard URL state: ?customer=<id>&month=<YYYY-MM> (TD-13).
 * Pure helpers — no data imports, so both server and client code can use them.
 */
export const PARAM_CUSTOMER = "customer";
export const PARAM_MONTH = "month";

/** Keys carried across navigation; page-level filters are deliberately dropped. */
export const GLOBAL_PARAM_KEYS = [PARAM_CUSTOMER, PARAM_MONTH] as const;

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Build "?customer=…&month=…" from any params source, keeping only global keys. Empty → "". */
export function globalQuery(params: URLSearchParams | RawSearchParams): string {
  const out = new URLSearchParams();
  for (const key of GLOBAL_PARAM_KEYS) {
    const v = params instanceof URLSearchParams ? params.get(key) : firstValue(params[key]);
    if (v) out.set(key, v);
  }
  const s = out.toString();
  return s ? `?${s}` : "";
}

/** Append the global query to an internal href. */
export function withQuery(href: string, query: string): string {
  if (!query) return href;
  const [path = "", hash] = href.split("#", 2);
  return `${path}${query}${hash !== undefined ? `#${hash}` : ""}`;
}
