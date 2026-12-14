"use client";

import { useSyncExternalStore } from "react";

/** Subscribe to an attribute on <html> (data-theme, data-sidebar). Server snapshot = fallback. */
export function useHtmlAttribute(name: string, fallback: string | null = null): string | null {
  return useSyncExternalStore(
    (onChange) => {
      const observer = new MutationObserver(onChange);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: [name] });
      return () => observer.disconnect();
    },
    () => document.documentElement.getAttribute(name),
    () => fallback,
  );
}
