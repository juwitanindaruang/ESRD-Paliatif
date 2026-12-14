import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
  AlertCircle,
  Grid
} from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/questions';
import { ROBLOX_ROLES } from '../data/robloxRoles';
import { QuizRobloxStage } from './HospitalStage';
import { LEADERBOARD_STORAGE_KEY, LeaderboardEntry, QuizMode } from './Leaderboard';

interface QuizArenaProps {
  onOpenLeaderboard: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const QuizArena: React.FC<QuizArenaProps> = ({ onOpenLeaderboard }) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'result'>('setup');

  // Setup Form State
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [kelas, setKelas] = useState('');
  const [mode, setMode] = useState<QuizMode>('ALL');
  const [formError, setFormError] = useState<string | null>(null);

  // Active Quiz State
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [pointsEarnedMap, setPointsEarnedMap] = useState<
    Record<number, { base: number; speed: number; streak: number }>
  >({});
  const [scorePoints, setScorePoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showNavGrid, setShowNavGrid] = useState(false);
  const [confirmEarlyFinish, setConfirmEarlyFinish] = useState(false);
  const [savedResult, setSavedResult] = useState<LeaderboardEntry | null>(null);

  const questionStartRef = useRef<number>(Date.now());

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing') {
      questionStartRef.current = Date.now();
    }
  }, [currentIdx, phase]);

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !nim.trim() || !kelas.trim()) {
      setFormError('Mohon lengkapi Nama Lengkap, NIM, dan Kelas/Semester sebelum memulai kuis.');
      return;
    }
    setFormError(null);

    const selectedQuestions =
      mode === 'TEORI'
        ? QUIZ_QUESTIONS.filter((q) => q.category === 'TEORI')
        : mode === 'KASUS'
          ? QUIZ_QUESTIONS.filter((q) => q.category === 'KASUS')
          : [...QUIZ_QUESTIONS];

    setQuestions(selectedQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setPointsEarnedMap({});
    setScorePoints(0);
    setStreak(0);
    setBestStreak(0);
    setElapsedSeconds(0);
    setConfirmEarlyFinish(false);
    setSavedResult(null);
    setPhase('playing');
  };

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    if (answers[currentQuestion.id] !== undefined) return;

    const isCorrect = optionIdx === currentQuestion.answerIndex;
    const secondsSpent = Math.max(1, Math.floor((Date.now() - questionStartRef.current) / 1000));

    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));

    if (isCorrect) {
      const nextStreak = streak + 1;
      const basePts = 100;
      const speedBonus = secondsSpent <= 10 ? 40 : secondsSpent <= 20 ? 25 : secondsSpent <= 35 ? 10 : 0;
      const streakBonus = Math.min(nextStreak * 10, 50);
      const totalGain = basePts + speedBonus + streakBonus;

      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setScorePoints((prev) => prev + totalGain);
      setPointsEarnedMap((prev) => ({
        ...prev,
        [currentQuestion.id]: { base: basePts, speed: speedBonus, streak: streakBonus }
      }));
    } else {
      setStreak(0);
    }
  };

  const finalizeAndSaveQuiz = () => {
    const total = questions.length;
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answerIndex) correctCount++;
    });

    const nilaiAkhir = Math.round((correctCount / total) * 100);
    const entry: LeaderboardEntry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      nama: nama.trim(),
      nim: nim.trim(),
      kelas: kelas.trim(),
      mode,
      benar: correctCount,
      total,
      nilai: nilaiAkhir,
      skor: scorePoints,
      bestStreak,
      durasi: elapsedSeconds,
      waktu: new Date().toLocaleString('id-ID')
    };

    try {
      const existing: LeaderboardEntry[] = JSON.parse(
        localStorage.getItem(LEADERBOARD_STORAGE_KEY) || '[]'
      );
      existing.push(entry);
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // ignore localStorage write errors
    }

    setSavedResult(entry);
    setConfirmEarlyFinish(false);
    setPhase('result');
  };

  const handleRequestFinish = () => {
    if (answeredCount < questions.length) {
      setConfirmEarlyFinish(true);
    } else {
      finalizeAndSaveQuiz();
    }
  };

  const rolePerformance = useMemo(() => {
    if (phase !== 'result') return [];
    const map: Record<string, { label: string; correct: number; total: number }> = {};
    questions.forEach((q) => {
      const key = q.role;
      if (!map[key]) {
        map[key] = { label: ROBLOX_ROLES[key].shortName, correct: 0, total: 0 };
      }
      map[key].total += 1;
      if (answers[q.id] === q.answerIndex) {
        map[key].correct += 1;
      }
    });
    return Object.values(map);
  }, [phase, questions, answers]);

  // =========================================================================
  // PHASE 1: SETUP FORM
  // =========================================================================
  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-teal-700">Roblox Arena Interaktif</span>
            <span aria-hidden="true">·</span>
            <span>50 Soal Pilihan Ganda (A–E)</span>
            <span aria-hidden="true">·</span>
            <span>Fokus Perawat &amp; Tim Interprofesional</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f4c81]">
            Persiapan Simulasi Kuis Klinis ESRD
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Setiap soal menampilkan panggung animasi Roblox antara{' '}
            <strong>Pasien PGK Stadium 5</strong> dengan <strong>Perawat Paliatif / Perawat HD</strong>{' '}
            serta kolaborasi Dokter Sp.PD-KGH, Ahli Gizi Klinis, Apoteker Klinis, dan Rohaniawan.
          </p>
        </div>

        <form onSubmit={handleStartQuiz} className="mt-6 space-y-5">
          {formError && (
            <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="namaMahasiswa" className="mb-1.5 block text-xs font-bold text-[#0f4c81]">
                Nama Lengkap Mahasiswa *
              </label>
              <input
                id="namaMahasiswa"
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Rina Marlina"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            <div>
              <label htmlFor="nimMahasiswa" className="mb-1.5 block text-xs font-bold text-[#0f4c81]">
                NIM *
              </label>
              <input
                id="nimMahasiswa"
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Contoh: 211101045"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono-data text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            <div>
              <label htmlFor="kelasMahasiswa" className="mb-1.5 block text-xs font-bold text-[#0f4c81]">
                Kelas / Semester *
              </label>
              <input
                id="kelasMahasiswa"
                type="text"
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder="Contoh: S1 Keperawatan · Sem 6A"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>

            <div>
              <label htmlFor="paketSoal" className="mb-1.5 block text-xs font-bold text-[#0f4c81]">
                Pilihan Mode Paket Soal
              </label>
              <select
                id="paketSoal"
                value={mode}
                onChange={(e) => setMode(e.target.value as QuizMode)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              >
                <option value="ALL">Semua 50 Soal (Teori &amp; Kasus Interprofesional)</option>
                <option value="TEORI">Bagian A: 25 Soal Teori (No. 1–25)</option>
                <option value="KASUS">Bagian B: 25 Soal Kasus Interprofesional (No. 26–50)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 sm:grid-cols-3">
            <div>
              <strong className="text-[#0f4c81]">Sistem Poin Arena</strong>
              <p className="mt-0.5">100 poin per jawaban benar + bonus kecepatan (hingga +40) &amp; streak (hingga +50).</p>
            </div>
            <div>
              <strong className="text-teal-700">Umpan Balik Instan</strong>
              <p className="mt-0.5">Kunci jawaban dan pembahasan klinis tampil otomatis dengan reaksi animasi Roblox.</p>
            </div>
            <div>
              <strong className="text-amber-700">Papan Skor Otomatis</strong>
              <p className="mt-0.5">Nilai tersimpan di browser dan dapat diekspor ke CSV untuk rekap kelas.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <Trophy className="h-4 w-4 text-amber-500" />
              Lihat Papan Skor
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f4c81] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0b3a63] cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Mulai Kuis Roblox Sekarang
            </button>
          </div>
        </form>
      </div>
    );
  }

  // =========================================================================
  // PHASE 3: RESULT SUMMARY
  // =========================================================================
  if (phase === 'result' && savedResult) {
    const passStatus =
      savedResult.nilai >= 80
        ? { label: 'Kompeten Sangat Baik', color: 'text-emerald-700' }
        : savedResult.nilai >= 65
          ? { label: 'Kompeten · Perlu Penguatan', color: 'text-amber-700' }
          : { label: 'Perlu Review Modul Bab I–VIII', color: 'text-red-700' };

    return (
      <div className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="border-b border-slate-200 pb-5">
          <div className="text-xs font-bold text-teal-700">Evaluasi Kuis Selesai · Skor Tersimpan di Papan Skor</div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0f4c81]">
            Hasil Evaluasi: {savedResult.nama}
          </h2>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono-data">NIM {savedResult.nim}</span>
            <span aria-hidden="true">·</span>
            <span>{savedResult.kelas}</span>
            <span aria-hidden="true">·</span>
            <span>Paket {savedResult.mode}</span>
            <span aria-hidden="true">·</span>
            <span className={`font-bold ${passStatus.color}`}>{passStatus.label}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-500">Nilai Akhir (0–100)</div>
            <div className="mt-1 font-mono-data text-3xl font-extrabold text-[#0f4c81]">
              {savedResult.nilai}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-500">Jawaban Benar</div>
            <div className="mt-1 font-mono-data text-3xl font-extrabold text-emerald-700">
              {savedResult.benar}/{savedResult.total}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-500">Skor Arena</div>
            <div className="mt-1 font-mono-data text-3xl font-extrabold text-amber-600">
              {savedResult.skor}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div className="text-xs font-semibold text-slate-500">Durasi &amp; Best Streak</div>
            <div className="mt-1 font-mono-data text-2xl font-extrabold text-teal-700">
              {formatTimer(savedResult.durasi)}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">Streak terbaik: {savedResult.bestStreak}x</div>
          </div>
        </div>

        {/* Accuracy Breakdown by Collaborating Healthcare Role */}
        <div>
          <h3 className="text-sm font-bold text-[#0f4c81]">
            Capaian Akurasi per Peran Kolaborasi Interprofesional
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rolePerformance.map((rp) => {
              const pct = Math.round((rp.correct / rp.total) * 100);
              return (
                <div key={rp.label} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>{rp.label}</span>
                    <span className="font-mono-data text-[#0f4c81]">
                      {rp.correct}/{rp.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Kuis / Ganti Paket
          </button>

          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f4c81] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0b3a63] cursor-pointer"
          >
            <Trophy className="h-4 w-4 text-amber-400" />
            Buka Papan Skor Mahasiswa
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PHASE 2: ACTIVE QUIZ ARENA
  // =========================================================================
  if (!currentQuestion) return null;

  const selectedAnswer = answers[currentQuestion.id];
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isAnswered && selectedAnswer === currentQuestion.answerIndex;
  const stageStatus: 'thinking' | 'correct' | 'wrong' = !isAnswered
    ? 'thinking'
    : isCorrect
      ? 'correct'
      : 'wrong';

  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const gainDetail = pointsEarnedMap[currentQuestion.id];

  return (
    <div className="space-y-5">
      {/* Quizizz-style HUD */}
      <div className="rounded-2xl bg-[#0c2d48] p-4 text-white shadow-sm">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 items-center">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-sky-200">Peserta</div>
            <div className="truncate text-sm font-bold text-white">
              {nama} · <span className="font-mono-data text-sky-200">{nim}</span>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-sky-200">Nomor Soal</div>
            <div className="font-mono-data text-lg font-extrabold text-white">
              {currentIdx + 1} / {questions.length}{' '}
              <span className="text-xs font-medium text-sky-200">({answeredCount} terjawab)</span>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-sky-200">Skor Arena</div>
            <div className="font-mono-data text-lg font-extrabold text-emerald-400">
              {scorePoints}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-sky-200">Streak Beruntun</div>
            <div className="flex items-center gap-1 font-mono-data text-lg font-extrabold text-amber-400">
              <Flame className="h-4 w-4" />
              {streak}x
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <div>
              <div className="text-[11px] font-medium text-sky-200">Waktu</div>
              <div className="flex items-center gap-1 font-mono-data text-lg font-extrabold text-sky-300">
                <Clock className="h-4 w-4" />
                {formatTimer(elapsedSeconds)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowNavGrid((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
              title="Peta Nomor Soal"
            >
              <Grid className="h-4 w-4" />
              <span className="hidden md:inline">Peta</span>
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Collapsible Question Navigator Grid */}
      {showNavGrid && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="mb-2.5 flex items-center justify-between text-xs text-slate-600">
            <span className="font-bold text-[#0f4c81]">Navigasi Cepat ({questions.length} Soal)</span>
            <span>Hijau: Benar · Merah: Salah · Biru: Aktif</span>
          </div>
          <div className="grid grid-cols-10 gap-1.5 sm:grid-cols-15 md:grid-cols-25">
            {questions.map((q, i) => {
              const ans = answers[q.id];
              const answered = ans !== undefined;
              const right = answered && ans === q.answerIndex;
              const active = i === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIdx(i);
                    setShowNavGrid(false);
                  }}
                  className={`h-8 rounded-lg font-mono-data text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0f4c81] text-white ring-2 ring-teal-400'
                      : answered
                        ? right
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-red-100 text-red-800 border border-red-300'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Animated Roblox Hospital Ward Stage for Current Question */}
      <QuizRobloxStage
        collaboratorRole={currentQuestion.role}
        sceneTitle={currentQuestion.sceneTitle}
        patientSpeech={currentQuestion.patientSpeech}
        nurseSpeech={currentQuestion.nurseSpeech}
        status={stageStatus}
        topicTag={currentQuestion.topicTag}
      />

      {/* Question Card & Options A–E */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="text-xs font-semibold text-slate-500">
          {currentQuestion.category === 'TEORI' ? 'Bagian A · Teori Klinis' : 'Bagian B · Kasus Interprofesional'}
        </div>
        <h3 className="mt-1.5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
          {currentQuestion.question}
        </h3>

        <div className="mt-4 space-y-2.5">
          {currentQuestion.options.map((optText, idx) => {
            const isThisSelected = selectedAnswer === idx;
            const isThisCorrect = idx === currentQuestion.answerIndex;

            let cardStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-[#0f4c81] hover:bg-sky-50/40';
            let keyStyle = 'bg-slate-100 text-[#0f4c81]';

            if (isAnswered) {
              if (isThisCorrect) {
                cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                keyStyle = 'bg-emerald-600 text-white';
              } else if (isThisSelected) {
                cardStyle = 'border-red-500 bg-red-50 text-red-950';
                keyStyle = 'bg-red-600 text-white';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm transition-all ${cardStyle} ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-data text-xs font-extrabold ${keyStyle}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="pt-0.5 leading-relaxed">{optText}</span>
              </button>
            );
          })}
        </div>

        {/* Instant Clinical Feedback Panel */}
        {isAnswered && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                : 'border-red-200 bg-red-50/70 text-red-950'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Jawaban Tepat! Kunci: {OPTION_LETTERS[currentQuestion.answerIndex]}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-red-600" />
                    <span>
                      Belum Tepat — Kunci Jawaban: {OPTION_LETTERS[currentQuestion.answerIndex]}
                    </span>
                  </>
                )}
              </div>

              {isCorrect && gainDetail && (
                <div className="font-mono-data text-xs font-bold text-emerald-700">
                  +{gainDetail.base} dasar
                  {gainDetail.speed > 0 ? ` · +${gainDetail.speed} cepat` : ''}
                  {gainDetail.streak > 0 ? ` · +${gainDetail.streak} streak` : ''}
                </div>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              <strong>Pembahasan Klinis:</strong> {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Inline Confirmation Banner if Finishing Early */}
        {confirmEarlyFinish && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <div>
              Anda baru menjawab{' '}
              <strong className="font-mono-data">
                {answeredCount} dari {questions.length}
              </strong>{' '}
              soal. Yakin ingin mengakhiri dan menyimpan nilai sekarang?
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmEarlyFinish(false)}
                className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={finalizeAndSaveQuiz}
                className="rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer"
              >
                Ya, Simpan Skor Sekarang
              </button>
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => {
              setConfirmEarlyFinish(false);
              setCurrentIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentIdx < questions.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  setConfirmEarlyFinish(false);
                  setCurrentIdx((i) => Math.min(questions.length - 1, i + 1));
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f4c81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3a63] cursor-pointer"
              >
                Soal Berikutnya
                <ChevronRight className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleRequestFinish}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              <Trophy className="h-4 w-4" />
              Selesai &amp; Simpan Skor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
