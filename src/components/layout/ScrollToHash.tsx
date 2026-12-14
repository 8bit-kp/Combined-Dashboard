"use client";

import { useEffect } from "react";

/**
 * Scrolls to the URL #fragment once streamed content has mounted (the browser's own
 * jump runs before Suspense content exists). Render it inside the streamed section.
 */
export function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, []);
  return null;
}
