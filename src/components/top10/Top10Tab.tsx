import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Award, GitCompare, Search, X } from "lucide-react";
import {
  BRUNO_SEASONS,
  DIMENSION_META,
  SEASONS_ORDER,
  TOP10_LEADERBOARD,
  TOP10_TABLES,
  WEIGHT_SCHEMES,
} from "../../data/brunoData";
import type { SchemeId, SeasonKey, Top10Row } from "../../types/analytics";
import { fmtInt, fmtNum, getDimBarColor } from "../../utils/formatters";
import { RadarTooltip } from "../overview/ChartTooltips";

interface Top10TabProps {
  activeScheme: SchemeId;
  selectedSeason: SeasonKey;
  onSelectSeason: (season: SeasonKey) => void;
  isDark: boolean;
}

export function Top10Tab({
  activeScheme,
  selectedSeason,
  onSelectSeason,
  isDark,
}: Top10TabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [comparePlayer, setComparePlayer] = useState<Top10Row | null>(null);

  const schemeInfo = WEIGHT_SCHEMES[activeScheme];
  const currentSeasonMeta = useMemo(
    () => BRUNO_SEASONS.find((s) => s.season === selectedSeason) || BRUNO_SEASONS[4],
    [selectedSeason]
  );

  const rawRows = TOP10_TABLES[activeScheme][selectedSeason] || [];
  const brunoRow = useMemo(() => rawRows.find((r) => r.isBruno) || null, [rawRows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawRows;
    return rawRows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.club.toLowerCase().includes(q) ||
        r.pos.toLowerCase().includes(q)
    );
  }, [rawRows, searchQuery]);

  const currentLeaderboard = TOP10_LEADERBOARD[activeScheme] || [];

  const h2hRadarData = useMemo(() => {
    if (!comparePlayer || !brunoRow) return [];
    return DIMENSION_META.map((d, i) => ({
      dimension: d.short,
      bruno: brunoRow.dims[i],
      rival: comparePlayer.dims[i],
    }));
  }, [comparePlayer, brunoRow]);

  useEffect(() => {
    if (!comparePlayer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setComparePlayer(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [comparePlayer]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Season Selector & Context Bar */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-editorial space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Top 10 Gelandang Serang Dinamis per Musim + Anchor Bruno
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Dipilih ulang secara independen tiap musim berdasarkan{" "}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {schemeInfo.label}
              </span>
              . Klik baris pemain mana pun atau pilih di menu{" "}
              <span className="font-semibold text-red-600 dark:text-red-400">Bandingkan vs Bruno</span>{" "}
              di bawah untuk membuka duel Head-to-Head.
            </p>
          </div>

          {/* Season Pills */}
          <div className="flex flex-wrap gap-1.5">
            {SEASONS_ORDER.map((s) => {
              const meta = BRUNO_SEASONS.find((item) => item.season === s)!;
              const brunoRank = meta.ranks[activeScheme];
              const isSelected = selectedSeason === s;
              const isAnchorSeason = brunoRank > 10;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    onSelectSeason(s);
                    setComparePlayer(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border font-mono ${
                    isSelected
                      ? "bg-red-600 text-white border-red-600 shadow-sm"
                      : "bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span>{s}</span>
                  <span
                    className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-red-800 text-red-100"
                        : isAnchorSeason
                        ? "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300"
                        : "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300"
                    }`}
                  >
                    #{brunoRank}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Season Context Strip + Search */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 items-stretch">
          <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
            <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Musim &amp; Pool
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 font-mono">
              {selectedSeason}{" "}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                (N={currentSeasonMeta.poolN})
              </span>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
            <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Peringkat Bruno
            </div>
            <div className="text-base font-extrabold mt-0.5 font-mono flex items-center gap-2 flex-wrap">
              <span
                className={
                  currentSeasonMeta.ranks[activeScheme] <= 10
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                }
              >
                #{currentSeasonMeta.ranks[activeScheme]} / {currentSeasonMeta.poolN}
              </span>
              {currentSeasonMeta.ranks[activeScheme] > 10 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-sans font-bold">
                  ANCHOR
                </span>
              )}
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
            <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Skor Bruno vs Top 10
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 font-mono">
              {fmtNum(currentSeasonMeta.scores[activeScheme], 2)}{" "}
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                (Avg {fmtNum(currentSeasonMeta.poolStats.top10MeanScore[activeScheme], 2)})
              </span>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
            <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Median Pool (P50)
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 font-mono">
              {fmtNum(currentSeasonMeta.poolStats.medScore[activeScheme], 2)}
            </div>
          </div>

          {/* Search Filter & Quick Compare Dropdown */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-2 justify-center">
            <div className="relative w-full">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari pemain / klub..."
                className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative w-full">
              <GitCompare className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Bandingkan rival vs Bruno"
                value={comparePlayer?.name ?? ""}
                onChange={(e) => {
                  const found = rawRows.find((r) => !r.isBruno && r.name === e.target.value);
                  if (found) setComparePlayer(found);
                }}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="" className="bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                  Bandingkan vs Bruno...
                </option>
                {rawRows
                  .filter((r) => !r.isBruno)
                  .map((r) => (
                    <option
                      key={r.name}
                      value={r.name}
                      className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    >
                      #{r.rank} {r.name} ({r.club})
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Top 10 Table */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-editorial overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0B1120] text-slate-200 text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-3 font-semibold text-center w-14">Rank</th>
                <th className="py-3.5 px-3 font-semibold">Pemain &amp; Klub</th>
                <th className="py-3.5 px-2.5 font-semibold text-center">Pos</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Menit</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">npG+A/90</th>
                <th className="py-3.5 px-2 font-semibold text-center w-20">D1 Prog</th>
                <th className="py-3.5 px-2 font-semibold text-center w-20">D2 Kreasi</th>
                <th className="py-3.5 px-2 font-semibold text-center w-20">D3 Ruang</th>
                <th className="py-3.5 px-2 font-semibold text-center w-20">D4 Gol</th>
                <th className="py-3.5 px-2 font-semibold text-center w-20">D5 Press</th>
                <th className="py-3.5 px-3 font-semibold text-right">Skor</th>
                <th className="py-3.5 px-3 font-semibold text-center">Duel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={12}
                    className="py-8 text-center text-sm font-sans text-slate-500 dark:text-slate-400"
                  >
                    Tidak ada pemain yang cocok dengan "{searchQuery}" pada musim {selectedSeason}.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={`${row.rank}-${row.name}`}
                    onClick={() => {
                      if (!row.isBruno) setComparePlayer(row);
                    }}
                    title={row.isBruno ? undefined : `Klik untuk bandingkan ${row.name} vs Bruno Fernandes`}
                    className={`transition-colors ${
                      row.anchor
                        ? "bg-amber-50/90 dark:bg-amber-950/30 border-t-2 border-dashed border-amber-400 dark:border-amber-600"
                        : row.isBruno
                        ? "bg-red-50/85 dark:bg-red-950/35 ring-1 ring-inset ring-red-200 dark:ring-red-800/70"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer group"
                    }`}
                  >
                    <td className="py-3 px-3 text-center whitespace-nowrap">
                      {row.anchor ? (
                        <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-extrabold bg-red-600 text-white">
                          #{row.rank}
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold ${
                            row.rank === 1
                              ? "bg-amber-400 text-slate-950 shadow-sm"
                              : row.rank <= 3
                              ? "bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-950"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {row.rank}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-sans">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-bold ${
                            row.isBruno
                              ? "text-red-700 dark:text-red-400"
                              : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {row.name}
                        </span>
                        {row.isBruno && !row.anchor && (
                          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-red-600 text-white">
                            Target
                          </span>
                        )}
                        {row.anchor && (
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-200 dark:bg-amber-900/80 text-amber-950 dark:text-amber-200 border border-amber-400 dark:border-amber-700">
                            ANCHOR (#{row.rank} / {currentSeasonMeta.poolN})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {row.club}
                      </div>
                    </td>
                    <td className="py-3 px-2.5 text-center whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                        {row.pos}
                      </span>
                    </td>
                    <td className="py-3 px-2.5 text-right text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {fmtInt(row.mins)}
                    </td>
                    <td className="py-3 px-2.5 text-right font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      {fmtNum(row.npGA90, 2)}
                    </td>
                    {row.dims.map((dVal, i) => (
                      <td key={i} className="py-3 px-2 text-center whitespace-nowrap">
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                            {fmtNum(dVal, 1)}
                          </span>
                          <div className="w-14 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${getDimBarColor(dVal)}`}
                              style={{ width: `${Math.min(100, Math.max(0, dVal))}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    ))}
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <span
                        className={`text-sm font-extrabold ${
                          row.isBruno
                            ? "text-red-700 dark:text-red-400"
                            : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {fmtNum(row.score, 2)}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center whitespace-nowrap font-sans">
                      {row.isBruno ? (
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">—</span>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setComparePlayer(row);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-red-600 dark:hover:bg-red-500 dark:hover:text-white transition-colors cursor-pointer shadow-sm"
                        >
                          <GitCompare className="w-3 h-3" />
                          Bandingkan
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Skala Warna Dimensi:
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> ≥80 (Elit)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> 65–79,9
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> 45–64,9
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> &lt;45 (Lemah)
            </span>
          </div>
          <span>
            *Bruno tidak pernah dinaikkan paksa ke Top 10; saat di luar 10 besar tampil sebagai
            baris ke-11 ANCHOR.
          </span>
        </div>
      </section>

      {/* Head-to-Head Rival Comparison Modal (rendered via Portal directly in viewport) */}
      {comparePlayer &&
        brunoRow &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setComparePlayer(null)}
          >
            <div
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 animate-fade-in-up"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                  Perbandingan Head-to-Head • Musim {selectedSeason} ({schemeInfo.shortLabel})
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  Bruno Fernandes <span className="text-slate-400 font-normal">vs</span>{" "}
                  {comparePlayer.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Manchester United (#{brunoRow.rank}) vs {comparePlayer.club} (#{comparePlayer.rank})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComparePlayer(null)}
                aria-label="Tutup modal perbandingan"
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 items-center">
              {/* Radar */}
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={h2hRadarData}>
                    <PolarGrid stroke={isDark ? "#334155" : "#CBD5E1"} />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fontSize: 11, fill: isDark ? "#E2E8F0" : "#1E293B", fontWeight: 600 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tickCount={5}
                      tick={{ fontSize: 9.5, fill: isDark ? "#94A3B8" : "#64748B" }}
                    />
                    <Tooltip content={<RadarTooltip />} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Radar
                      name="Bruno Fernandes"
                      dataKey="bruno"
                      stroke="#DC2626"
                      fill="#DC2626"
                      fillOpacity={0.22}
                      strokeWidth={2.5}
                    />
                    <Radar
                      name={comparePlayer.name}
                      dataKey="rival"
                      stroke="#2563EB"
                      fill="#2563EB"
                      fillOpacity={0.2}
                      strokeWidth={2.5}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Delta Breakdown */}
              <div className="space-y-3 text-xs font-mono">
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-center">
                  <div>
                    <div className="text-[10px] font-sans text-slate-500 uppercase">Skor Komposit</div>
                    <div className="text-sm font-extrabold text-red-600 dark:text-red-400 mt-0.5">
                      {fmtNum(brunoRow.score, 2)}
                    </div>
                    <div className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">
                      vs {fmtNum(comparePlayer.score, 2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-sans text-slate-500 uppercase">npG+A / 90</div>
                    <div className="text-sm font-extrabold text-red-600 dark:text-red-400 mt-0.5">
                      {fmtNum(brunoRow.npGA90, 2)}
                    </div>
                    <div className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">
                      vs {fmtNum(comparePlayer.npGA90, 2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-sans text-slate-500 uppercase">Menit</div>
                    <div className="text-sm font-extrabold text-red-600 dark:text-red-400 mt-0.5">
                      {fmtInt(brunoRow.mins)}
                    </div>
                    <div className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">
                      vs {fmtInt(comparePlayer.mins)}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {DIMENSION_META.map((dim, i) => {
                    const bVal = brunoRow.dims[i];
                    const rVal = comparePlayer.dims[i];
                    const diff = bVal - rVal;
                    return (
                      <div
                        key={dim.key}
                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
                      >
                        <span className="font-sans font-semibold text-slate-700 dark:text-slate-200">
                          {dim.short}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="text-red-600 dark:text-red-400 font-bold">
                            {fmtNum(bVal, 1)}
                          </span>
                          <span className="text-slate-400">vs</span>
                          <span className="text-blue-600 dark:text-blue-400 font-bold">
                            {fmtNum(rVal, 1)}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10.5px] font-bold min-w-[52px] text-right ${
                              diff >= 0
                                ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300"
                                : "bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300"
                            }`}
                          >
                            {diff >= 0 ? "+" : ""}
                            {fmtNum(diff, 1)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}

      {/* Leaderboard Frekuensi Top 10 (6 Musim Penuh) */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-red-600 dark:text-red-400" />
              Leaderboard Frekuensi Top 10 (6 Musim Penuh 20/21–25/26)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Pemain dengan kemunculan terbanyak di Top 10 pada skema aktif:{" "}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {schemeInfo.label}
              </span>
              .
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/70 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/70 self-start sm:self-auto">
            Bruno #1 / Co-#1 di Semua Skema
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 px-3 font-semibold w-12 text-center">#</th>
                <th className="py-3 px-3 font-semibold">Pemain</th>
                <th className="py-3 px-3 font-semibold text-center">Frekuensi Top 10</th>
                <th className="py-3 px-3 font-semibold">Musim Masuk Top 10</th>
                <th className="py-3 px-3 font-semibold text-right">Rata-rata Skor Saat Top 10</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {currentLeaderboard.map((p, idx) => (
                <tr
                  key={p.name}
                  className={
                    p.isBruno
                      ? "bg-red-50/80 dark:bg-red-950/35 font-semibold"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }
                >
                  <td className="py-3 px-3 text-center font-bold text-slate-600 dark:text-slate-400">
                    {idx + 1}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap font-sans">
                    <span
                      className={
                        p.isBruno
                          ? "text-red-700 dark:text-red-400 font-bold"
                          : "text-slate-900 dark:text-white font-semibold"
                      }
                    >
                      {p.name}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center whitespace-nowrap">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                          p.isBruno
                            ? "bg-red-600 text-white"
                            : "bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {p.count} / 6
                      </span>
                      <div className="hidden sm:flex gap-0.5">
                        {Array.from({ length: 6 }).map((_, i) => (
                          <span
                            key={i}
                            className={`w-2.5 h-2 rounded-sm ${
                              i < p.count
                                ? p.isBruno
                                  ? "bg-red-600"
                                  : "bg-slate-700 dark:bg-slate-400"
                                : "bg-slate-200 dark:bg-slate-800"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-400 text-xs font-sans">
                    {p.seasons}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900 dark:text-white">
                    {fmtNum(p.avg, 2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
