import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { METHODOLOGY_DIMS, STRENGTHS, WEAKNESSES } from "../../data/brunoData";

export function MethodologyTab() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Locked Methodology */}
      <section className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-editorial space-y-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Prinsip #1 • Pra-Komitmen Analitik
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              Metodologi Terkunci (Ditetapkan Sebelum Melihat Hasil)
            </h2>
          </div>
          <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            Eksekusi: 28 November 2026
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              Definisi Pool Berbasis Peran
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Seluruh pemain 5 Liga Top Eropa (≥900 menit/musim) dengan posisi primer{" "}
              <span className="font-mono font-semibold text-slate-900 dark:text-white">AM</span>{" "}
              atau{" "}
              <span className="font-mono font-semibold text-slate-900 dark:text-white">MC</span>{" "}
              yang (1) memiliki tag <span className="font-mono">AM</span>, <strong>atau</strong> (2)
              masuk 40% teratas indeks keterlibatan menyerang (rata-rata persentil{" "}
              <span className="font-mono">accurateFinalThirdPasses/90</span> +{" "}
              <span className="font-mono">keyPasses/90</span>). Hasil: 214–227 pemain/musim.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              Skor Komposit &amp; 3 Skema Bobot
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Setiap metrik diubah ke persentil (0–100) di dalam pool musim yang sama. Pemain yang
              pindah klub antar-5 liga di tengah musim digabungkan pembilang &amp; penyebutnya per{" "}
              <span className="font-mono">(season, player_id)</span>. Diuji pada 3 bobot: Default
              (20×5), Fokus Kreasi (20/35/15/20/10), dan Fokus Gol (15/20/15/40/10).
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              Ambang Konsisten vs One Season Wonder
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-200">Konsisten (Elit):</strong> Top
              10 minimal <strong>4 dari 6 musim penuh</strong> (20/21–25/26) dengan{" "}
              <strong>CV &lt; 10%</strong> &amp; <strong>Std Dev &lt; 8,0</strong>.{" "}
              <strong className="text-slate-900 dark:text-slate-200">One Season Wonder:</strong>{" "}
              hanya 1 musim puncak di Top 10, sisanya jatuh di luar Top 20 atau anjlok &gt;15 poin.
            </p>
          </div>
        </div>

        {/* 5-Dimension Mapping Table */}
        <div className="overflow-x-auto pt-2 rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0B1120] text-slate-200 text-[11px] uppercase tracking-wider">
                <th className="py-3 px-3 font-semibold">Dimensi</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">
                  Bobot (Def / Krs / Gol)
                </th>
                <th className="py-3 px-3 font-semibold">
                  Proksi Sofascore Terkunci (100% Lengkap 7 Musim)
                </th>
                <th className="py-3 px-3 font-semibold">
                  Metrik Tidak Tersedia / Dikeluarkan dari Semua Pemain
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {METHODOLOGY_DIMS.map((m) => (
                <tr key={m.dim} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                    {m.dim}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {m.weights}
                  </td>
                  <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-mono text-[11px] leading-relaxed">
                    {m.sofascore}
                  </td>
                  <td className="py-3 px-3 text-slate-500 dark:text-slate-400 leading-relaxed">
                    {m.missing}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Balanced 4 Strengths vs 4 Weaknesses */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900/90 border border-emerald-200 dark:border-emerald-900/70 rounded-2xl p-5 sm:p-6 shadow-editorial">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold text-base mb-4">
            <CheckCircle2 className="w-5 h-5" />
            4 Kelebihan Utama Bruno Fernandes (Berbasis Angka)
          </div>
          <div className="space-y-3.5">
            {STRENGTHS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50"
              >
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {idx + 1}. {item.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900/90 border border-red-200 dark:border-red-900/70 rounded-2xl p-5 sm:p-6 shadow-editorial">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-extrabold text-base mb-4">
            <XCircle className="w-5 h-5" />
            4 Kelemahan Utama Bruno Fernandes (Berbasis Angka)
          </div>
          <div className="space-y-3.5">
            {WEAKNESSES.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50"
              >
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {idx + 1}. {item.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Limitations */}
      <section className="bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-extrabold text-base mb-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          Keterbatasan Data &amp; Metodologi
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/85 leading-relaxed">
          <div>
            <span className="font-bold">1. Heterogenitas Peran dalam Pool:</span> Definisi berbasis
            peran sengaja membuka ruang bagi gelandang 4-3-3 bertag{" "}
            <span className="font-mono">MC</span>, sehingga <em>deep-lying playmaker</em> pengatur
            tempo (Kroos, Kimmich, Modrić, Pedri, Vitinha) ikut masuk Top 10 dan unggul di Dim 1
            serta Dim 3/5.
          </div>
          <div>
            <span className="font-bold">2. Efek Set-Piece &amp; Penalti:</span> Eksekusi tendangan
            sudut dan tendangan bebas menaikkan <span className="font-mono">keyPasses</span> serta{" "}
            <span className="font-mono">accurateCrosses</span> pengambil bola mati (Bruno, Kroos,
            Kimmich, Savanier). Penalti sudah dikeluarkan dari skor komposit melalui{" "}
            <span className="font-mono">npG+A/90</span>.
          </div>
          <div>
            <span className="font-bold">3. Proksi Metrik Sofascore &amp; Musim Parsial:</span>{" "}
            Absennya <span className="font-mono">progressive carries</span>,{" "}
            <span className="font-mono">SCA</span>, <span className="font-mono">pressures</span>,
            dan <span className="font-mono">xG/xA</span> pada 19/20–21/22 membuat progresi dan ruang
            sempit diukur via proksi umpan dan kehilangan bola. Musim 19/20* bersifat parsial
            (Jan–Jul 2020), sedangkan 26/27 belum termasuk di CSV.
          </div>
          <div>
            <span className="font-bold">4. Data Klasemen MU &amp; Trofi Tidak Tersedia di CSV:</span>{" "}
            Posisi klasemen akhir Manchester United, trofi klub, serta penghargaan individu
            (POTY/TOTS/POTM) tidak tersedia dalam <span className="font-mono">stats_clean.csv</span>{" "}
            sehingga secara eksplisit tidak ditebak dan tidak dimasukkan ke skor.
          </div>
        </div>
      </section>

      {/* Conclusion & Steelman Counter-Argument */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B1120] text-white border border-slate-800 rounded-2xl p-6 shadow-editorial space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <Sparkles className="w-4 h-4" />
            Kesimpulan Berbasis Angka
          </div>
          <h3 className="text-lg font-extrabold leading-snug">
            Bruno Fernandes Terbukti Konsisten Elit — Bukan One Season Wonder
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Berdasarkan metodologi terkunci terhadap pool ~214–227 gelandang serang &amp; playmaker
            di 5 Liga Top Eropa, Bruno Fernandes finis di Top 10 pada{" "}
            <strong className="text-white">5 dari 6 musim penuh</strong> (6 dari 7 musim termasuk
            paruh musim 19/20*) dengan rata-rata skor <strong className="text-white">68,25</strong>{" "}
            dan variasi rendah (<strong className="text-white">CV 5,98%</strong>, Std Dev 4,08). Ia
            menjadi pemain dengan frekuensi Top 10 terbanyak di skema Default (5×) maupun Fokus
            Kreasi (6/6 musim penuh, CV 4,52%), dan tetap lolos ambang konsisten di skema Fokus Gol
            (4/6, CV 5,17%).
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/90 border-2 border-slate-300 dark:border-slate-700 rounded-2xl p-6 shadow-editorial space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">
            <Scale className="w-4 h-4" />
            Argumen Tandingan Terkuat (Pihak yang Tidak Setuju)
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
            Mesin Kreasi Volume Tinggi yang Timpang, Bukan Gelandang Bebas Celah
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Kritik terkuat yang tetap berpijak pada data menunjukkan bahwa konsistensi skor komposit
            Bruno sangat ditopang oleh{" "}
            <strong>volume tinggi dalam gaya bermain berisiko tinggi</strong> (eksekusi bola mati,
            umpan spekulatif, dan tembakan jarak jauh) ketimbang efisiensi murni. Kontrol ruang
            sempitnya lemah secara kronis (persentil <strong>23,9–37,4</strong> sepanjang 6 musim
            penuh; <em>take-on success</em> merosot ke <strong>41,7%</strong>; 17,4–20,9 kehilangan
            bola/90), laju gol <em>open play</em>-nya menyusut separuh sejak 22/23 (0,15–0,17
            npG/90) dengan <span className="font-mono">G−xG</span> negatif di 3 dari 4 musim
            terakhir, dan rasio (npG+A)/90 miliknya sempat berada di bawah rata-rata Top 10 pada
            22/23–23/24. Bagi tim berbasis dominasi penguasaan bola ketat, profil ini menegaskan
            bahwa ia adalah kreator elit berisiko tinggi—bukan pengontrol tempo yang lengkap di
            semua dimensi.
          </p>
        </div>
      </section>
    </div>
  );
}
