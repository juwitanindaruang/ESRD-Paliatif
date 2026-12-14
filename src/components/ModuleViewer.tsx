import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Activity,
  ClipboardCheck,
  AlertTriangle
} from 'lucide-react';
import {
  DIAGNOSTIC_TESTS,
  ESASR_DOMAINS,
  ETIOLOGY_GROUPS,
  KDOQI_STAGES,
  MODULE_CHAPTERS_META,
  NEPHRON_SEGMENTS,
  ORGAN_MANIFESTATIONS,
  PALLIATIVE_SYMPTOM_MANAGEMENT,
  REFERENCES_LIST,
  SDKI_MATRIX,
  WET_BREAD_ITEMS
} from '../data/modules';

interface ModuleViewerProps {
  onGoToQuiz: () => void;
}

const READ_STORAGE_KEY = 'ikr_paliatif_esrd_read_chapters_v1';

export const ModuleViewer: React.FC<ModuleViewerProps> = ({ onGoToQuiz }) => {
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [readChapters, setReadChapters] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(READ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  // Bab II Interactive WET BREAD state
  const [selectedWetBread, setSelectedWetBread] = useState<string>('W');

  // Bab III Interactive LFG Stage Simulator state
  const [simLfg, setSimLfg] = useState<number>(11);

  // Bab VI Interactive Daily Fluid Calculator state
  const [urine24h, setUrine24h] = useState<number>(200);

  // Bab VII Interactive ESAS-r: Renal Scorer state
  const [esasScores, setEsasScores] = useState<Record<string, number>>({
    pain: 4,
    tiredness: 7,
    drowsiness: 3,
    nausea: 5,
    appetite: 5,
    sob: 4,
    depression: 3,
    anxiety: 6,
    wellbeing: 5,
    pruritus: 7
  });

  // Bab VIII Interactive LK tab state
  const [activeLk, setActiveLk] = useState<number>(1);

  const selectChapter = (id: number) => {
    setActiveChapter(id);
    if (!readChapters.includes(id)) {
      const updated = [...readChapters, id];
      setReadChapters(updated);
      try {
        localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage quota error
      }
    }
  };

  const currentMeta = MODULE_CHAPTERS_META.find((c) => c.id === activeChapter)!;

  // Derived values for Bab III LFG Simulator
  const matchedStage =
    KDOQI_STAGES.find((s) => simLfg >= s.minGfr && simLfg <= s.maxGfr) || KDOQI_STAGES[5];
  const simPhase =
    simLfg >= 60
      ? 'Fase 1: Penurunan Cadangan Ginjal (hilang 40–75% nefron · kompensasi hiperfiltrasi)'
      : simLfg >= 30
        ? 'Fase 2: Insufisiensi Renal (hilang 75–90% nefron · poliuria, nokturia, anemia ringan)'
        : simLfg >= 15
          ? 'Fase 3: Gagal Ginjal (hilang >90% nefron · oliguria, asidosis, persiapan RRT)'
          : 'Fase 4: End-Stage Renal Disease / ESRD (sisa <10% nefron · indikasi RRT & paliatif)';

  // Derived ESAS-r summary
  const totalEsas = Object.values(esasScores).reduce((sum, val) => sum + val, 0);
  const severeSymptoms = ESASR_DOMAINS.filter((d) => (esasScores[d.id] ?? 0) >= 7);

  const renderChapterBody = () => {
    switch (activeChapter) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#0f4c81]">
                1.1 Latar Belakang Epidemiologis &amp; Klinis ESRD
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-700">
                Perawatan paliatif (<em>palliative care</em>) adalah pendekatan pelayanan kesehatan
                terpadu yang bertujuan meningkatkan kualitas hidup pasien dan keluarga yang
                menghadapi penyakit terminal atau kondisi mengancam kehidupan (WHO, 2018). Pada{' '}
                <strong>Gagal Ginjal Stadium Terminal / End-Stage Renal Disease (ESRD)</strong>,
                fungsi filtrasi, regulasi, dan endokrin ginjal mengalami kegagalan menetap sehingga
                tubuh tidak mampu mempertahankan homeostasis metabolisme, cairan, maupun elektrolit.
              </p>

              {/* Epidemiological KPI Row */}
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-mono-data text-2xl font-extrabold text-[#0f4c81]">713.783</div>
                  <div className="mt-1 text-xs font-semibold text-slate-800">
                    Kasus GGK di Indonesia (Riskesdas 2018)
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Meningkat dari 499.800 kasus pada 2013
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-mono-data text-2xl font-extrabold text-teal-700">96.794</div>
                  <div className="mt-1 text-xs font-semibold text-slate-800">
                    Kasus GGK Provinsi Jawa Tengah (2018)
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Tercermin pada tingginya kebutuhan hemodialisis
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-mono-data text-2xl font-extrabold text-amber-600">~8% / th</div>
                  <div className="mt-1 text-xs font-semibold text-slate-800">
                    Kenaikan Insidensi ESRD Global
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    &gt;300.000 pasien di AS (229/1 juta populasi)
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="text-base font-bold text-[#0f4c81]">
                  1.2 Koping, Spiritualitas, &amp; Dukungan Sosial
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  <li>
                    <strong>Kebutuhan Spiritual &amp; Religius (Nuraeni et al., 2015):</strong>{' '}
                    Kebutuhan religi menjadi aspek paling mendesak bagi pasien penyakit terminal
                    dalam menghadapi ketidakpastian hidup.
                  </li>
                  <li>
                    <strong>Makna &amp; Harapan Hidup (Muzaenah &amp; Makiyah, 2018):</strong>{' '}
                    Spiritualitas meningkatkan makna hidup, kepercayaan diri, kualitas hidup, dan
                    menurunkan kecemasan pasien hemodialisis.
                  </li>
                  <li>
                    <strong>Dukungan Sosial Perawat &amp; Keluarga (Armiyati et al., 2016):</strong>{' '}
                    Perawat yang berinteraksi intensif merupakan salah satu sumber dukungan sosial
                    paling bermakna dalam pengelolaan masalah psikososial-spiritual.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="text-base font-bold text-[#0f4c81]">
                  1.3 Lima Pilar Perawatan Paliatif Nefrologi
                </h4>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
                  <li>
                    <strong>Penghargaan terhadap Kehidupan &amp; Proses Alamiah:</strong> Menjaga
                    martabat tanpa mempercepat atau menunda kematian secara sia-sia.
                  </li>
                  <li>
                    <strong>Pengendalian Gejala Proaktif:</strong> Skrining rutin (ESAS-r: Renal)
                    untuk nyeri, lelah, pruritus, mual, sesak, dan gangguan tidur.
                  </li>
                  <li>
                    <strong>Berpusat pada Pasien &amp; Keluarga:</strong> Melibatkan keluarga aktif
                    dalam setiap keputusan klinis.
                  </li>
                  <li>
                    <strong>Komunikasi Terapeutik &amp; Advance Care Planning:</strong> Diskusi
                    terbuka sejak dini terkait prognosis, dialisis, konservatif, dan akhir hayat.
                  </li>
                  <li>
                    <strong>Kolaborasi Tim Interprofesional:</strong> Perawat paliatif &amp; HD,
                    dokter Sp.PD-KGH, ahli gizi, apoteker, psikolog, dan rohaniawan.
                  </li>
                </ol>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                Perbandingan Pendekatan Biomedis Konvensional vs Terpadu Renal Paliatif
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Dimensi Perawatan</th>
                      <th className="px-4 py-3 font-semibold">Biomedis Konvensional</th>
                      <th className="px-4 py-3 font-semibold">Terpadu Renal Paliatif</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-900">Fokus Utama</td>
                      <td className="px-4 py-3 text-slate-600">
                        Target biokimiawi (ureum, kreatinin, Kt/V) dan perpanjangan hidup semata.
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        Optimalisasi kualitas hidup, kenyamanan, kendali gejala, dan keselarasan nilai hidup pasien.
                      </td>
                    </tr>
                    <tr className="bg-slate-50/60">
                      <td className="px-4 py-3 font-semibold text-slate-900">Pengambilan Keputusan</td>
                      <td className="px-4 py-3 text-slate-600">
                        Berpusat pada protokol klinis dan rekomendasi medis sepihak.
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        <em>Shared decision making</em> berdasarkan manfaat, beban terapi, dan preferensi pasien-keluarga.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-900">Manajemen Gejala</td>
                      <td className="px-4 py-3 text-slate-600">
                        Episodik saat keluhan fisik muncul atau hasil lab menyimpang.
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        Pengkajian gejala holistik berkala (fisik, emosional, sosial, distres spiritual).
                      </td>
                    </tr>
                    <tr className="bg-slate-50/60">
                      <td className="px-4 py-3 font-semibold text-slate-900">Keterlibatan Keluarga</td>
                      <td className="px-4 py-3 text-slate-600">
                        Pendamping administratif atau pengantar jadwal kontrol.
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        Bagian dari unit asuhan yang mendapat edukasi, dukungan psikososial, &amp; dukacita.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-900">Perencanaan Masa Depan</td>
                      <td className="px-4 py-3 text-slate-600">
                        Diskusi akhir kehidupan sering tertunda hingga terjadi krisis.
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        <em>Advance care planning</em> bertahap sejak dini dalam suasana kondusif.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 2: {
        const activeWB =
          WET_BREAD_ITEMS.find((item) => item.letter === selectedWetBread) || WET_BREAD_ITEMS[0];
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-bold text-[#0f4c81]">
                  2.1 Struktur Makroskopis Sistem Urinaria &amp; Ginjal
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>
                    <strong>Kapsula Fibrosa:</strong> Lapisan jaringan ikat tipis pelindung permukaan luar ginjal dari trauma dan infeksi.
                  </li>
                  <li>
                    <strong>Korteks Renalis:</strong> Lapisan terluar parenkim; lokasi sebagian besar korpuskulum renalis (glomerulus &amp; kapsula Bowman) serta tubulus proksimal &amp; distal.
                  </li>
                  <li>
                    <strong>Medula Renalis:</strong> Tersusun atas 8–18 piramida ginjal yang dipisahkan kolumna renalis, berujung di papila renalis.
                  </li>
                  <li>
                    <strong>Pelviokalises &amp; Hilus:</strong> Aliran urin dari duktus kolektivus → kaliks minor → kaliks mayor → pelvis renalis → ureter keluar melalui hilus.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-bold text-[#0f4c81]">
                  2.2 Unit Fungsional Nefron &amp; Pembentukan Urin
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  Setiap ginjal memiliki sekitar <strong>1 juta nefron</strong> yang menyaring{' '}
                  <span className="font-mono-data font-semibold text-[#0f4c81]">120–150 L</span>{' '}
                  plasma/hari untuk menghasilkan{' '}
                  <span className="font-mono-data font-semibold text-teal-700">1–2 L</span> urin
                  melalui 4 tahap: Filtrasi Glomerulus, Reabsorpsi Tubular, Sekresi Tubular, dan
                  Ekskresi.
                </p>
                <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50/60 px-4 py-3 font-mono-data text-sm font-semibold text-[#0f4c81]">
                  Ekskresi Urin = Filtrasi Glomerulus − Reabsorpsi Tubular + Sekresi Tubular
                </div>
              </div>
            </div>

            {/* Interactive WET BREAD Explorer */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#0f4c81]">
                    2.4 Explorer Interaktif Fungsi Ginjal: Kerangka WET BREAD
                  </h3>
                  <p className="text-xs text-slate-600">
                    Klik setiap huruf mnemonik untuk melihat peran fisiologis dan dampak klinis saat terjadi kegagalan ginjal.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {WET_BREAD_ITEMS.map((item) => {
                  const isActive = item.letter === selectedWetBread;
                  return (
                    <button
                      key={item.letter}
                      type="button"
                      onClick={() => setSelectedWetBread(item.letter)}
                      className={`flex h-11 min-w-[46px] flex-col items-center justify-center rounded-xl border px-3 text-sm font-extrabold transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#0f4c81] bg-[#0f4c81] text-white shadow-sm'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-teal-500 hover:text-teal-700'
                      }`}
                    >
                      <span>{item.displayLetter ?? item.letter}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-teal-700">
                    {activeWB.displayLetter ?? activeWB.letter} — {activeWB.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">Fungsi Fisiologis Normal</div>
                  <p className="mt-1 text-sm text-slate-700">{activeWB.physiology}</p>
                </div>
                <div className="rounded-lg bg-amber-50/70 p-3.5 border border-amber-200/80">
                  <div className="text-xs font-bold text-amber-800">Dampak Klinis bila Terjadi Kegagalan</div>
                  <p className="mt-1 text-sm text-slate-800">{activeWB.failureImpact}</p>
                </div>
              </div>
            </div>

            {/* 5 Nephron Segments Table */}
            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                2.3 Fisiologi Segmen Tubulus Nefron &amp; Implikasi Kerusakan
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Segmen Nefron</th>
                      <th className="px-4 py-3 font-semibold">Aktivitas Fisiologis Utama</th>
                      <th className="px-4 py-3 font-semibold">Implikasi Klinis bila Rusak</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {NEPHRON_SEGMENTS.map((row) => (
                      <tr key={row.segment} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{row.segment}</td>
                        <td className="px-4 py-3 text-slate-700">{row.activity}</td>
                        <td className="px-4 py-3 text-slate-700">{row.implication}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      }

      case 3:
        return (
          <div className="space-y-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-[#0f4c81]">
                3.1 Definisi PGK &amp; Gagal Ginjal Stadium Terminal (ESRD)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Menurut <strong>KDOQI</strong>, Penyakit Ginjal Kronis (PGK) adalah kerusakan ginjal
                atau penurunan Laju Filtrasi Glomerulus (<strong>LFG &lt; 60 mL/menit/1,73 m²</strong>)
                yang berlangsung selama <strong>≥ 3 bulan</strong> dan bersifat progresif serta
                ireversibel. <strong>ESRD (Stadium 5)</strong> terjadi saat{' '}
                <strong>LFG &lt; 15 mL/menit/1,73 m²</strong> (sisa fungsi nefron &lt; 10–15%)
                sehingga pasien memerlukan terapi pengganti ginjal dan integrasi perawatan paliatif.
              </p>
            </div>

            {/* Interactive LFG Stage Simulator */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-teal-600" />
                  <h4 className="text-base font-bold text-[#0f4c81]">
                    Simulator Klasifikasi Stadium KDOQI &amp; Fase Klinis
                  </h4>
                </div>
                <span className="font-mono-data text-lg font-extrabold text-[#0f4c81]">
                  LFG: {simLfg} mL/menit/1,73 m²
                </span>
              </div>

              <div className="mt-4">
                <label htmlFor="lfgSlider" className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Geser nilai Laju Filtrasi Glomerulus (LFG: 5 – 110 mL/menit/1,73 m²)
                </label>
                <input
                  id="lfgSlider"
                  type="range"
                  min={5}
                  max={110}
                  value={simLfg}
                  onChange={(e) => setSimLfg(Number(e.target.value))}
                  className="h-2.5 w-full cursor-pointer accent-teal-600"
                />
                <div className="mt-1 flex justify-between font-mono-data text-[11px] text-slate-500">
                  <span>5 (ESRD)</span>
                  <span>15 (St 4)</span>
                  <span>30 (St 3b)</span>
                  <span>45 (St 3a)</span>
                  <span>60 (St 2)</span>
                  <span>90+ (St 1)</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-slate-500">Klasifikasi KDOQI</div>
                  <div
                    className={`mt-1 text-xl font-extrabold ${
                      simLfg < 15
                        ? 'text-red-700'
                        : simLfg < 30
                          ? 'text-amber-700'
                          : 'text-[#0f4c81]'
                    }`}
                  >
                    {matchedStage.stage} ({matchedStage.gfrRange} mL/mnt)
                  </div>
                  <p className="mt-1.5 text-sm text-slate-700">{matchedStage.desc}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="text-xs font-bold text-teal-800">Fase Klinis Cadangan Ginjal</div>
                  <p className="mt-1 text-sm font-medium text-slate-800">{simPhase}</p>
                </div>
              </div>
            </div>

            {/* Table KDOQI */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#0f4c81] text-white">
                    <th className="px-4 py-3 font-semibold">Stadium KDOQI</th>
                    <th className="px-4 py-3 font-semibold">LFG (mL/menit/1,73 m²)</th>
                    <th className="px-4 py-3 font-semibold">Gambaran Fungsi Ginjal &amp; Komplikasi Utama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {KDOQI_STAGES.map((st) => (
                    <tr
                      key={st.stage}
                      className={
                        st.stage === matchedStage.stage ? 'bg-teal-50/70 font-medium' : 'even:bg-slate-50/60'
                      }
                    >
                      <td className="px-4 py-3 font-bold text-[#0f4c81]">{st.stage}</td>
                      <td className="px-4 py-3 font-mono-data text-slate-800">{st.gfrRange}</td>
                      <td className="px-4 py-3 text-slate-700">{st.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-base font-bold text-[#0f4c81]">
                4.1 Delapan Kelompok Etiologi PGK (Prerenal, Renal, Postrenal)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Kelompok Etiologi</th>
                      <th className="px-4 py-3 font-semibold">Contoh Penyakit Penyebab</th>
                      <th className="px-4 py-3 font-semibold">Mekanisme Kerusakan Nefron</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {ETIOLOGY_GROUPS.map((et) => (
                      <tr key={et.group} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{et.group}</td>
                        <td className="px-4 py-3 text-slate-700">{et.examples}</td>
                        <td className="px-4 py-3 text-slate-700">{et.mechanism}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-base font-bold text-[#0f4c81]">
                4.2 Hipotesis Nefron Utuh &amp; Aktivasi RAAS
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Aliran darah ginjal sangat tinggi (<strong>~400 mL/100 g jaringan/menit</strong>).
                Saat sebagian nefron rusak permanen, nefron utuh beradaptasi melalui hipertrofi dan{' '}
                <strong>hiperfiltrasi glomerulus</strong>. Peningkatan kreatinin 2× lipat (mis.{' '}
                <span className="font-mono-data">0,6 → 1,2 mg/dL</span>) sudah mencerminkan
                hilangnya ~50% massa nefron fungsional. Hiperfiltrasi jangka panjang memicu
                proteinuria, inflamasi tubular, aktivasi kronis <strong>RAAS (Angiotensin II)</strong>,
                fibrosis tubulointerstisial, dan <em>2° FSGS</em> hingga gagal ginjal terminal.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                4.3 Tiga Jalur Utama Pathway Patofisiologi ESRD
              </h4>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold text-[#0f4c81]">Jalur 1 · Penurunan LFG &amp; Retensi Zat Sisa</div>
                  <p className="mt-2 text-sm text-slate-700">
                    Retensi ureum mengiritasi mukosa GI → <strong>Mual, Anoreksia, Defisit Nutrisi</strong>.
                    Retensi fosfat &amp; vitamin D turun → hipokalsemia → PTH naik →{' '}
                    <strong>Renal Osteodystrophy</strong>. Retensi K+ &amp; H+ →{' '}
                    <strong>Hiperkalemia &amp; Asidosis Metabolik (Kussmaul)</strong>.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold text-teal-800">Jalur 2 · Proteinuria &amp; Retensi Na–Air</div>
                  <p className="mt-2 text-sm text-slate-700">
                    Protein hilang di urin → hipoalbuminemia → tekanan onkotik turun → pergeseran
                    cairan ke ekstravaskular → <strong>Edema Perifer–Anasarka</strong>. Hipervolemia
                    &amp; aktivasi RAAS → <strong>Hipertensi, LVH, Gagal Jantung, Edema Paru</strong>.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold text-amber-800">Jalur 3 · Penurunan Eritropoietin</div>
                  <p className="mt-2 text-sm text-slate-700">
                    Stimulasi sumsum tulang menurun disertai pemendekan umur eritrosit → Hemoglobin
                    turun → suplai O2 jaringan berkurang → <strong>Anemia, Fatigue, &amp; Intoleransi Aktivitas</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-8">
            <div>
              <h3 className="mb-3 text-base font-bold text-[#0f4c81]">
                5.1 Manifestasi Klinis Sindrom Uremia pada 8 Sistem Organ
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Sistem Organ</th>
                      <th className="px-4 py-3 font-semibold">Tanda &amp; Gejala Klinis</th>
                      <th className="px-4 py-3 font-semibold">Mekanisme Patofisiologis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {ORGAN_MANIFESTATIONS.map((org) => (
                      <tr key={org.organ} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{org.organ}</td>
                        <td className="px-4 py-3 text-slate-700">{org.signs}</td>
                        <td className="px-4 py-3 text-slate-600">{org.mechanism}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50/50 p-5">
              <div className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h4 className="text-base font-bold">5.2 Komplikasi Klinis Utama yang Mengancam Jiwa</h4>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 text-sm text-slate-800 md:grid-cols-2">
                <div>
                  <strong>Hiperkalemia (&gt;5,0–5,5 mEq/L):</strong> Risiko aritmia ventrikel &amp;
                  henti jantung; waspadai EKG <em>gelombang T tinggi runcing</em> &amp; pelebaran QRS.
                </div>
                <div>
                  <strong>Perikarditis Uremik &amp; Tamponade:</strong> Tanda khas{' '}
                  <em>pericardial friction rub</em> dan distensi vena jugularis (JVP).
                </div>
                <div>
                  <strong>Penyakit Kardiovaskular:</strong> Penyebab kematian tersering akibat
                  hipervolemia, hipertensi kronis, dislipidemia, dan hipertrofi ventrikel kiri.
                </div>
                <div>
                  <strong>Osteodistrofi, Asidosis, &amp; Ensefalopati:</strong> Demineralisasi
                  tulang, pernapasan Kussmaul, asteriksis, hingga kejang uremik.
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                5.3 Interpretasi Pemeriksaan Penunjang (Lab &amp; USG)
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Jenis Pemeriksaan</th>
                      <th className="px-4 py-3 font-semibold">Temuan Khas PGK / ESRD</th>
                      <th className="px-4 py-3 font-semibold">Interpretasi &amp; Implikasi Keperawatan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {DIAGNOSTIC_TESTS.map((dt) => (
                      <tr key={dt.test} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{dt.test}</td>
                        <td className="px-4 py-3 text-slate-700">{dt.finding}</td>
                        <td className="px-4 py-3 text-slate-700">{dt.implication}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-8">
            {/* Interactive Daily Fluid Calculator */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-teal-600" />
                  <h3 className="text-base font-bold text-[#0f4c81]">
                    6.1 Kalkulator Takaran Cairan Harian &amp; Terapi Nutrisi Konservatif
                  </h3>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                <div className="md:col-span-7">
                  <label htmlFor="urineInput" className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Masukkan Haluaran Urin 24 Jam Sebelumnya (mL):{' '}
                    <span className="font-mono-data font-bold text-[#0f4c81]">{urine24h} mL</span>
                  </label>
                  <input
                    id="urineInput"
                    type="range"
                    min={0}
                    max={1500}
                    step={50}
                    value={urine24h}
                    onChange={(e) => setUrine24h(Number(e.target.value))}
                    className="h-2.5 w-full cursor-pointer accent-teal-600"
                  />
                  <div className="mt-1 flex justify-between font-mono-data text-[11px] text-slate-500">
                    <span>0 mL (Anuria)</span>
                    <span>200 mL (Oliguria)</span>
                    <span>500 mL</span>
                    <span>1500 mL</span>
                  </div>
                </div>
                <div className="rounded-xl border border-teal-200 bg-white p-4 md:col-span-5">
                  <div className="text-xs font-semibold text-teal-700">Anjuran Total Cairan Harian</div>
                  <div className="mt-1 font-mono-data text-2xl font-extrabold text-[#0f4c81]">
                    {urine24h + 500} – {urine24h + 600} mL
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Rumus: Urin 24 jam ({urine24h} mL) + 500–600 mL
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="font-bold text-[#0f4c81]">Natrium &amp; Protein</div>
                  <p className="mt-1 text-xs text-slate-700">
                    Batasi garam <strong>4–6 gram/hari</strong>. Protein terkontrol nilai biologis tinggi (putih telur, ikan, daging tanpa lemak) + kalori cukup dari karbohidrat &amp; lemak.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="font-bold text-amber-800">Pembatasan Kalium</div>
                  <p className="mt-1 text-xs text-slate-700">
                    Batasi <strong>pisang, jeruk, kentang, dan kacang-kacangan</strong> untuk mencegah hiperkalemia &amp; aritmia jantung.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="font-bold text-teal-800">Pembatasan Fosfat</div>
                  <p className="mt-1 text-xs text-slate-700">
                    Batasi susu, minuman kola, &amp; kuning telur. Minum <strong>kalsium karbonat</strong> bersama makanan; hindari antasida magnesium.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="text-base font-bold text-[#0f4c81]">
                  6.2 Farmakologi &amp; Kewaspadaan Renal
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>
                    <strong>ACEi / ARB:</strong> Menurunkan tekanan intraglomerular &amp; proteinuria (blokir retensi Na-air, vasokonstriksi, ADH, aldosteron, &amp; simpatis).
                  </li>
                  <li>
                    <strong>Koreksi Asidosis:</strong> Natrium bikarbonat oral/IV bila pH &lt; 7,35 atau HCO3- &lt; 20 mEq/L.
                  </li>
                  <li>
                    <strong>Anemia (rHuEPO / Epogen):</strong> IV/SC 3×/minggu, target Ht <strong>33–38%</strong> (butuh 2–6 minggu); pantau TD &amp; pembekuan akses. Transfusi PRC hati-hati untuk koreksi segera.
                  </li>
                  <li>
                    <strong>Larangan Mutlak:</strong> Hindari OAINS (NSAID), media kontras IV, antasida magnesium, serta morfin &amp; kodein pada ESRD.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="text-base font-bold text-[#0f4c81]">
                  6.3 RRT &amp; 6.5 Pilihan Paliatif Lanjut
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>
                    <strong>Hemodialisis (HD):</strong> Pembersihan darah melalui dialiser via <em>AV shunt</em> atau kateter vena sentral.
                  </li>
                  <li>
                    <strong>CAPD:</strong> Dialisis intrakorporal memakai membran peritoneum via kateter Tenckhoff.
                  </li>
                  <li>
                    <strong>Transplantasi Ginjal:</strong> Kualitas hidup terbaik, biaya jangka panjang <strong>1/3 biaya dialisis</strong>, optimal bila donor hidup sebelum dialisis dimulai.
                  </li>
                  <li>
                    <strong>Konservatif Komprehensif vs Penghentian Dialisis:</strong> Pilihan aktif non-dialisis bagi lansia rapuh atau <em>withdrawal from dialysis</em> yang etis menuju kenyamanan akhir hayat.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                6.4 Matriks Manajemen Gejala Paliatif pada ESRD
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Gejala Paliatif</th>
                      <th className="px-4 py-3 font-semibold">Intervensi Keperawatan Nonfarmakologis</th>
                      <th className="px-4 py-3 font-semibold">Pertimbangan Farmakologis &amp; Kewaspadaan Renal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {PALLIATIVE_SYMPTOM_MANAGEMENT.map((row) => (
                      <tr key={row.symptom} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{row.symptom}</td>
                        <td className="px-4 py-3 text-slate-700">{row.nonPharm}</td>
                        <td className="px-4 py-3 text-slate-700">{row.pharm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-bold text-[#0f4c81]">
                  7.1 Pengkajian 11 Pola Fungsional Gordon &amp; AV Shunt
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  Mencakup: (1) Persepsi &amp; pemeliharaan kesehatan, (2) Nutrisi-metabolik, (3) Eliminasi, (4) Aktivitas-latihan, (5) Istirahat-tidur, (6) Kognitif-sensori &amp; nyeri, (7) Persepsi-konsep diri, (8) Peran-hubungan, (9) Seksualitas-reproduksi, (10) Koping-stres, dan (11) Nilai-kepercayaan.
                </p>
                <div className="mt-4 rounded-lg border border-teal-200 bg-teal-50/50 p-3.5 text-sm text-slate-800">
                  <strong className="text-teal-800">Kunci Edukasi Akses AV Shunt (7.4):</strong>{' '}
                  Periksa patensi tiap hari dengan meraba getaran (<em>thrill</em>) &amp; mendengar desiran (<em>bruit</em>).{' '}
                  <strong>Dilarang</strong> mengukur tensi, venipunktur, atau penekanan ketat pada lengan akses. Data kepatuhan Naalweh et al. (2017): Diet 24%, Cairan 31%, Kehadiran HD 52%, Obat 81%.
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-bold text-[#0f4c81]">
                  7.3 Studi Kasus Klinik Ny. L (SOAPIER Paliatif)
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  <strong>Ny. L (32 tahun)</strong>, riwayat batu ginjal (2001) &amp; hipertensi keluarga; lemas, epistaksis, <strong>Hb 4 g/dL</strong>, nyeri pinggang skala 4/5, pembatasan cairan 500 mL/hari, anuria, HD 2×/minggu. TD 140/80 mmHg, USG <em>contracted kidneys</em> (kanan ±5,83 cm, kiri ±5,72 cm hiperekoik).
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  <li>
                    <strong>Dx 1 (Spiritual):</strong> Hubungan baik dengan Tuhan b.d. kepasrahan &amp; kesabaran → Motivasi doa, sholat, membaca Al-Qur’an, kajian rohani → <em>Evaluasi: Tujuan tercapai, lanjutkan intervensi.</em>
                  </li>
                  <li>
                    <strong>Dx 2 (Kualitas Hidup):</strong> Kualitas hidup meningkat b.d. koping adaptif pasien &amp; keluarga → Edukasi manajemen stres &amp; penguatan peran suami → <em>Evaluasi: Mampu mengulang edukasi &amp; tetap beraktivitas bermakna.</em>
                  </li>
                </ul>
              </div>
            </div>

            {/* SDKI-SLKI-SIKI Matrix */}
            <div>
              <h4 className="mb-3 text-base font-bold text-[#0f4c81]">
                7.5 Matriks Asuhan Keperawatan Paliatif-Holistik (SDKI · SLKI · SIKI)
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#0f4c81] text-white">
                      <th className="px-4 py-3 font-semibold">Diagnosis (SDKI)</th>
                      <th className="px-4 py-3 font-semibold">Luaran (SLKI)</th>
                      <th className="px-4 py-3 font-semibold">Intervensi Utama (SIKI)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {SDKI_MATRIX.map((row) => (
                      <tr key={row.sdki} className="even:bg-slate-50/60">
                        <td className="px-4 py-3 font-semibold text-slate-900">{row.sdki}</td>
                        <td className="px-4 py-3 text-slate-700">{row.slki}</td>
                        <td className="px-4 py-3 text-slate-700">{row.siki}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive ESAS-r: Renal Symptom Scorer */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-bold text-[#0f4c81]">
                    7.6 Simulator Instrumen ESAS-r: Renal (Skala 0–10)
                  </h4>
                  <p className="text-xs text-slate-600">
                    Geser skor tiap domain (0 = tidak ada gejala, 10 = gejala terberat) untuk berlatih skrining gejala paliatif ginjal.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-right">
                  <div className="text-[11px] font-semibold text-slate-500">Total Beban Gejala</div>
                  <div className="font-mono-data text-xl font-extrabold text-[#0f4c81]">
                    {totalEsas} / 100
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {ESASR_DOMAINS.map((domain) => {
                  const val = esasScores[domain.id] ?? 0;
                  return (
                    <div key={domain.id} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`esas-${domain.id}`}
                          className="text-xs font-bold text-slate-900"
                        >
                          {domain.name}
                        </label>
                        <span
                          className={`font-mono-data text-xs font-bold ${
                            val >= 7
                              ? 'text-red-700'
                              : val >= 4
                                ? 'text-amber-700'
                                : 'text-emerald-700'
                          }`}
                        >
                          {val}/10 · {val >= 7 ? 'Berat' : val >= 4 ? 'Sedang' : 'Ringan'}
                        </span>
                      </div>
                      <input
                        id={`esas-${domain.id}`}
                        type="range"
                        min={0}
                        max={10}
                        value={val}
                        onChange={(e) =>
                          setEsasScores((prev) => ({ ...prev, [domain.id]: Number(e.target.value) }))
                        }
                        className="mt-2 h-2 w-full cursor-pointer accent-teal-600"
                      />
                      <p className="mt-1 text-[11px] text-slate-500">{domain.guide}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-sm">
                <div className="font-bold text-[#0f4c81]">Ringkasan Prioritas Intervensi Perawat:</div>
                {severeSymptoms.length > 0 ? (
                  <p className="mt-1 text-slate-700">
                    Terdapat <strong className="text-red-700">{severeSymptoms.length} gejala berat (skor ≥ 7)</strong>:{' '}
                    {severeSymptoms.map((s) => s.name).join(', ')}. Perawat wajib memprioritaskan pengendalian gejala proaktif dan melaporkan hasil skrining dalam ronde interprofesional.
                  </p>
                ) : (
                  <p className="mt-1 text-emerald-800">
                    Tidak ada gejala berat (skor ≥ 7) saat ini. Pertahankan pemantauan berkala dan edukasi perawatan mandiri.
                  </p>
                )}
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-8">
            {/* Case Summary Tuan B */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-base font-bold text-[#0f4c81]">
                8.1 Skenario Kasus Utama: Tuan B (58 Tahun, PGK Stadium 5)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Tuan B, usia 58 tahun, didiagnosis <strong>PGK Stadium 5 / ESRD (LFG 11 mL/menit/1,73 m²)</strong>{' '}
                akibat nefropati diabetik dan hipertensi kronis, menjalani hemodialisis 2×/minggu.
                Keluhan saat pengkajian: cepat lelah, kulit gatal di seluruh tubuh, mual pagi hari,
                bengkak kedua pergelangan kaki, cemas memikirkan beban keluarga, dan sulit tidur;
                merasa lebih tenang setelah berdoa dan didampingi istrinya.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { label: 'Tekanan Darah', val: '160/95', unit: 'mmHg', alert: true },
                  { label: 'Hemoglobin', val: '8,2', unit: 'g/dL', alert: true },
                  { label: 'Ureum', val: '148', unit: 'mg/dL', alert: true },
                  { label: 'Kreatinin', val: '8,6', unit: 'mg/dL', alert: true },
                  { label: 'Kalium', val: '5,6', unit: 'mEq/L', alert: true },
                  { label: 'Fosfat', val: '6,4', unit: 'mg/dL', alert: true }
                ].map((lab) => (
                  <div key={lab.label} className="rounded-xl border border-slate-200 bg-white p-3">
                    <div className="text-[11px] font-medium text-slate-500">{lab.label}</div>
                    <div className="mt-0.5 font-mono-data text-lg font-extrabold text-[#0f4c81]">
                      {lab.val}
                    </div>
                    <div className="text-[11px] text-slate-500">{lab.unit}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive LK 1 - LK 5 Selector */}
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5">
                {[
                  { id: 1, label: 'LK 1: Pengkajian' },
                  { id: 2, label: 'LK 2: Analisis SDKI' },
                  { id: 3, label: 'LK 3: SOAPIER' },
                  { id: 4, label: 'LK 4: Teach-Back' },
                  { id: 5, label: 'LK 5: Refleksi & Rubrik' }
                ].map((lk) => (
                  <button
                    key={lk.id}
                    type="button"
                    onClick={() => setActiveLk(lk.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeLk === lk.id
                        ? 'bg-[#0f4c81] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {lk.label}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                {activeLk === 1 && (
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-[#0f4c81]">LK 1. Pengkajian Terstruktur Tuan B</h4>
                    <p>Lengkapi data pengkajian lanjutan melalui wawancara, observasi, dan pemeriksaan fisik:</p>
                    <ul className="list-disc space-y-1.5 pl-5">
                      <li><strong>Nutrisi &amp; Metabolik:</strong> Kaji asupan cairan harian (mL/24 jam), porsi makan, berat badan kering &amp; kenaikan BB intradialitik.</li>
                      <li><strong>Eliminasi:</strong> Jumlah haluaran urin 24 jam, frekuensi berkemih, konsistensi BAB.</li>
                      <li><strong>Pemeriksaan Fisik Lanjutan:</strong> GCS, distensi vena jugularis (JVP), suara napas (ronki), kekuatan otot, serta kepatenan akses vaskular (<em>thrill/bruit</em>).</li>
                      <li><strong>Lab &amp; ESAS-r:</strong> Kadar albumin, kalsium serum, AGD (pH/HCO3-), gambaran EKG (mengingat K+ 5,6 mEq/L), dan skor 0–10 seluruh 10 domain ESAS-r: Renal.</li>
                    </ul>
                  </div>
                )}
                {activeLk === 2 && (
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-[#0f4c81]">LK 2. Analisis Data &amp; Prioritas Diagnosis (SDKI)</h4>
                    <ol className="list-decimal space-y-2 pl-5">
                      <li><strong>Hipervolemia (D.0022)</strong> b.d. gangguan regulasi ginjal &amp; retensi Na-air, d.d. edema pergelangan kaki dan TD 160/95 mmHg.</li>
                      <li><strong>Intoleransi Aktivitas (D.0056)</strong> b.d. ketidakseimbangan suplai-kebutuhan oksigen akibat anemia, d.d. cepat lelah, konjungtiva anemis, dan Hb 8,2 g/dL.</li>
                      <li><strong>Gangguan Rasa Nyaman / Nausea</strong> b.d. akumulasi toksin uremik &amp; kristal kalsium-fosfat (ureum 148 mg/dL, fosfat 6,4 mg/dL), d.d. pruritus menyeluruh &amp; mual pagi hari.</li>
                      <li><strong>Ansietas &amp; Kesiapan Peningkatan Kesejahteraan Spiritual (D.0082)</strong> d.d. cemas memikirkan beban keluarga, sulit tidur, namun tenang setelah berdoa &amp; didampingi istri.</li>
                    </ol>
                  </div>
                )}
                {activeLk === 3 && (
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-[#0f4c81]">LK 3. Dokumentasi Rencana &amp; Evaluasi SOAPIER (Prioritas 1: Hipervolemia)</h4>
                    <ul className="space-y-1.5">
                      <li><strong>SLKI (L.03020):</strong> Setelah 3×24 jam, keseimbangan cairan meningkat (edema menurun, bebas dispnea/ronki, TD terkendali).</li>
                      <li><strong>SIKI (I.03114):</strong> Periksa tanda hipervolemia, monitor intake-output, timbang BB tiap pagi, batasi cairan &amp; natrium, kolaborasi ultrafiltrasi HD &amp; antihipertensi.</li>
                      <li><strong>Evaluasi SOAPIER:</strong> Catat S (keluhan bengkak/sesak), O (derajat edema, BB, TD, auskultasi paru), A (teratasi/sebagian/belum), P (lanjutkan/modifikasi), R (revisi rencana bila target belum tercapai).</li>
                    </ul>
                  </div>
                )}
                {activeLk === 4 && (
                  <div className="space-y-2.5">
                    <h4 className="font-bold text-[#0f4c81]">LK 4. Edukasi Perawatan Mandiri Metode Teach-Back</h4>
                    <ul className="list-disc space-y-1.5 pl-5">
                      <li><strong>Takaran Cairan &amp; BB:</strong> Demonstrasi gelas ukur — Tuan B &amp; istri mampu menjelaskan rumus urin 24 jam + 500–600 mL &amp; pencatatan BB tiap pagi.</li>
                      <li><strong>Diet Rendah Kalium/Fosfat/Natrium:</strong> Mampu menyebutkan minimal 3 bahan yang dibatasi (pisang, jeruk, kentang, susu, kola) beserta alternatif energinya.</li>
                      <li><strong>Pengikat Fosfat &amp; Obat:</strong> Kalsium karbonat diminum bersama makanan; hindari OAINS &amp; antasida magnesium.</li>
                      <li><strong>Akses AV Shunt &amp; Tanda Bahaya:</strong> Memperagakan palpasi <em>thrill</em>, larangan tensi/venipunktur di lengan akses, serta 4 tanda bahaya darurat.</li>
                    </ul>
                  </div>
                )}
                {activeLk === 5 && (
                  <div className="space-y-3">
                    <h4 className="font-bold text-[#0f4c81]">LK 5. Pertanyaan Refleksi Etis &amp; Rubrik Penilaian (Skor 4 Sangat Baik)</h4>
                    <ol className="list-decimal space-y-1.5 pl-5">
                      <li>Bagaimana kecemasan Tuan B mengenai beban ekonomi-sosial keluarga memengaruhi kepatuhan cairan &amp; diet di rumah?</li>
                      <li>Jika kelak Tuan B ingin menghentikan HD karena beban melampaui manfaat, langkah komunikasi terapeutik &amp; etis apa yang diambil perawat bersama tim &amp; keluarga?</li>
                      <li>Identifikasi tiga tantangan klinis terbesar merawat pasien ESRD secara holistik dan strategi keperawatan untuk mengatasinya.</li>
                    </ol>
                  </div>
                )}
              </div>
            </div>

            {/* References */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h4 className="text-sm font-bold text-[#0f4c81]">Daftar Pustaka Terpadu Modul</h4>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-slate-600">
                {REFERENCES_LIST.map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ol>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Chapter Navigation Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0f4c81]">
              <BookOpen className="h-4 w-4 text-teal-600" />
              Daftar Bab Modul
            </div>
            <span className="font-mono-data text-xs font-semibold text-teal-700">
              {readChapters.length}/8 dibaca
            </span>
          </div>

          <nav className="mt-3 space-y-1" aria-label="Navigasi Bab Modul">
            {MODULE_CHAPTERS_META.map((chap) => {
              const isActive = chap.id === activeChapter;
              const isRead = readChapters.includes(chap.id);
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => selectChapter(chap.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0f4c81] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug">
                      {chap.code} · {chap.shortTitle}
                    </div>
                    <div
                      className={`mt-0.5 truncate text-[11px] ${
                        isActive ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {chap.focusOutcome}
                    </div>
                  </div>
                  {isRead && (
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isActive ? 'text-emerald-300' : 'text-emerald-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onGoToQuiz}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-teal-700 cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" />
              Lanjut ke Kuis 50 Soal
            </button>
          </div>
        </div>
      </aside>

      {/* Main Chapter Content Pane */}
      <article className="lg:col-span-8 xl:col-span-9">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-teal-700">{currentMeta.code}</span>
              <span aria-hidden="true">·</span>
              <span>Modul S1 Keperawatan</span>
              <span aria-hidden="true">·</span>
              <span>dr. Juwita Ninda Suherman, M.Kes, AIFO (K)</span>
            </div>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl text-balance">
              {currentMeta.fullTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">Fokus Capaian: {currentMeta.focusOutcome}</p>
          </div>

          <div className="mt-6">{renderChapterBody()}</div>

          {/* Bottom Chapter Pager */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              disabled={activeChapter === 1}
              onClick={() => selectChapter(activeChapter - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Bab Sebelumnya
            </button>

            {activeChapter < 8 ? (
              <button
                type="button"
                onClick={() => selectChapter(activeChapter + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f4c81] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b3a63] cursor-pointer"
              >
                Lanjut ke Bab {MODULE_CHAPTERS_META[activeChapter].code.replace('Bab ', '')}
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer"
              >
                Masuk ke Arena Kuis 50 Soal
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
