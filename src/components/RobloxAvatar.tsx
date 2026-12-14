import React from 'react';
import { ROBLOX_ROLES, RoleId } from '../data/robloxRoles';

export type AvatarAnimState = 'idle' | 'walk' | 'jump' | 'cheer' | 'oops';

interface RobloxAvatarProps {
  roleId: RoleId;
  animState?: AvatarAnimState;
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
  showLabel?: boolean;
  customLabel?: string;
  onClick?: () => void;
  animationDelay?: string;
}

export const RobloxAvatar: React.FC<RobloxAvatarProps> = ({
  roleId,
  animState = 'walk',
  size = 'md',
  selected = false,
  showLabel = true,
  customLabel,
  onClick,
  animationDelay = '0s'
}) => {
  const role = ROBLOX_ROLES[roleId];

  const scaleClass =
    size === 'sm'
      ? 'scale-[0.82]'
      : size === 'lg'
        ? 'scale-[1.15]'
        : 'scale-100';

  const bodyAnimClass =
    animState === 'cheer'
      ? 'anim-rbx-cheer'
      : animState === 'jump'
        ? 'anim-rbx-jump'
        : animState === 'oops'
          ? 'anim-rbx-oops'
          : animState === 'walk'
            ? 'anim-rbx-walk'
            : 'anim-rbx-idle';

  const isWalking = animState === 'walk';
  const isCheering = animState === 'cheer';
  const isOops = animState === 'oops';
  const isJumping = animState === 'jump' || animState === 'cheer';

  const leftArmAnim = isCheering
    ? 'anim-arm-cheer-l'
    : isWalking
      ? 'anim-arm-l'
      : '';

  const rightArmAnim = isCheering
    ? 'anim-arm-cheer-r'
    : isOops
      ? 'anim-arm-scratch'
      : isWalking
        ? 'anim-arm-r'
        : '';

  const leftLegAnim = isWalking ? 'anim-leg-l' : '';
  const rightLegAnim = isWalking ? 'anim-leg-r' : '';

  const renderHeadgear = () => {
    switch (role.headgearType) {
      case 'nurse_cap':
        return (
          <div className="relative z-20 -mb-[3px] flex flex-col items-center">
            <div className="rbx-block-shadow flex h-4 w-9 items-center justify-center rounded-t-sm border border-slate-300 bg-white">
              <span className="text-[11px] font-black leading-none text-red-600">+</span>
            </div>
          </div>
        );
      case 'hd_visor':
        return (
          <div className="relative z-20 -mb-[3px] flex flex-col items-center">
            <div className="rbx-block-shadow flex h-4 w-9 items-center justify-center rounded-t-sm border border-sky-300 bg-white">
              <span className="text-[8px] font-black tracking-tight text-sky-700">HD</span>
            </div>
          </div>
        );
      case 'doctor_mirror':
        return (
          <div className="relative z-20 -mb-[2px] flex flex-col items-center">
            <div className="rbx-block-shadow flex h-3 w-9 items-center justify-center rounded-t-sm bg-[#0f4c81]">
              <span className="h-2.5 w-2.5 rounded-full border border-slate-300 bg-sky-200" />
            </div>
          </div>
        );
      case 'kufi':
        return (
          <div className="relative z-20 -mb-[2px]">
            <div className="rbx-block-shadow h-3.5 w-8 rounded-t-md border border-amber-700/40 bg-amber-500" />
          </div>
        );
      case 'patient_band':
        return (
          <div className="relative z-20 -mb-[2px]">
            <div className="rbx-block-shadow h-2.5 w-8 rounded-t-sm bg-amber-500" />
          </div>
        );
      default:
        return (
          <div className="relative z-20 -mb-[2px]">
            <div
              className="rbx-block-shadow h-3 w-9 rounded-t-sm border border-black/15"
              style={{ backgroundColor: role.hatColor }}
            />
          </div>
        );
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl p-1 transition-transform ${
        onClick ? 'cursor-pointer' : 'cursor-default'
      }`}
      aria-label={`${role.shortName} — ${role.fullName}`}
    >
      {/* Floating celebration sparks or alert marker */}
      {isCheering && (
        <div className="pointer-events-none absolute -top-6 flex gap-1.5" aria-hidden="true">
          <span className="anim-spark text-xs font-extrabold text-amber-500">★</span>
          <span
            className="anim-spark text-xs font-extrabold text-emerald-500"
            style={{ animationDelay: '0.25s' }}
          >
            +
          </span>
          <span
            className="anim-spark text-xs font-extrabold text-amber-500"
            style={{ animationDelay: '0.45s' }}
          >
            ★
          </span>
        </div>
      )}

      {isOops && (
        <div
          className="pointer-events-none absolute -top-6 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow"
          aria-hidden="true"
        >
          !
        </div>
      )}

      {/* Articulated Blocky Roblox Body */}
      <div
        className={`relative flex flex-col items-center ${scaleClass} ${bodyAnimClass}`}
        style={{ animationDelay }}
      >
        {renderHeadgear()}

        {/* Head */}
        <div
          className="rbx-head-block relative z-10 flex h-8 w-8 flex-col items-center justify-center rounded-[5px] border border-amber-600/50"
          style={{ backgroundColor: role.headColor }}
        >
          {/* Eyes */}
          <div className="mt-0.5 flex items-center gap-2">
            {isOops ? (
              <>
                <span className="text-[9px] font-black leading-none text-slate-900">&gt;</span>
                <span className="text-[9px] font-black leading-none text-slate-900">&lt;</span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
              </>
            )}
          </div>
          {/* Mouth expression */}
          {isCheering ? (
            <div className="mt-1 h-2 w-3.5 rounded-b-full bg-slate-900" />
          ) : isOops ? (
            <div className="mt-1 h-1.5 w-2.5 rounded-t-full border-t-2 border-slate-900" />
          ) : (
            <div className="mt-1 h-1.5 w-3 rounded-b-full border-b-2 border-slate-900" />
          )}
        </div>

        {/* Neck Stud */}
        <div className="-my-[1px] h-1 w-3.5 bg-amber-400" />

        {/* Torso + Articulated Arms */}
        <div className="relative flex items-start gap-[2px]">
          {/* Left Arm */}
          <div
            className={`rbx-block-shadow h-8 w-2.5 origin-top rounded-[3px] border border-black/15 ${leftArmAnim}`}
            style={{ backgroundColor: role.armColor, animationDelay }}
          >
            <div
              className="mt-5 h-2.5 w-full rounded-b-[2px]"
              style={{ backgroundColor: role.headColor }}
            />
          </div>

          {/* Torso */}
          <div
            className="rbx-block-shadow relative flex h-9 w-9 flex-col items-center justify-center rounded-[4px] border border-black/20"
            style={{ backgroundColor: role.torsoColor, color: role.torsoTextColor }}
          >
            {role.hasStethoscope && (
              <div
                className="pointer-events-none absolute top-0.5 h-3 w-5 rounded-b-full border-b-2 border-x-2 border-slate-900/55"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 text-[11px] font-extrabold tracking-tight leading-none">
              {role.code}
            </span>
          </div>

          {/* Right Arm */}
          <div
            className={`rbx-block-shadow h-8 w-2.5 origin-top rounded-[3px] border border-black/15 ${rightArmAnim}`}
            style={{ backgroundColor: role.armColor, animationDelay }}
          >
            <div
              className="mt-5 h-2.5 w-full rounded-b-[2px]"
              style={{ backgroundColor: role.headColor }}
            />
          </div>
        </div>

        {/* Articulated Legs */}
        <div className="mt-[1px] flex gap-[3px]">
          <div
            className={`rbx-block-shadow h-6 w-4 origin-top rounded-b-[3px] border border-black/20 ${leftLegAnim}`}
            style={{ backgroundColor: role.legColor, animationDelay }}
          />
          <div
            className={`rbx-block-shadow h-6 w-4 origin-top rounded-b-[3px] border border-black/20 ${rightLegAnim}`}
            style={{ backgroundColor: role.legColor, animationDelay }}
          />
        </div>
      </div>

      {/* Ground shadow */}
      <div
        className={`mt-1 h-2 w-10 rounded-full bg-slate-900/20 blur-[1px] ${
          isJumping ? 'anim-shadow-jump' : ''
        }`}
        aria-hidden="true"
      />

      {/* Clean Label */}
      {showLabel && (
        <span
          className={`mt-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
            selected
              ? 'bg-[#0f4c81] text-white'
              : 'bg-white/95 text-slate-800 border border-slate-200/90 group-hover:border-teal-500'
          }`}
        >
          {customLabel ?? role.shortName}
        </span>
      )}
    </button>
  );
};
