import { CheckCircle2, Database, Moon, ShieldCheck, Sun } from "lucide-react";
import { WEIGHT_SCHEMES } from "../../data/brunoData";
import type { SchemeId } from "../../types/analytics";

interface HeroHeaderProps {
  activeScheme: SchemeId;
  onSelectScheme: (scheme: SchemeId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HeroHeader({
  activeScheme,
  onSelectScheme,
  isDark,
  onToggleTheme,
}: HeroHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-[#0B1120] text-white border-b border-slate-800/80 hero-pitch-grid">
      {/* Subtle decorative top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-10">
        {/* Top utility strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 text-red-300 border border-red-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              Audit Analitik Sepak Bola • 5 Liga Top Eropa
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/80">
              <Database className="w-3.5 h-3.5 text-slate-400" />
              Sofascore (<span className="font-mono text-slate-200">stats_clean.csv</span>)
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/80 font-mono text-[11px]">
              13.495 baris • 1.858 pemain unik • 28 Nov 2026
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-blue-300" />
                <span>Mode Gelap</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          {/* Editorial Headline */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
              Evaluasi Objektif Bruno Fernandes:{" "}
              <span className="bg-gradient-to-r from-red-400 via-rose-400 to-orange-300 bg-clip-text text-transparent">
                Konsisten Elit
              </span>{" "}
              atau{" "}
              <span className="text-slate-300">One Season Wonder?</span>
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-200 border border-slate-700/70">
                PERIODE: 2019/20* – 2025/26
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-200 border border-slate-700/70">
                POOL: AM/MC ≥900 MNT (214–227/MUSIM)
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-200 border border-slate-700/70">
                5 DIMENSI • 3 SKEMA BOBOT
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Pengukuran berbasis metodologi terkunci terhadap pool gelandang serang &amp; playmaker
              berbasis peran (posisi primer <span className="font-mono text-white">AM/MC</span>,
              ≥900 menit/musim) menggunakan skor komposit persentil 5 dimensi dengan uji sensitivitas
              lintas 3 skema bobot.
            </p>
          </div>

          {/* Editorial Verdict Card */}
          <div className="lg:shrink-0 w-full lg:w-[370px]">
            <div className="relative rounded-2xl bg-slate-900/80 backdrop-blur-md border border-emerald-500/35 p-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Vonis Metodologi Terkunci
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  3 / 3 SKEMA LOLOS
                </span>
              </div>

              <div className="text-2xl font-extrabold text-white tracking-tight">
                KONSISTEN (ELIT)
              </div>
              <div className="text-xs sm:text-sm font-medium text-emerald-300/90 mt-0.5">
                Bukan One Season Wonder
              </div>

              {/* Interactive 3-scheme mini verdict strip */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {(["default", "creation", "goals"] as SchemeId[]).map((id) => {
                  const s = WEIGHT_SCHEMES[id];
                  const isAct = activeScheme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectScheme(id)}
                      className={`text-left rounded-xl p-2 border transition-all cursor-pointer ${
                        isAct
                          ? "bg-slate-800 border-white/40 ring-1 ring-white/20"
                          : "bg-slate-950/60 border-slate-800 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 truncate">
                        {id === "default" ? "Default" : id === "creation" ? "Kreasi" : "Gol"}
                      </div>
                      <div className="text-xs font-extrabold font-mono text-white">
                        {s.summary.top10_6}/6{" "}
                        <span className="text-[10px] font-normal text-emerald-400">Top 10</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 pt-3 border-t border-slate-800 text-[11.5px] text-slate-300 leading-relaxed">
                Lolos syarat konsisten (≥4/6 musim penuh di Top 10 &amp; CV &lt;10%) di seluruh 3
                skema bobot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
