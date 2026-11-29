import { useMemo, useState } from "react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { BRUNO_SEASONS, DIMENSION_META, WEIGHT_SCHEMES } from "../../data/brunoData";
import type { SchemeId, SeasonKey } from "../../types/analytics";
import { fmtNum, getDimBarColor } from "../../utils/formatters";
import {
  NpgaTooltip,
  RadarTooltip,
  RankingTooltip,
  ScoreVsPoolTooltip,
} from "./ChartTooltips";

interface OverviewTabProps {
  activeScheme: SchemeId;
  onSelectScheme: (scheme: SchemeId) => void;
  onJumpToSeason: (season: SeasonKey) => void;
  isDark: boolean;
}

export function OverviewTab({
  activeScheme,
  onSelectScheme,
  onJumpToSeason,
  isDark,
}: OverviewTabProps) {
  const [compareRadarSeason, setCompareRadarSeason] = useState<string>("25/26");
  const schemeInfo = WEIGHT_SCHEMES[activeScheme];

  const gridStroke = isDark ? "#1E293B" : "#E2E8F0";
  const axisTickColor = isDark ? "#94A3B8" : "#475569";
  const axisLabelStrong = isDark ? "#E2E8F0" : "#1E293B";
  const top10LineColor = isDark ? "#E2E8F0" : "#0F172A";

  const chartData = useMemo(
    () =>
      BRUNO_SEASONS.map((s) => ({
        season: s.season,
        rankDefault: s.ranks.default,
        rankCreation: s.ranks.creation,
        rankGoals: s.ranks.goals,
        brunoScore: s.scores[activeScheme],
        top10MeanScore: s.poolStats.top10MeanScore[activeScheme],
        medScore: s.poolStats.medScore[activeScheme],
        npG90: s.npG90,
        A90: s.A90,
        npGA90: s.npGA90,
        top10MeanNpga90: s.poolStats.top10MeanNpga90[activeScheme],
        p90Npga90: s.poolStats.p90Npga90,
        medNpga90: s.poolStats.medNpga90,
      })),
    [activeScheme]
  );

  const radarData = useMemo(() => {
    const best = BRUNO_SEASONS.find((s) => s.season === "23/24")!;
    const worst = BRUNO_SEASONS.find((s) => s.season === "21/22")!;
    const extra =
      compareRadarSeason !== "none"
        ? BRUNO_SEASONS.find((s) => s.season === compareRadarSeason)
        : null;

    return DIMENSION_META.map((dim, idx) => ({
      dimension: dim.short,
      fullLabel: dim.full,
      best2324: best.dims[idx],
      worst2122: worst.dims[idx],
      avg6: dim.avg6,
      ...(extra ? { extraSeason: extra.dims[idx] } : {}),
    }));
  }, [compareRadarSeason]);

  const handleChartClick = (state: { activeLabel?: string } | null) => {
    if (state?.activeLabel) {
      onJumpToSeason(state.activeLabel as SeasonKey);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Active Scheme Banner */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-editorial">
        <div className="flex items-start gap-3.5">
          <div
            className="w-1.5 h-12 rounded-full shrink-0 mt-0.5"
            style={{ backgroundColor: schemeInfo.color }}
          />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Skema Evaluasi Aktif
            </div>
            <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {schemeInfo.label}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {schemeInfo.description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70 font-semibold">
            Top 10 (7 Msm): {schemeInfo.summary.top10_7}/7
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/70 font-semibold">
            Top 20 (6 Msm): {schemeInfo.summary.top20_6}/6
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold">
            Tren: {schemeInfo.summary.slope6}/msm
          </span>
        </div>
      </div>

      {/* 4 Editorial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial hover:shadow-editorial-hover transition-shadow flex flex-col justify-between">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Top 10 (6 Musim Penuh)
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight">
              {schemeInfo.summary.top10_6}
              <span className="text-base font-semibold text-slate-400 dark:text-slate-500 ml-1">
                / 6 musim
              </span>
            </div>
            {/* 6-slot visual indicator */}
            <div className="mt-2.5 flex gap-1">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 flex-1 rounded-full ${
                    idx < schemeInfo.summary.top10_6
                      ? "bg-emerald-500"
                      : "bg-slate-200 dark:bg-slate-800"
                  }`}
                />
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Lolos minimal ≥4/6 ({schemeInfo.summary.top10_7}/7 incl. 19/20*)
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial hover:shadow-editorial-hover transition-shadow flex flex-col justify-between">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 to-rose-400" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Rata-rata Skor (6 Musim)
            </span>
            <div className="p-2 rounded-xl bg-red-50 dark:bg-red-950/70 text-red-600 dark:text-red-400">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight">
              {fmtNum(schemeInfo.summary.mean6, 2)}
              <span className="text-sm font-semibold text-slate-400 dark:text-slate-500 ml-1">
                / 100
              </span>
            </div>
            <div className="mt-2.5 w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-500"
                style={{ width: `${Math.min(100, schemeInfo.summary.mean6)}%` }}
              />
            </div>
            <div className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 font-mono">
              Std Dev:{" "}
              <span className="font-bold text-slate-900 dark:text-slate-200">
                {fmtNum(schemeInfo.summary.std6, 2)}
              </span>{" "}
              (&lt;8,0) • Tren{" "}
              <span className="font-bold text-slate-900 dark:text-slate-200">
                {schemeInfo.summary.slope6}
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial hover:shadow-editorial-hover transition-shadow flex flex-col justify-between">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-400" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Koefisien Variasi (CV)
            </span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight">
              {fmtNum(schemeInfo.summary.cv6, 2)}%
            </div>
            <div className="mt-2.5 w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-500"
                style={{ width: `${Math.min(100, schemeInfo.summary.cv6 * 10)}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Stabil (jauh di bawah ambang &lt;10%)
            </div>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="relative overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial hover:shadow-editorial-hover transition-shadow flex flex-col justify-between">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-slate-800 to-slate-500 dark:from-slate-400 dark:to-slate-600" />
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Menit &amp; Kontribusi PL
            </span>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white tracking-tight">
              19.942
              <span className="text-base font-semibold text-slate-400 dark:text-slate-500 ml-1">
                mnt
              </span>
            </div>
            <div className="mt-2.5 flex gap-1 text-[10px] font-mono text-slate-500 dark:text-slate-400">
              <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">230 laga</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                6 msm &gt;3k mnt
              </span>
            </div>
            <div className="mt-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
              71G (45 npG + 26 Pen) &amp; 72A •{" "}
              <span className="font-bold text-red-600 dark:text-red-400">0,528/90</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Interactive Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* CHART (A): Ranking per Season */}
        <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial flex flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                Grafik (a) • Uji Sensitivitas
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Sumbu Y Terbalik (#1 Terbaik)
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              Peringkat Bruno Fernandes per Musim (3 Skema Bobot)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Garis tebal = skema aktif ({schemeInfo.shortLabel}). Klik titik musim untuk melihat
              tabel Top 10 musim tersebut.
            </p>
          </div>

          <div className="w-full h-[335px] cursor-pointer">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 14, right: 20, left: -12, bottom: 8 }}
                onClick={handleChartClick}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <ReferenceArea y1={1} y2={10.5} fill="#16A34A" fillOpacity={isDark ? 0.14 : 0.08} />
                <ReferenceArea y1={10.5} y2={20.5} fill="#FACC15" fillOpacity={isDark ? 0.1 : 0.1} />
                <ReferenceLine
                  y={10.5}
                  stroke="#16A34A"
                  strokeDasharray="5 4"
                  strokeWidth={1.5}
                  label={{
                    value: "Batas Top 10",
                    position: "insideTopRight",
                    fill: "#16A34A",
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                />
                <XAxis
                  dataKey="season"
                  tick={{ fontSize: 11.5, fill: axisLabelStrong, fontWeight: 600 }}
                  axisLine={{ stroke: gridStroke }}
                />
                <YAxis
                  reversed
                  domain={[1, 25]}
                  ticks={[1, 5, 10, 15, 20, 25]}
                  tickFormatter={(v) => `#${v}`}
                  tick={{ fontSize: 11.5, fill: axisTickColor }}
                  axisLine={{ stroke: gridStroke }}
                />
                <Tooltip content={<RankingTooltip activeScheme={activeScheme} />} />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />

                <Line
                  type="monotone"
                  dataKey="rankDefault"
                  name="Default (20%×5)"
                  stroke="#DC2626"
                  strokeWidth={activeScheme === "default" ? 3.5 : 1.75}
                  strokeOpacity={activeScheme === "default" ? 1 : 0.4}
                  strokeDasharray={activeScheme === "default" ? undefined : "4 3"}
                  dot={{
                    r: activeScheme === "default" ? 5.5 : 3.5,
                    fill: "#DC2626",
                    stroke: isDark ? "#0F172A" : "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="rankCreation"
                  name="Alt 1: Fokus Kreasi"
                  stroke="#2563EB"
                  strokeWidth={activeScheme === "creation" ? 3.5 : 1.75}
                  strokeOpacity={activeScheme === "creation" ? 1 : 0.45}
                  strokeDasharray={activeScheme === "creation" ? undefined : "5 4"}
                  dot={{
                    r: activeScheme === "creation" ? 5.5 : 3.5,
                    fill: "#2563EB",
                    stroke: isDark ? "#0F172A" : "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="rankGoals"
                  name="Alt 2: Fokus Gol"
                  stroke="#D97706"
                  strokeWidth={activeScheme === "goals" ? 3.5 : 1.75}
                  strokeOpacity={activeScheme === "goals" ? 1 : 0.45}
                  strokeDasharray={activeScheme === "goals" ? undefined : "3 3"}
                  dot={{
                    r: activeScheme === "goals" ? 5.5 : 3.5,
                    fill: "#D97706",
                    stroke: isDark ? "#0F172A" : "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>*19/20 = musim parsial sejak Jan 2020 (1.192 mnt)</span>
            <button
              type="button"
              onClick={() => onJumpToSeason("23/24")}
              className="inline-flex items-center gap-1 font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              Puncak: #1 di semua skema (23/24)
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* CHART (B): Composite Score vs Top 10 Mean & Pool Median (with Gradient Area) */}
        <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial flex flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                Grafik (b) • Posisi Relatif Pool
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950">
                {schemeInfo.shortLabel}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              Skor Komposit Bruno vs Rata-rata Top 10 &amp; Median Pool
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Skala persentil 0–100 di dalam pool (~214–227 pemain/musim). Area merah menunjukkan
              margin keunggulan Bruno.
            </p>
          </div>

          <div className="w-full h-[335px] cursor-pointer">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 14, right: 20, left: -12, bottom: 8 }}
                onClick={handleChartClick}
              >
                <defs>
                  <linearGradient id="brunoScoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={isDark ? 0.35 : 0.22} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis
                  dataKey="season"
                  tick={{ fontSize: 11.5, fill: axisLabelStrong, fontWeight: 600 }}
                  axisLine={{ stroke: gridStroke }}
                />
                <YAxis
                  domain={[42, 84]}
                  ticks={[45, 50, 55, 60, 65, 70, 75, 80]}
                  tick={{ fontSize: 11.5, fill: axisTickColor }}
                  axisLine={{ stroke: gridStroke }}
                />
                <Tooltip content={<ScoreVsPoolTooltip activeScheme={activeScheme} />} />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />

                <Area
                  type="monotone"
                  dataKey="brunoScore"
                  name={`Bruno (${schemeInfo.shortLabel})`}
                  stroke="#DC2626"
                  strokeWidth={3.5}
                  fill="url(#brunoScoreGradient)"
                  dot={{
                    r: 5.5,
                    fill: "#DC2626",
                    stroke: isDark ? "#0F172A" : "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="top10MeanScore"
                  name="Rata-rata Top 10 Musim"
                  stroke={top10LineColor}
                  strokeWidth={2.25}
                  strokeDasharray="6 4"
                  dot={{ r: 4, fill: top10LineColor }}
                />
                <Line
                  type="monotone"
                  dataKey="medScore"
                  name="Median Pool (P50)"
                  stroke="#64748B"
                  strokeWidth={2}
                  strokeDasharray="2 4"
                  dot={{ r: 3, fill: "#64748B" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Selalu unggul +10,9 hingga +29,0 poin di atas median pool</span>
            <span className="font-semibold font-mono text-slate-700 dark:text-slate-200">
              Mean 6 Msm: {fmtNum(schemeInfo.summary.mean6, 2)} (CV{" "}
              {fmtNum(schemeInfo.summary.cv6, 2)}%)
            </span>
          </div>
        </section>

        {/* CHART (C): 5-Dimension Radar */}
        <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial flex flex-col">
          <div className="mb-3 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                Grafik (c) • Anatomi Gaya Bermain
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                Profil Radar 5 Dimensi Bruno Fernandes
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Musim Terbaik (23/24) vs Terlemah (21/22) vs Rata-rata 6 Musim Penuh.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="radar-compare"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
              >
                Overlay:
              </label>
              <select
                id="radar-compare"
                value={compareRadarSeason}
                onChange={(e) => setCompareRadarSeason(e.target.value)}
                className="text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-red-500 cursor-pointer"
              >
                <option value="none">Tidak ada tambahan</option>
                <option value="19/20*">19/20* (Parsial)</option>
                <option value="20/21">20/21 (18G+12A)</option>
                <option value="22/23">22/23 (Rank #4)</option>
                <option value="24/25">24/25 (Pressing 75,8)</option>
                <option value="25/26">25/26 (21 Assist)</option>
              </select>
            </div>
          </div>

          <div className="w-full h-[335px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                <PolarGrid stroke={isDark ? "#334155" : "#CBD5E1"} />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fontSize: 11.5, fill: axisLabelStrong, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tickCount={6}
                  tick={{ fontSize: 10, fill: axisTickColor }}
                />
                <Tooltip content={<RadarTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11.5px", paddingTop: "6px" }} />

                <Radar
                  name="Terbaik: 23/24 (#1)"
                  dataKey="best2324"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.18}
                  strokeWidth={2.5}
                />
                <Radar
                  name="Rata-rata 6 Musim"
                  dataKey="avg6"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.1}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
                <Radar
                  name="Terlemah: 21/22 (#22)"
                  dataKey="worst2122"
                  stroke="#EF4444"
                  fill="#EF4444"
                  fillOpacity={0.14}
                  strokeWidth={2.5}
                />
                {compareRadarSeason !== "none" && (
                  <Radar
                    name={`Pembanding: ${compareRadarSeason}`}
                    dataKey="extraSeason"
                    stroke="#F59E0B"
                    fill="#F59E0B"
                    fillOpacity={0.16}
                    strokeWidth={2.5}
                  />
                )}
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Mini D1-D5 Average Progress Strip */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-5 gap-2 text-center text-[11px] font-mono">
            {DIMENSION_META.map((d) => (
              <div
                key={d.key}
                className="bg-slate-50 dark:bg-slate-800/70 rounded-xl py-2 px-1.5 border border-slate-100 dark:border-slate-700/70"
              >
                <div className="text-slate-500 dark:text-slate-400 font-sans font-semibold text-[10px] truncate">
                  {d.short.split(" ")[0]}
                </div>
                <div
                  className={`font-extrabold mt-0.5 ${
                    d.avg6 >= 75
                      ? "text-emerald-600 dark:text-emerald-400"
                      : d.avg6 < 40
                      ? "text-red-600 dark:text-red-400"
                      : "text-slate-800 dark:text-slate-200"
                  }`}
                >
                  P{fmtNum(d.avg6, 1)}
                </div>
                <div className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getDimBarColor(d.avg6)}`}
                    style={{ width: `${d.avg6}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CHART (D): Non-Penalty G+A per 90 */}
        <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial flex flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
                Grafik (d) • Produktivitas Open Play
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/70">
                Stacked Bar + 3 Tolok Ukur Pool
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              Non-Penalty G+A per 90 Menit vs Tolok Ukur Pool
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Memisahkan gol open-play (npG/90) &amp; assist (A/90); garis Top 10 mengikuti skema
              aktif.
            </p>
          </div>

          <div className="w-full h-[335px] cursor-pointer">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 14, right: 16, left: -12, bottom: 8 }}
                onClick={handleChartClick}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis
                  dataKey="season"
                  tick={{ fontSize: 11.5, fill: axisLabelStrong, fontWeight: 600 }}
                  axisLine={{ stroke: gridStroke }}
                />
                <YAxis
                  domain={[0, 1.0]}
                  ticks={[0, 0.2, 0.4, 0.6, 0.8, 1.0]}
                  tick={{ fontSize: 11.5, fill: axisTickColor }}
                  axisLine={{ stroke: gridStroke }}
                />
                <Tooltip content={<NpgaTooltip activeScheme={activeScheme} />} />
                <Legend wrapperStyle={{ fontSize: "11.5px", paddingTop: "8px" }} />

                <Bar
                  dataKey="npG90"
                  name="Bruno: npG/90"
                  stackId="a"
                  fill="#DC2626"
                  radius={[0, 0, 0, 0]}
                  maxBarSize={42}
                />
                <Bar
                  dataKey="A90"
                  name="Bruno: Assists/90"
                  stackId="a"
                  fill="#F97316"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={42}
                />
                <Line
                  type="monotone"
                  dataKey="top10MeanNpga90"
                  name="Rata-rata Top 10"
                  stroke={top10LineColor}
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                  dot={{ r: 4, fill: top10LineColor }}
                />
                <Line
                  type="monotone"
                  dataKey="p90Npga90"
                  name="Persentil ke-90 Pool"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  strokeDasharray="4 3 1 3"
                  dot={{ r: 3.5, fill: "#3B82F6" }}
                />
                <Line
                  type="monotone"
                  dataKey="medNpga90"
                  name="Median Pool"
                  stroke="#64748B"
                  strokeWidth={2}
                  strokeDasharray="2 3"
                  dot={{ r: 3, fill: "#64748B" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Pergeseran peran: npG/90 turun (0,30 → 0,15), A/90 melonjak ke 0,62 di 25/26</span>
            <span className="font-semibold font-mono text-slate-700 dark:text-slate-200">
              7 Musim: 0,528 npG+A/90
            </span>
          </div>
        </section>
      </div>

      {/* Sensitivity Quick Summary Table */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Ringkasan Uji Sensitivitas 3 Skema Bobot (6 Musim Penuh 20/21–25/26 vs 7 Musim)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Klik salah satu baris untuk mengaktifkan skema bobot tersebut secara global.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 px-3 py-1.5 rounded-full self-start sm:self-auto">
            <ShieldCheck className="w-3.5 h-3.5" />
            Kesimpulan Tidak Berubah di Semua Skema
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-wider bg-slate-50 dark:bg-slate-950/60">
                <th className="py-3 px-3 font-semibold">Skema Bobot</th>
                <th className="py-3 px-3 font-semibold text-right">Mean (6 Msm)</th>
                <th className="py-3 px-3 font-semibold text-right">Std Dev</th>
                <th className="py-3 px-3 font-semibold text-right">CV (%)</th>
                <th className="py-3 px-3 font-semibold text-right">Tren / Msm</th>
                <th className="py-3 px-3 font-semibold text-center">Top 10 (6 Msm)</th>
                <th className="py-3 px-3 font-semibold text-center">Top 20 (6 Msm)</th>
                <th className="py-3 px-3 font-semibold text-center">Top 10 (7 Msm)</th>
                <th className="py-3 px-3 font-semibold text-center">Status Ambang</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {Object.values(WEIGHT_SCHEMES).map((s) => {
                const isAct = activeScheme === s.id;
                return (
                  <tr
                    key={s.id}
                    onClick={() => onSelectScheme(s.id)}
                    className={`cursor-pointer transition-colors ${
                      isAct
                        ? "bg-red-50/80 dark:bg-red-950/40 font-semibold"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <td className="py-3.5 px-3 whitespace-nowrap font-sans">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="text-slate-900 dark:text-white">{s.label}</span>
                        {isAct && (
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950">
                            Aktif
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-800 dark:text-slate-200">
                      {fmtNum(s.summary.mean6, 2)}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-700 dark:text-slate-300">
                      {fmtNum(s.summary.std6, 2)}
                    </td>
                    <td className="py-3.5 px-3 text-right text-emerald-700 dark:text-emerald-400 font-bold">
                      {fmtNum(s.summary.cv6, 2)}%
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-700 dark:text-slate-300">
                      {s.summary.slope6}
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-slate-900 dark:text-white">
                      {s.summary.top10_6} / 6
                    </td>
                    <td className="py-3.5 px-3 text-center text-slate-700 dark:text-slate-300">
                      {s.summary.top20_6} / 6
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-slate-900 dark:text-white">
                      {s.summary.top10_7} / 7
                    </td>
                    <td className="py-3.5 px-3 text-center font-sans">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70">
                        Konsisten (Elit)
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
