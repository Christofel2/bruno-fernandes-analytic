import { BRUNO_SEASONS, WEIGHT_SCHEMES } from "../../data/brunoData";
import type { SchemeId } from "../../types/analytics";
import { fmtInt, fmtNum } from "../../utils/formatters";

interface BaseTooltipProps {
  active?: boolean;
  payload?: Array<{
    dataKey?: string;
    name?: string;
    value?: number;
    color?: string;
  }>;
  label?: string;
}

interface SchemeTooltipProps extends BaseTooltipProps {
  activeScheme: SchemeId;
}

export function RankingTooltip({ active, payload, label, activeScheme }: SchemeTooltipProps) {
  if (!active || !payload || !payload.length || !label) return null;
  const row = BRUNO_SEASONS.find((s) => s.season === label);
  if (!row) return null;

  return (
    <div className="bg-slate-950/95 backdrop-blur-md text-slate-50 border border-slate-700/80 rounded-xl shadow-2xl p-3.5 text-xs min-w-[240px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <span className="font-bold text-sm text-white">Musim {label}</span>
        <span className="text-slate-400 font-mono text-[11px]">Pool: {row.poolN} pemain</span>
      </div>
      <div className="space-y-1.5">
        {(["default", "creation", "goals"] as SchemeId[]).map((key) => {
          const scheme = WEIGHT_SCHEMES[key];
          const isAct = key === activeScheme;
          const rank = row.ranks[key];
          const score = row.scores[key];
          return (
            <div
              key={key}
              className={`flex items-center justify-between gap-3 px-2 py-1.5 rounded-lg ${
                isAct ? "bg-slate-800/90 ring-1 ring-slate-600 font-semibold" : "opacity-80"
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                  style={{ backgroundColor: scheme.color }}
                />
                <span>{scheme.shortLabel}</span>
              </span>
              <span className="font-mono text-right">
                <span className={rank <= 10 ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>
                  #{rank}
                </span>
                <span className="text-slate-400 ml-1.5">({fmtNum(score, 2)})</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ScoreVsPoolTooltip({ active, payload, label, activeScheme }: SchemeTooltipProps) {
  if (!active || !payload || !payload.length || !label) return null;
  const row = BRUNO_SEASONS.find((s) => s.season === label);
  if (!row) return null;

  const bruno = row.scores[activeScheme];
  const top10 = row.poolStats.top10MeanScore[activeScheme];
  const med = row.poolStats.medScore[activeScheme];
  const diffTop10 = bruno - top10;
  const diffMed = bruno - med;

  return (
    <div className="bg-slate-950/95 backdrop-blur-md text-slate-50 border border-slate-700/80 rounded-xl shadow-2xl p-3.5 text-xs min-w-[245px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <span className="font-bold text-sm text-white">Musim {label}</span>
        <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 font-mono font-bold text-[11px]">
          Rank #{row.ranks[activeScheme]}
        </span>
      </div>
      <div className="space-y-1.5 font-mono">
        <div className="flex justify-between">
          <span className="text-red-400 font-sans font-semibold">Bruno Fernandes</span>
          <span className="font-bold text-white">{fmtNum(bruno, 2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-300 font-sans">Rata-rata Top 10</span>
          <span>{fmtNum(top10, 2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400 font-sans">Median Pool (P50)</span>
          <span>{fmtNum(med, 2)}</span>
        </div>
        <div className="border-t border-slate-800 pt-2 mt-2 flex justify-between text-[11px]">
          <span className="text-slate-400 font-sans">Selisih vs Top 10:</span>
          <span className={diffTop10 >= 0 ? "text-emerald-400 font-bold" : "text-amber-300 font-bold"}>
            {diffTop10 >= 0 ? "+" : ""}
            {fmtNum(diffTop10, 2)} poin
          </span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-slate-400 font-sans">Selisih vs Median:</span>
          <span className="text-emerald-400 font-bold">+{fmtNum(diffMed, 2)} poin</span>
        </div>
      </div>
    </div>
  );
}

export function RadarTooltip({ active, payload, label }: BaseTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-slate-950/95 backdrop-blur-md text-slate-50 border border-slate-700/80 rounded-xl shadow-2xl p-3 text-xs min-w-[215px]">
      <div className="font-bold text-white border-b border-slate-800 pb-1.5 mb-2">{label}</div>
      <div className="space-y-1.5 font-mono">
        {payload.map((entry) => (
          <div key={String(entry.dataKey)} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 font-sans">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-slate-200">{entry.name}</span>
            </span>
            <span className="font-bold text-white">P{fmtNum(entry.value, 1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NpgaTooltip({ active, payload, label, activeScheme }: SchemeTooltipProps) {
  if (!active || !payload || !payload.length || !label) return null;
  const row = BRUNO_SEASONS.find((s) => s.season === label);
  if (!row) return null;

  return (
    <div className="bg-slate-950/95 backdrop-blur-md text-slate-50 border border-slate-700/80 rounded-xl shadow-2xl p-3.5 text-xs min-w-[255px]">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
        <span className="font-bold text-sm text-white">Musim {label}</span>
        <span className="text-slate-400 font-mono text-[11px]">{fmtInt(row.mins)} menit</span>
      </div>
      <div className="space-y-1.5 font-mono">
        <div className="flex justify-between font-bold text-white bg-slate-800/90 px-2.5 py-1.5 rounded-lg">
          <span className="font-sans">Bruno Total (npG+A)/90</span>
          <span className="text-red-400">{fmtNum(row.npGA90, 2)}</span>
        </div>
        <div className="flex justify-between pl-2">
          <span className="text-red-300 font-sans">• Non-Penalty Goals/90 ({row.npG} gol)</span>
          <span>{fmtNum(row.npG90, 2)}</span>
        </div>
        <div className="flex justify-between pl-2">
          <span className="text-orange-300 font-sans">• Assists/90 ({row.A} ast)</span>
          <span>{fmtNum(row.A90, 2)}</span>
        </div>
        <div className="border-t border-slate-800 pt-2 mt-2 space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-300 font-sans">
              Rata-rata Top 10 ({WEIGHT_SCHEMES[activeScheme].shortLabel})
            </span>
            <span className="font-semibold">{fmtNum(row.poolStats.top10MeanNpga90[activeScheme], 2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-400 font-sans">Persentil ke-90 Pool</span>
            <span className="font-semibold">{fmtNum(row.poolStats.p90Npga90, 2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400 font-sans">Median Pool (P50)</span>
            <span>{fmtNum(row.poolStats.medNpga90, 2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
