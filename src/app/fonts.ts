import localFont from "next/font/local";

/** Space Grotesk — UI, headings, body. SIL OFL 1.1 (see ./fonts/OFL-SpaceGrotesk.txt). */
export const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-space-grotesk",
});

/** JetBrains Mono — KPI figures, labels, IDs, timestamps. SIL OFL 1.1 (see ./fonts/OFL-JetBrainsMono.txt). */
export const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "100 800",
  style: "normal",
  display: "swap",
  variable: "--font-jetbrains-mono",
});
