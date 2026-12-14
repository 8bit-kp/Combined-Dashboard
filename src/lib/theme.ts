export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "csd-theme";
export const DEFAULT_THEME: Theme = "dark";

/** Desktop sidebar collapse preference; mirrored to <html data-sidebar="collapsed">. */
export const SIDEBAR_STORAGE_KEY = "csd-sidebar";

/**
 * Inline script run before first paint so stored preferences apply without a flash or layout shift.
 * Kept tiny and dependency-free; it only reads localStorage and sets data attributes.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="${DEFAULT_THEME}"}d.setAttribute("data-theme",t);if(localStorage.getItem("${SIDEBAR_STORAGE_KEY}")==="collapsed"){d.setAttribute("data-sidebar","collapsed")}}catch(e){}})();`;
