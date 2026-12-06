import { Plus, Volume2, VolumeX, Coins, Sparkles } from 'lucide-react';
import { CHARACTER_CLASSES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { NavTab } from '../types/game';

interface TopNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenNewQuest: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'hub', label: '모험 본부' },
  { id: 'quests', label: '퀘스트' },
  { id: 'shop', label: '장비 상점' },
  { id: 'history', label: '활동 기록' },
];

export function TopNav({ activeTab, onSelectTab, onOpenNewQuest }: TopNavProps) {
  const { state, requiredExp, expProgressPct, equipmentBonuses, toggleSound } = useGame();
  const classInfo = CHARACTER_CLASSES[state.character.heroClass];

  return (
    <div className="sticky top-0 z-30 bg-[#070A12]/92 backdrop-blur-md border-b border-[#D4AF37]/20">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('hub')}
          className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#F5C451] hover:text-[#FDE68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          LIFE QUEST
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="주 메뉴">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'text-[#F5C451]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-px h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenNewQuest}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
          >
            <Plus className="w-4 h-4" />
            <span>새 퀘스트</span>
          </button>
        </div>
      </header>

      {/* Persistent Hero HUD Bar (always shows Level, EXP bar, and Gold across every view) */}
      <div className="border-t border-slate-800/80 bg-[#0B1020]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display font-bold text-[#F5C451] tabular-nums whitespace-nowrap">
              LV. {state.character.level}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="font-medium text-slate-200 truncate max-w-[130px] sm:max-w-none">
              {state.character.name}
            </span>
            <span className="hidden sm:inline text-slate-500">
              {classInfo.name}
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-1 justify-end min-w-[210px]">
            {/* EXP meter */}
            <div className="flex items-center gap-2.5 flex-1 max-w-[230px]">
              <span className="font-display text-[11px] font-semibold text-violet-300 shrink-0">
                EXP
              </span>
              <div className="flex-1 h-2 bg-[#161F38] rounded-sm overflow-hidden border border-violet-500/20">
                <div
                  className="h-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] transition-all duration-300"
                  style={{ width: `${expProgressPct}%` }}
                />
              </div>
              <span className="font-mono-num text-[11px] text-slate-300 whitespace-nowrap shrink-0">
                {state.character.exp}/{requiredExp}
              </span>
            </div>

            {/* Gold counter */}
            <div className="flex items-center gap-1.5 text-[#F5C451] font-mono-num font-semibold whitespace-nowrap shrink-0">
              <Coins className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{state.character.gold.toLocaleString()} G</span>
            </div>

            {/* Active gear bonus indicator if any */}
            {(equipmentBonuses.expBonusPct > 0 || equipmentBonuses.goldBonusPct > 0) && (
              <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-violet-300 whitespace-nowrap shrink-0">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span className="tabular-nums">
                  보너스 EXP +{equipmentBonuses.expBonusPct}% · GOLD +{equipmentBonuses.goldBonusPct}%
                </span>
              </div>
            )}

            {/* Sound toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={state.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              aria-label={state.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 transition-colors cursor-pointer shrink-0"
            >
              {state.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile tab strip */}
      <nav
        className="md:hidden border-t border-slate-800/70 bg-[#080C17] grid grid-cols-4"
        aria-label="모바일 메뉴"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-2.5 text-xs font-medium text-center transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'text-[#F5C451] border-b-2 border-[#D4AF37] bg-[#11182C]/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
