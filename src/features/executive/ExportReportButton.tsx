"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

/**
 * Q-04: the board report is this page, printed. Switches to the light theme for paper,
 * opens the browser's print dialog (Save as PDF), then restores the theme.
 */
export function ExportReportButton() {
  const toast = useToast();
  const onClick = () => {
    const html = document.documentElement;
    const prevTheme = html.getAttribute("data-theme");
    html.setAttribute("data-theme", "light");
    const restore = () => {
      if (prevTheme) html.setAttribute("data-theme", prevTheme);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    toast({ title: "Preparing board report", description: "Choose “Save as PDF” in the print dialog." });
    window.setTimeout(() => window.print(), 50);
  };
  return (
    <Button variant="primary" icon={<Printer />} onClick={onClick} className="print:hidden">
      Export board report
    </Button>
  );
}
