import { useState } from 'react';
import { CHARACTER_CLASSES } from '../data/gameData';
import { CharacterClass, EquipmentSlot } from '../types/game';

interface RelicIconProps {
  itemId: string;
  slot?: EquipmentSlot;
  className?: string;
}

export function RelicIcon({ itemId, className = 'w-12 h-12' }: RelicIconProps) {
  switch (itemId) {
    case 'weapon_iron_sword':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#0B1122" />
          <path d="M46 12L52 18L26 44L20 38L46 12Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <path d="M46 12L52 18L48 22L42 16L46 12Z" fill="#F8FAFC" />
          <path d="M16 34L30 48" stroke="#D4AF37" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M19 45L12 52" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="12" cy="52" r="3" fill="#D4AF37" />
        </svg>
      );
    case 'weapon_star_staff':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#120E24" />
          <path d="M14 52L40 26" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M36 22C39 14 48 12 52 16C54 20 49 28 42 29" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="45,11 51,19 45,27 39,19" fill="#A855F7" stroke="#FDE68A" strokeWidth="1.5" />
          <circle cx="45" cy="19" r="3" fill="#F3E8FF" />
        </svg>
      );
    case 'armor_mist_leather':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#0C1322" />
          <path
            d="M20 14L27 18H37L44 14L50 22L45 29V49H19V29L14 22L20 14Z"
            fill="#334155"
            stroke="#94A3B8"
            strokeWidth="1.8"
          />
          <path d="M24 22L32 28L40 22" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M21 36H43" stroke="#D4AF37" strokeWidth="2.5" />
          <rect x="29" y="34" width="6" height="4" rx="1" fill="#F5C451" />
        </svg>
      );
    case 'armor_royal_plate':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#131428" />
          <path
            d="M17 14L26 17H38L47 14L52 24L46 31V50H18V31L12 24L17 14Z"
            fill="#1E293B"
            stroke="#D4AF37"
            strokeWidth="2"
          />
          <path d="M32 20L38 28L32 38L26 28L32 20Z" fill="#8B5CF6" stroke="#FDE68A" strokeWidth="1.5" />
          <path d="M18 26L25 29M46 26L39 29" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'acc_dawn_ring':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#15121E" />
          <circle cx="32" cy="36" r="14" stroke="#D4AF37" strokeWidth="4.5" />
          <circle cx="32" cy="36" r="14" stroke="#FDE68A" strokeWidth="1" strokeDasharray="3 3" />
          <polygon points="32,14 39,21 32,27 25,21" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
        </svg>
      );
    case 'acc_arcane_amulet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#140E26" />
          <path d="M22 12C22 22 42 22 42 12" stroke="#D4AF37" strokeWidth="2" fill="none" />
          <path
            d="M32 20L46 34L32 52L18 34L32 20Z"
            fill="#4C1D95"
            stroke="#D4AF37"
            strokeWidth="2"
          />
          <polygon points="32,26 40,35 32,46 24,35" fill="#A855F7" stroke="#F5D0FE" strokeWidth="1.2" />
          <circle cx="32" cy="35" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="10" fill="#11182C" stroke="#334155" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="10" stroke="#64748B" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
  }
}

interface CharacterPortraitProps {
  heroClass: CharacterClass;
  name: string;
  className?: string;
}

export function CharacterPortrait({
  heroClass,
  name,
  className = 'w-24 h-24',
}: CharacterPortraitProps) {
  const [imgError, setImgError] = useState(false);
  const classInfo = CHARACTER_CLASSES[heroClass];

  if (imgError) {
    return (
      <div
        className={`${className} rounded-xl bg-gradient-to-br from-[#172038] to-[#0B1020] border border-[#D4AF37]/40 flex flex-col items-center justify-center text-[#D4AF37] select-none`}
        aria-label={`${name} (${classInfo.name})`}
      >
        <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
          <path
            d="M24 6L38 12V24C38 33 31 40 24 43C17 40 10 33 10 24V12L24 6Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(139,92,246,0.18)"
          />
          <path d="M24 14V34M16 22H32" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={classInfo.portraitUrl}
      alt={`${name} — ${classInfo.name}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} rounded-xl object-cover border border-[#D4AF37]/45 bg-[#0B1020] shadow-lg`}
    />
  );
}
