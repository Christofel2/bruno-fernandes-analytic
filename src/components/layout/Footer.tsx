import { Info } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <div>
          Sumber dataset:{" "}
          <span className="font-mono text-slate-700 dark:text-slate-200 font-medium">
            stats_clean.csv
          </span>{" "}
          (Sofascore API • 13.495 baris • 1.858 pemain unik • 5 Liga Top Eropa 19/20–25/26).
        </div>
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>Eksekusi analitik: 28 November 2026 • Tanpa interpolasi atau tebakan data hilang</span>
        </div>
      </div>
    </footer>
  );
}
