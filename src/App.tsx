import { useRef, useState } from 'react';
import { BookOpen, Gamepad2, Trophy } from 'lucide-react';
import { HeroHospitalStage } from './components/HospitalStage';
import { ModuleViewer } from './components/ModuleViewer';
import { QuizArena } from './components/QuizArena';
import { Leaderboard } from './components/Leaderboard';

type MainTab = 'modul' | 'kuis' | 'board';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('modul');
  const workspaceRef = useRef<HTMLDivElement>(null);

  const navigateTab = (tab: MainTab, shouldScroll = false) => {
    setActiveTab(tab);
    if (shouldScroll) {
      window.setTimeout(() => {
        workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-lg font-extrabold tracking-tight text-[#0f4c81] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Rajawali Paliatif
          </button>

          {/* Zone 2: Clean Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => navigateTab('modul', true)}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'modul'
                  ? 'border-teal-600 text-[#0f4c81]'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Modul Bab I–VIII
            </button>
            <button
              type="button"
              onClick={() => navigateTab('kuis', true)}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'kuis'
                  ? 'border-teal-600 text-[#0f4c81]'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Kuis 50 Soal
            </button>
            <button
              type="button"
              onClick={() => navigateTab('board', true)}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'board'
                  ? 'border-teal-600 text-[#0f4c81]'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Papan Skor
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => navigateTab('kuis', true)}
              className="rounded-lg bg-[#0f4c81] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b3a63] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Kuis
            </button>
          </div>
        </div>
      </header>

      {/* Academic Identity & Interactive Roblox Hospital Ward Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-teal-700">
              <span>Program Studi Sarjana Keperawatan (S1)</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Institut Kesehatan Rajawali — Bandung, Indonesia</span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0f4c81] sm:text-4xl text-balance">
              Asuhan Keperawatan Paliatif pada Pasien Gagal Ginjal Stadium Terminal
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span>
                Penyusun Modul:{' '}
                <strong className="font-bold text-slate-900">
                  dr. Juwita Ninda Suherman, M.Kes, AIFO (K)
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Mata Kuliah: Keperawatan Paliatif &amp; Keperawatan Medikal Bedah</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Fokus Klinis: ESRD / PGK Stadium 5</span>
            </div>
          </div>

          {/* Interactive Walking & Jumping Roblox Hospital Stage */}
          <div className="mt-6">
            <HeroHospitalStage onStartQuiz={() => navigateTab('kuis', true)} />
          </div>
        </div>
      </section>

      {/* Main Tabbed Learning & Quiz Workspace */}
      <main ref={workspaceRef} className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Segmented Tab Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Navigasi Pembelajaran Utama"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'modul'}
              onClick={() => setActiveTab('modul')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'modul'
                  ? 'bg-[#0f4c81] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Modul Pembelajaran (Bab I–VIII)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kuis'}
              onClick={() => setActiveTab('kuis')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'kuis'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              Kuis Roblox Arena (50 Soal)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'board'}
              onClick={() => setActiveTab('board')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'board'
                  ? 'bg-[#0f4c81] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Trophy className="h-4 w-4" />
              Papan Skor
            </button>
          </div>

          <div className="text-xs font-medium text-slate-500">
            8 Bab Terpadu · 50 Soal Klinis A–E · Ekspor CSV Nilai Kelas
          </div>
        </div>

        {/* Active Tab View */}
        {activeTab === 'modul' && (
          <ModuleViewer onGoToQuiz={() => navigateTab('kuis', true)} />
        )}

        {activeTab === 'kuis' && (
          <QuizArena onOpenLeaderboard={() => navigateTab('board', true)} />
        )}

        {activeTab === 'board' && (
          <Leaderboard onStartQuiz={() => navigateTab('kuis', true)} />
        )}
      </main>

      {/* Quiet Academic Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <strong className="font-semibold text-slate-700">
              Institut Kesehatan Rajawali — Bandung, Indonesia
            </strong>{' '}
            · Program Studi Sarjana Keperawatan (S1)
          </div>
          <div>
            Penyusun Modul:{' '}
            <strong className="font-semibold text-slate-700">
              dr. Juwita Ninda Suherman, M.Kes, AIFO (K)
            </strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
