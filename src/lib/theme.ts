export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "csd-theme";
export const DEFAULT_THEME: Theme = "dark";

/**
 * Inline script run before first paint so the stored theme is applied without a flash.
 * Kept tiny and dependency-free; it only reads localStorage and sets data-theme.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="${DEFAULT_THEME}"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;
