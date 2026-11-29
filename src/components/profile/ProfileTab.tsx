import { AlertTriangle, Globe } from "lucide-react";
import { BENCHMARKS, BRUNO_SEASONS, EUROPE_CONTEXT } from "../../data/brunoData";
import type { SchemeId } from "../../types/analytics";
import { fmtInt, fmtNum, getDimBadgeStyle } from "../../utils/formatters";

interface ProfileTabProps {
  activeScheme: SchemeId;
}

export function ProfileTab({ activeScheme }: ProfileTabProps) {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Career Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0B1120] text-white rounded-2xl p-5 border border-slate-800 shadow-editorial">
          <div className="text-[11px] text-slate-400 uppercase tracking-wider font-bold">
            Total Premier League (7 Musim)
          </div>
          <div className="text-2xl font-extrabold mt-1.5 font-mono">19.942 menit</div>
          <div className="text-xs text-slate-300 mt-1.5">
            230 penampilan • 6 musim beruntun &gt;3.000 mnt
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
            Komposisi Gol Liga (71 Total)
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 font-mono">
            45 <span className="text-xs font-sans font-bold text-emerald-600 dark:text-emerald-400">Open Play</span>{" "}
            / 26 <span className="text-xs font-sans font-bold text-amber-600 dark:text-amber-400">Pen</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-2.5 overflow-hidden flex">
            <div className="bg-emerald-500 h-full" style={{ width: "63.4%" }} />
            <div className="bg-amber-500 h-full" style={{ width: "36.6%" }} />
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 font-mono">
            63,4% open play • 36,6% penalti
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 shadow-editorial">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
            Total Assist &amp; npG+A
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 font-mono">
            72 Assist{" "}
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">| 117 npG+A</span>
          </div>
          <div className="text-xs text-red-600 dark:text-red-400 font-bold mt-2 font-mono">
            Agregat 7 musim: 0,528 (npG+A)/90
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/90 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl p-5 shadow-editorial">
          <div className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
            Konteks Klasemen MU &amp; Trofi
          </div>
          <div className="text-sm font-extrabold text-amber-700 dark:text-amber-400 mt-2 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Tidak Tersedia di CSV
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Sesuai aturan anti-bias, data di luar{" "}
            <span className="font-mono text-slate-700 dark:text-slate-300">stats_clean.csv</span>{" "}
            tidak ditebak.
          </div>
        </div>
      </div>

      {/* Detailed 7-Season PL Table */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-editorial overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            Statistik Rinci Bruno Fernandes per Musim — Premier League (19/20*–25/26)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Mencakup menit, pemisahan penalti vs open play, heatmap persentil 5 dimensi, metrik
            mentah, serta info xG/xA/G−xG/Ball Recovery yang tersedia di Sofascore.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0B1120] text-slate-200 text-[10.5px] uppercase tracking-wider">
                <th className="py-3.5 px-3 font-semibold sticky left-0 bg-[#0B1120] z-10">Musim</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Laga</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Menit</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Gol (Pen/npG)</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Ast</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">npG+A/90</th>
                <th className="py-3.5 px-2 font-semibold text-right">KP/90</th>
                <th className="py-3.5 px-2 font-semibold text-right">BCC/90</th>
                <th className="py-3.5 px-2 font-semibold text-right">Drib%</th>
                <th className="py-3.5 px-2 font-semibold text-right">Lost/90</th>
                <th className="py-3.5 px-2 font-semibold text-right">SoT%</th>
                <th className="py-3.5 px-2.5 font-semibold text-center">D1–D5 (Persentil)</th>
                <th className="py-3.5 px-2.5 font-semibold text-right">Skor Aktif</th>
                <th className="py-3.5 px-3 font-semibold">Info xG / xA / G−xG / Rec</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {BRUNO_SEASONS.map((s) => (
                <tr key={s.season} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap sticky left-0 bg-white dark:bg-slate-900">
                    {s.season}
                    {s.isPartial && (
                      <span className="ml-1.5 text-[10px] font-sans font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 rounded">
                        Parsial
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-2.5 text-right text-slate-700 dark:text-slate-300">{s.apps}</td>
                  <td className="py-3 px-2.5 text-right font-medium text-slate-800 dark:text-slate-200">
                    {fmtInt(s.mins)}
                  </td>
                  <td className="py-3 px-2.5 text-right whitespace-nowrap">
                    <span className="font-bold text-slate-900 dark:text-white">{s.G}</span>{" "}
                    <span className="text-slate-500 dark:text-slate-400">
                      ({s.pen}/{s.npG})
                    </span>
                  </td>
                  <td className="py-3 px-2.5 text-right font-bold text-slate-900 dark:text-white">
                    {s.A}
                  </td>
                  <td className="py-3 px-2.5 text-right font-bold text-red-600 dark:text-red-400">
                    {fmtNum(s.npGA90, 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-slate-700 dark:text-slate-300">
                    {fmtNum(s.raw.kp90, 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-slate-700 dark:text-slate-300">
                    {fmtNum(s.raw.bcc90, 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-slate-700 dark:text-slate-300">
                    {fmtNum(s.raw.dribPct, 1)}%
                  </td>
                  <td className="py-3 px-2 text-right text-red-600 dark:text-red-400">
                    {fmtNum(s.raw.posLost90, 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-slate-700 dark:text-slate-300">
                    {fmtNum(s.raw.sotPct, 1)}%
                  </td>
                  <td className="py-3 px-2.5 text-center whitespace-nowrap">
                    <div className="inline-flex gap-1">
                      {s.dims.map((val, i) => (
                        <span
                          key={i}
                          className={`px-1.5 py-0.5 rounded-md text-[10.5px] font-bold ${getDimBadgeStyle(
                            val
                          )}`}
                        >
                          {fmtNum(val, 1)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-2.5 text-right whitespace-nowrap">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {fmtNum(s.scores[activeScheme], 2)}
                    </span>{" "}
                    <span
                      className={`text-[11px] font-bold ${
                        s.ranks[activeScheme] <= 10
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      (#{s.ranks[activeScheme]})
                    </span>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap text-[11px] text-slate-600 dark:text-slate-400">
                    {s.raw.xG90 === null ? (
                      <span className="text-slate-400 dark:text-slate-500 italic font-sans">
                        Tidak tersedia di Sofascore
                      </span>
                    ) : (
                      <span>
                        xG {fmtNum(s.raw.xG90, 2)} | xA {fmtNum(s.raw.xA90, 2)} | G−xG{" "}
                        <span
                          className={
                            (s.raw.GminusxG ?? 0) >= 0
                              ? "text-emerald-600 dark:text-emerald-400 font-bold"
                              : "text-red-600 dark:text-red-400 font-bold"
                          }
                        >
                          {(s.raw.GminusxG ?? 0) >= 0 ? "+" : ""}
                          {fmtNum(s.raw.GminusxG, 2)}
                        </span>{" "}
                        | Rec {s.raw.recov90 === null ? "N/A" : fmtNum(s.raw.recov90, 2)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Konteks Kompetisi Eropa */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-editorial overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Konteks Kompetisi Eropa Bruno Fernandes (UCL &amp; UEL)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Dicatat terpisah sebagai konteks (tidak dicampur ke skor komposit 5 Liga Top). Musim
            25/26 tidak ada catatan kompetisi Eropa.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 font-semibold">Musim</th>
                <th className="py-3 px-4 font-semibold">Kompetisi</th>
                <th className="py-3 px-3 font-semibold text-right">Laga</th>
                <th className="py-3 px-3 font-semibold text-right">Menit</th>
                <th className="py-3 px-3 font-semibold text-right">Gol (Pen / npG)</th>
                <th className="py-3 px-3 font-semibold text-right">Assist</th>
                <th className="py-3 px-3 font-semibold text-right">npG+A / 90</th>
                <th className="py-3 px-4 font-semibold text-right">Key Passes / 90</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {EUROPE_CONTEXT.map((e, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                    {e.season}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap font-sans">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        e.comp.includes("Champions")
                          ? "bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/70"
                          : "bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800/70"
                      }`}
                    >
                      {e.comp}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">{e.apps}</td>
                  <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                    {fmtInt(e.mins)}
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <span className="font-bold text-slate-900 dark:text-white">{e.G}</span>{" "}
                    <span className="text-slate-500 dark:text-slate-400">
                      ({e.pen} / {e.npG})
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900 dark:text-white">
                    {e.A}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-red-600 dark:text-red-400">
                    {fmtNum(e.npGA90, 2)}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-800 dark:text-slate-200">
                    {fmtNum(e.kp90, 2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-800 dark:text-slate-200">Catatan †19/20 UEL:</span>{" "}
          Agregat <span className="font-mono">/statistics/overall</span> Sofascore mencakup turnamen
          penuh termasuk laga sebelum transfer Januari 2020 ke Manchester United. Seluruh musim
          20/21–24/25 murni bersama Manchester United; musim 25/26 tanpa kompetisi Eropa.
        </div>
      </section>

      {/* Titik Acuan Deskriptif */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-editorial overflow-hidden">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            Titik Acuan Deskriptif per Musim (Bukan Syarat Lulus/Gagal)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Perbandingan capaian Bruno terhadap jumlah pemain lain di pool yang mencapai tolok ukur
            yang sama pada musim tersebut.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 font-semibold">Musim (Pool N)</th>
                <th className="py-3 px-4 font-semibold">10+ Gol &amp; 10+ Assist</th>
                <th className="py-3 px-4 font-semibold">Take-on Success 55–65%</th>
                <th className="py-3 px-4 font-semibold">xA &gt; 0,30 / 90</th>
                <th className="py-3 px-4 font-semibold">SCA 5–7 / 90</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
              {BENCHMARKS.map((b) => (
                <tr key={b.season} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                    {b.season}{" "}
                    <span className="text-slate-400 font-normal text-xs">(N={b.poolN})</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {b.gaText}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-sans font-bold ${
                          b.gaHit
                            ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {b.gaHit ? "Ya" : "Tidak"}
                      </span>
                    </div>
                    <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400 mt-0.5">
                      Pool mencapai: {b.poolGA} pemain
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {fmtNum(b.dribPct, 1)}%
                      </span>
                      {b.dribStatus === "above" ? (
                        <span className="px-2 py-0.5 rounded-full text-[10.5px] font-sans font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                          Di atas 65%
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10.5px] font-sans font-bold bg-red-50 dark:bg-red-950/80 text-red-700 dark:text-red-300">
                          Di bawah 55%
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400 mt-0.5">
                      Pool 55–65%: {b.poolDrib5565} | Pool ≥55%: {b.poolDrib55Plus}
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {b.xA90 === null ? (
                      <span className="text-slate-400 dark:text-slate-500 italic text-xs font-sans">
                        Tidak tersedia
                      </span>
                    ) : (
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {fmtNum(b.xA90, 2)}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10.5px] font-sans font-bold ${
                              b.xAHit
                                ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            {b.xAHit ? "Ya" : "Tidak"}
                          </span>
                        </div>
                        <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400 mt-0.5">
                          Pool &gt;0,30: {b.poolXA} pemain
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="text-slate-400 dark:text-slate-500 italic text-xs font-sans">
                      Tidak tersedia (Sofascore)
                    </span>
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
