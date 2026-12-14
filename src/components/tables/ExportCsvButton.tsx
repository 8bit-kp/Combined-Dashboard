"use client";

import { Download } from "lucide-react";
import { downloadCsv, toCsv, type CsvColumn, type CsvRow } from "@/lib/csv";
import { Button, type ButtonProps } from "../ui/Button";
import { useToast } from "../ui/Toast";

export interface ExportCsvButtonProps {
  filename: string;
  columns: readonly CsvColumn[];
  rows: readonly CsvRow[];
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
}

/** Client-side CSV export of the given rows; confirms with a toast. No data leaves the browser. */
export function ExportCsvButton({ filename, columns, rows, label = "Export CSV", variant = "secondary", size = "sm" }: ExportCsvButtonProps) {
  const toast = useToast();
  return (
    <Button
      variant={variant}
      size={size}
      icon={<Download />}
      disabled={rows.length === 0}
      onClick={() => {
        downloadCsv(filename, toCsv(columns, rows));
        toast({ tone: "good", title: "CSV exported", description: `${rows.length} rows saved as ${filename}.csv` });
      }}
    >
      {label}
    </Button>
  );
}
