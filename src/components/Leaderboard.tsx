import React, { useEffect, useMemo, useState } from 'react';
import { Download, Trash2, Trophy, Search, Play } from 'lucide-react';

export type QuizMode = 'ALL' | 'TEORI' | 'KASUS';

export interface LeaderboardEntry {
  id: string;
  nama: string;
  nim: string;
  kelas: string;
  mode: QuizMode;
  benar: number;
  total: number;
  nilai: number;
  skor: number;
  bestStreak: number;
  durasi: number;
  waktu: string;
}

export const LEADERBOARD_STORAGE_KEY = 'ikr_paliatif_esrd_leaderboard_v2';

interface LeaderboardProps {
  onStartQuiz: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onStartQuiz }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'SEMUA' | QuizMode>('SEMUA');
  const [confirmClear, setConfirmClear] = useState(false);

  const loadEntries = () => {
    try {
      const raw = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      const parsed: LeaderboardEntry[] = raw ? JSON.parse(raw) : [];
      setEntries(parsed);
    } catch {
      setEntries([]);
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const rankedEntries = useMemo(() => {
    return entries
      .filter((row) => {
        if (filterMode !== 'SEMUA' && row.mode !== filterMode) return false;
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          row.nama.toLowerCase().includes(q) ||
          row.nim.toLowerCase().includes(q) ||
          row.kelas.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (b.nilai !== a.nilai) return b.nilai - a.nilai;
        if (b.skor !== a.skor) return b.skor - a.skor;
        return a.durasi - b.durasi;
      });
  }, [entries, filterMode, searchQuery]);

  const classStats = useMemo(() => {
    if (!rankedEntries.length) return null;
    const avgNilai = Math.round(
      rankedEntries.reduce((sum, r) => sum + r.nilai, 0) / rankedEntries.length
    );
    const highestNilai = Math.max(...rankedEntries.map((r) => r.nilai));
    return { count: rankedEntries.length, avgNilai, highestNilai };
  }, [rankedEntries]);

  const handleExportCSV = () => {
    if (!rankedEntries.length) return;
    const headers = [
      'Peringkat,Nama Mahasiswa,NIM,Kelas,Paket Soal,Benar,Total Soal,Nilai Akhir (0-100),Skor Arena,Best Streak,Durasi (detik),Waktu'
    ];
    const rows = rankedEntries.map((r, idx) => {
      const safe = (v: string) => `"${v.replace(/"/g, '""')}"`;
      return `${idx + 1},${safe(r.nama)},${safe(r.nim)},${safe(r.kelas)},${r.mode},${r.benar},${r.total},${r.nilai},${r.skor},${r.bestStreak ?? 0},${r.durasi},${safe(r.waktu)}`;
    });
    const blob = new Blob([headers.concat(rows).join('\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Rekap_Nilai_Kuis_Paliatif_ESRD_Rajawali.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClearAll = () => {
    try {
      localStorage.removeItem(LEADERBOARD_STORAGE_KEY);
    } catch {
      // ignore
    }
    setEntries([]);
    setConfirmClear(false);
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s}d` : `${s} dtk`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-[#0f4c81]">Rekap Nilai Kelas</span>
              <span aria-hidden="true">·</span>
              <span>Penyimpanan Lokal Browser (localStorage)</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
              Papan Skor Mahasiswa (Leaderboard)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Peringkat otomatis berdasarkan Nilai Akhir tertinggi, Skor Arena, dan kecepatan waktu pengerjaan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!rankedEntries.length}
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Ekspor CSV Nilai Kelas
            </button>

            {entries.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:border-red-300 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Inline Clear Confirmation */}
        {confirmClear && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
            <span>Hapus seluruh data papan skor di browser ini? Tindakan tidak dapat dibatalkan.</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
              >
                Ya, Hapus Semua
              </button>
            </div>
          </div>
        )}

        {/* Summary KPI Strip */}
        {classStats && (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-medium text-slate-500">Total Rekaman Ujian</div>
              <div className="mt-1 font-mono-data text-2xl font-extrabold text-[#0f4c81]">
                {classStats.count}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-medium text-slate-500">Rata-rata Nilai Kelas</div>
              <div className="mt-1 font-mono-data text-2xl font-extrabold text-teal-700">
                {classStats.avgNilai} / 100
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-medium text-slate-500">Nilai Tertinggi</div>
              <div className="mt-1 font-mono-data text-2xl font-extrabold text-emerald-700">
                {classStats.highestNilai} / 100
              </div>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, NIM, atau kelas..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            {(['SEMUA', 'ALL', 'TEORI', 'KASUS'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFilterMode(m)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterMode === m
                    ? 'bg-white text-[#0f4c81] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m === 'SEMUA'
                  ? 'Semua Paket'
                  : m === 'ALL'
                    ? '50 Soal'
                    : m === 'TEORI'
                      ? '25 Teori'
                      : '25 Kasus'}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0f4c81] text-white">
                <th className="px-4 py-3 font-semibold">Peringkat</th>
                <th className="px-4 py-3 font-semibold">Nama Mahasiswa</th>
                <th className="px-4 py-3 font-semibold">NIM</th>
                <th className="px-4 py-3 font-semibold">Kelas</th>
                <th className="px-4 py-3 font-semibold">Paket</th>
                <th className="px-4 py-3 font-semibold">Benar</th>
                <th className="px-4 py-3 font-semibold">Nilai</th>
                <th className="px-4 py-3 font-semibold">Skor Arena</th>
                <th className="px-4 py-3 font-semibold">Durasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {rankedEntries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center">
                    <Trophy className="mx-auto h-9 w-9 text-slate-300" />
                    <div className="mt-2 text-sm font-semibold text-slate-700">
                      Belum ada nilai tersimpan pada papan skor
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Kerjakan simulasi 50 soal di Kuis Roblox Arena untuk mencatat peringkat Anda.
                    </p>
                    <button
                      type="button"
                      onClick={onStartQuiz}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0f4c81] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b3a63] cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Kerjakan Kuis Sekarang
                    </button>
                  </td>
                </tr>
              ) : (
                rankedEntries.map((row, idx) => (
                  <tr key={row.id} className="even:bg-slate-50/60">
                    <td className="px-4 py-3 font-mono-data font-extrabold text-[#0f4c81]">
                      #{idx + 1}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{row.nama}</td>
                    <td className="px-4 py-3 font-mono-data text-slate-700">{row.nim}</td>
                    <td className="px-4 py-3 text-slate-700">{row.kelas}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-600">{row.mode}</td>
                    <td className="px-4 py-3 font-mono-data text-slate-700">
                      {row.benar}/{row.total}
                    </td>
                    <td className="px-4 py-3 font-mono-data font-extrabold text-emerald-700">
                      {row.nilai}
                    </td>
                    <td className="px-4 py-3 font-mono-data font-bold text-amber-700">
                      {row.skor}
                    </td>
                    <td className="px-4 py-3 font-mono-data text-slate-600">
                      {formatDuration(row.durasi)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
