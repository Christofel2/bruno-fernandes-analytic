import { BarChart3, BookOpen, Globe, Sliders, Trophy } from "lucide-react";
import { DIMENSION_META, WEIGHT_SCHEMES } from "../../data/brunoData";
import type { SchemeId, TabId } from "../../types/analytics";

interface ControlBarProps {
  activeScheme: SchemeId;
  onSelectScheme: (scheme: SchemeId) => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_TABS: { id: TabId; label: string; shortLabel: string; icon: typeof BarChart3 }[] = [
  { id: "overview", label: "Ringkasan & Grafik Utama", shortLabel: "Ringkasan", icon: BarChart3 },
  { id: "top10", label: "Top 10 Dinamis & Leaderboard", shortLabel: "Top 10", icon: Trophy },
  { id: "profile", label: "Profil Bruno & Konteks Eropa", shortLabel: "Profil & Eropa", icon: Globe },
  { id: "methodology", label: "Metodologi & Anti-Bias", shortLabel: "Metodologi", icon: BookOpen },
];

export function ControlBar({
  activeScheme,
  onSelectScheme,
  activeTab,
  onSelectTab,
}: ControlBarProps) {
  const schemeInfo = WEIGHT_SCHEMES[activeScheme];

  return (
    <div className="sticky top-0 z-30 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Row 1: Weight Scheme Switcher + Active Weights */}
        <div className="py-2.5 flex flex-col gap-2 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
              <Sliders className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
              <span>Skema Bobot Global:</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {Object.values(WEIGHT_SCHEMES).map((scheme) => {
                const isActive = activeScheme === scheme.id;
                return (
                  <button
                    key={scheme.id}
                    type="button"
                    onClick={() => onSelectScheme(scheme.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: scheme.color }}
                      />
                      <span className="hidden sm:inline">{scheme.label}</span>
                      <span className="sm:hidden">{scheme.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 2: Full-width Navigation Tabs (unobstructed) */}
        <div className="flex items-center justify-between gap-4">
          <nav
            className="flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar flex-1 min-w-0"
            aria-label="Navigasi Dashboard"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-800/70"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive
                        ? "text-red-600 dark:text-red-400"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  />
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Compact active weights pill strip only on extra-wide screens (2xl+) */}
          <div className="hidden 2xl:flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 py-1.5 shrink-0">
            <span className="font-semibold text-slate-700 dark:text-slate-300 mr-0.5">Bobot:</span>
            {DIMENSION_META.map((d, i) => (
              <span
                key={d.key}
                className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800 font-mono font-medium whitespace-nowrap"
              >
                {d.short.split(" ")[0]} {schemeInfo.weights[i]}%
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
