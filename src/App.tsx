import { useEffect, useState } from "react";
import { ControlBar } from "./components/layout/ControlBar";
import { Footer } from "./components/layout/Footer";
import { HeroHeader } from "./components/layout/HeroHeader";
import { MethodologyTab } from "./components/methodology/MethodologyTab";
import { OverviewTab } from "./components/overview/OverviewTab";
import { ProfileTab } from "./components/profile/ProfileTab";
import { Top10Tab } from "./components/top10/Top10Tab";
import type { SchemeId, SeasonKey, TabId } from "./types/analytics";

export default function App() {
  const [activeScheme, setActiveScheme] = useState<SchemeId>("default");
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [selectedSeason, setSelectedSeason] = useState<SeasonKey>("23/24");
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("bruno-analytics-theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      window.localStorage.setItem("bruno-analytics-theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("bruno-analytics-theme", "light");
    }
  }, [isDark]);

  const handleJumpToSeason = (season: SeasonKey) => {
    setSelectedSeason(season);
    setActiveTab("top10");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060A13] text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col">
      <HeroHeader
        activeScheme={activeScheme}
        onSelectScheme={setActiveScheme}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <ControlBar
        activeScheme={activeScheme}
        onSelectScheme={setActiveScheme}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === "overview" && (
          <OverviewTab
            activeScheme={activeScheme}
            onSelectScheme={setActiveScheme}
            onJumpToSeason={handleJumpToSeason}
            isDark={isDark}
          />
        )}

        {activeTab === "top10" && (
          <Top10Tab
            activeScheme={activeScheme}
            selectedSeason={selectedSeason}
            onSelectSeason={setSelectedSeason}
            isDark={isDark}
          />
        )}

        {activeTab === "profile" && <ProfileTab activeScheme={activeScheme} />}

        {activeTab === "methodology" && <MethodologyTab />}
      </main>

      <Footer />
    </div>
  );
}
