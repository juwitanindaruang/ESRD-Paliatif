import React, { useState } from 'react';
import { Footprints, Pause, Sparkles, ArrowUp } from 'lucide-react';
import { ROBLOX_ROLES, RoleId, WARD_ROSTER } from '../data/robloxRoles';
import { AvatarAnimState, RobloxAvatar } from './RobloxAvatar';

interface HeroHospitalStageProps {
  onStartQuiz: () => void;
}

export const HeroHospitalStage: React.FC<HeroHospitalStageProps> = ({ onStartQuiz }) => {
  const [selectedRole, setSelectedRole] = useState<RoleId>('NURSE');
  const [stageMode, setStageMode] = useState<'patrol' | 'jump' | 'cheer' | 'idle'>('patrol');
  const [bouncingRole, setBouncingRole] = useState<RoleId | null>(null);

  const activeProfile = ROBLOX_ROLES[selectedRole];

  const handleSelectCharacter = (roleId: RoleId) => {
    setSelectedRole(roleId);
    setBouncingRole(roleId);
    window.setTimeout(() => {
      setBouncingRole((prev) => (prev === roleId ? null : prev));
    }, 1100);
  };

  const getCharAnim = (roleId: RoleId): AvatarAnimState => {
    if (bouncingRole === roleId) return 'cheer';
    if (stageMode === 'jump') return 'jump';
    if (stageMode === 'cheer') return 'cheer';
    if (stageMode === 'idle') return 'idle';
    return 'walk';
  };

  const getPatrolClass = (idx: number): string => {
    if (stageMode !== 'patrol') return '';
    const classes = ['anim-patrol-a', 'anim-patrol-b', 'anim-patrol-c'];
    return classes[idx % classes.length];
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Hospital Ward Ceiling & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0f4c81] px-5 py-3 text-white">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-100">
          <span className="font-semibold text-white">Ruang Perawatan Paliatif &amp; Hemodialisis</span>
          <span aria-hidden="true">·</span>
          <span>Klik avatar untuk interaksi peran tim</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode('patrol')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stageMode === 'patrol'
                ? 'bg-teal-500 text-white'
                : 'bg-white/10 text-sky-100 hover:bg-white/20'
            }`}
          >
            <Footprints className="h-3.5 w-3.5" />
            Jalan &amp; Loncat
          </button>
          <button
            type="button"
            onClick={() => setStageMode('jump')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stageMode === 'jump'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white/10 text-sky-100 hover:bg-white/20'
            }`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Loncat Semua
          </button>
          <button
            type="button"
            onClick={() => setStageMode('cheer')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stageMode === 'cheer'
                ? 'bg-emerald-500 text-white'
                : 'bg-white/10 text-sky-100 hover:bg-white/20'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Sorak Tim
          </button>
          <button
            type="button"
            onClick={() => setStageMode('idle')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stageMode === 'idle'
                ? 'bg-white text-[#0f4c81]'
                : 'bg-white/10 text-sky-100 hover:bg-white/20'
            }`}
          >
            <Pause className="h-3.5 w-3.5" />
            Diam
          </button>
        </div>
      </div>

      {/* Blocky Voxel Hospital Room Backdrop + Walking Floor */}
      <div className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-100">
        {/* Hospital Wall Props (Window, Cross Sign, Blocky Dialysis Monitor) */}
        <div className="relative flex items-end justify-between border-b-4 border-teal-600/20 px-6 pt-5 pb-3">
          {/* Voxel Window */}
          <div className="hidden sm:grid h-16 w-28 grid-cols-2 gap-1 rounded border-2 border-slate-300 bg-sky-200/70 p-1 shadow-inner">
            <div className="bg-sky-100/80" />
            <div className="bg-sky-100/80" />
            <div className="bg-sky-50/90" />
            <div className="bg-sky-50/90" />
          </div>

          {/* Ward Wall Signage */}
          <div className="mx-auto flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2 shadow-xs">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-teal-600 text-sm font-black text-white">
              +
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-[#0f4c81]">RS Pendidikan Rajawali — Unit Nefrologi Paliatif</div>
              <div className="text-[11px] text-slate-500">Fokus Asuhan Keperawatan &amp; Kolaborasi Interprofesional</div>
            </div>
          </div>

          {/* Blocky Voxel Hemodialysis Unit Prop */}
          <div className="hidden md:flex flex-col items-center" aria-hidden="true">
            <div className="rbx-block-shadow flex h-12 w-14 flex-col items-center justify-center rounded-t border border-slate-400 bg-slate-100 p-1">
              <div className="h-5 w-10 rounded-xs bg-[#0f4c81] px-1 pt-1">
                <div className="h-0.5 w-full bg-emerald-400" />
                <div className="mt-1 h-0.5 w-2/3 bg-sky-300" />
              </div>
              <div className="mt-1 flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              </div>
            </div>
            <div className="h-3 w-12 rounded-b bg-slate-300" />
            <span className="mt-0.5 text-[9px] font-mono-data font-semibold text-slate-500">HD UNIT</span>
          </div>
        </div>

        {/* Tiled Hospital Floor where Roblox Characters Walk & Hop */}
        <div className="rbx-hospital-floor relative min-h-[205px] px-4 py-6 sm:px-8">
          <div className="grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-4 lg:grid-cols-7 items-end justify-items-center">
            {WARD_ROSTER.map((roleId, idx) => (
              <div
                key={roleId}
                className={getPatrolClass(idx)}
                style={{ animationDelay: `${idx * 0.42}s` }}
              >
                <RobloxAvatar
                  roleId={roleId}
                  animState={getCharAnim(roleId)}
                  selected={selectedRole === roleId}
                  onClick={() => handleSelectCharacter(roleId)}
                  animationDelay={`${idx * 0.18}s`}
                />
              </div>
            ))}
          </div>

          {/* Roblox Baseplate Stud Trim */}
          <div className="rbx-stud-strip mt-5 h-3 w-full rounded-full bg-teal-600/20" aria-hidden="true" />
        </div>
      </div>

      {/* Selected Character Clinical Role Spotlight */}
      <div className="flex flex-col justify-between gap-4 border-t border-slate-200 bg-slate-50/90 px-5 py-4 md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-bold text-[#0f4c81]">{activeProfile.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>{activeProfile.unit}</span>
          </div>
          <p className="text-sm font-medium text-slate-800">{activeProfile.sampleQuote}</p>
          <p className="text-xs text-slate-600">
            <strong className="text-teal-700">Sinergi Keperawatan:</strong> {activeProfile.nursingSynergy}
          </p>
        </div>

        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center justify-center rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Uji 50 Soal Interprofesional
        </button>
      </div>
    </div>
  );
};

interface QuizRobloxStageProps {
  collaboratorRole: Exclude<RoleId, 'PATIENT'>;
  sceneTitle: string;
  patientSpeech: string;
  nurseSpeech: string;
  status: 'thinking' | 'correct' | 'wrong';
  topicTag: string;
}

export const QuizRobloxStage: React.FC<QuizRobloxStageProps> = ({
  collaboratorRole,
  sceneTitle,
  patientSpeech,
  nurseSpeech,
  status,
  topicTag
}) => {
  const animState: AvatarAnimState =
    status === 'correct' ? 'cheer' : status === 'wrong' ? 'oops' : 'walk';

  const isCoreNurseScene = collaboratorRole === 'NURSE' || collaboratorRole === 'HD_NURSE';
  const primaryNurseRole: RoleId = collaboratorRole === 'HD_NURSE' ? 'HD_NURSE' : 'NURSE';
  const specialistProfile = ROBLOX_ROLES[collaboratorRole];

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors ${
        status === 'correct'
          ? 'border-emerald-300 bg-emerald-50/50'
          : status === 'wrong'
            ? 'border-red-300 bg-red-50/40'
            : 'border-slate-200 bg-white'
      }`}
    >
      {/* Top Clinical Scene Metadata (Zero-Pill Unboxed Text) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-slate-600">
          <span className="font-bold text-[#0f4c81]">{sceneTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{topicTag}</span>
        </div>
        <div className="font-semibold">
          {status === 'correct' && (
            <span className="text-emerald-700">✓ Respons Tim: Tepat &amp; Aman Secara Klinis</span>
          )}
          {status === 'wrong' && (
            <span className="text-red-700">! Respons Tim: Waspada — Tinjau Pembahasan Klinis</span>
          )}
          {status === 'thinking' && (
            <span className="text-teal-700">Simulasi Aktif · Fokus Asuhan Keperawatan</span>
          )}
        </div>
      </div>

      {/* Ward Stage + Speech Area */}
      <div className="grid grid-cols-1 items-center gap-5 p-4 lg:grid-cols-12">
        {/* Animated Blocky Roblox Characters on Tiled Ward Floor */}
        <div className="rbx-hospital-floor relative flex items-end justify-center gap-5 rounded-xl border border-slate-200/80 px-4 pt-7 pb-4 lg:col-span-5">
          {/* Patient always present */}
          <div className={status === 'thinking' ? 'anim-quiz-pace' : ''}>
            <RobloxAvatar
              roleId="PATIENT"
              animState={animState}
              size="md"
              customLabel="Pasien ESRD"
            />
          </div>

          {/* Primary Nurse always centered as focus */}
          <div
            className={status === 'thinking' ? 'anim-quiz-pace' : ''}
            style={{ animationDelay: '0.6s' }}
          >
            <RobloxAvatar
              roleId={primaryNurseRole}
              animState={animState}
              size="md"
              selected
              customLabel={primaryNurseRole === 'HD_NURSE' ? 'Ns. Bima (HD)' : 'Ns. Ayu (Paliatif)'}
              animationDelay="0.15s"
            />
          </div>

          {/* Collaborating Interprofessional Specialist when applicable */}
          {!isCoreNurseScene && (
            <div
              className={status === 'thinking' ? 'anim-quiz-pace' : ''}
              style={{ animationDelay: '1.1s' }}
            >
              <RobloxAvatar
                roleId={collaboratorRole}
                animState={animState}
                size="md"
                customLabel={specialistProfile.shortName}
                animationDelay="0.3s"
              />
            </div>
          )}
        </div>

        {/* Clinical Dialogue Box */}
        <div className="space-y-3 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
            <div className="text-[11px] font-bold text-[#0f4c81]">Pasien PGK Stadium 5</div>
            <p className="mt-0.5 text-sm text-slate-800">{patientSpeech}</p>
          </div>
          <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 px-4 py-3">
            <div className="text-[11px] font-bold text-teal-800">
              {isCoreNurseScene
                ? ROBLOX_ROLES[primaryNurseRole].fullName
                : `Kolaborasi Perawat & ${specialistProfile.shortName}`}
            </div>
            <p className="mt-0.5 text-sm font-medium text-slate-900">{nurseSpeech}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
