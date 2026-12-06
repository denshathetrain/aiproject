import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Edit3,
  Plus,
  RotateCcw,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  CHARACTER_CLASSES,
  DIFFICULTY_CONFIG,
  GUILD_SANCTUARY_IMAGE,
  SLOT_LABELS,
} from '../data/gameData';
import { useGame } from '../context/GameContext';
import { EquipmentSlot, NavTab } from '../types/game';
import { CharacterPortrait, RelicIcon } from './RelicIcon';

interface HeroHubViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenNewQuest: () => void;
  onOpenCharacterModal: () => void;
  onOpenResetModal: () => void;
}

export function HeroHubView({
  onNavigate,
  onOpenNewQuest,
  onOpenCharacterModal,
  onOpenResetModal,
}: HeroHubViewProps) {
  const {
    state,
    requiredExp,
    expProgressPct,
    equipmentBonuses,
    equippedItems,
    todayCompletedCount,
    totalQuestsCount,
    completeQuest,
  } = useGame();

  const [bannerError, setBannerError] = useState(false);
  const classInfo = CHARACTER_CLASSES[state.character.heroClass];
  const recentActivities = state.activities.slice(0, 5);
  const previewQuests = state.quests.slice(0, 6);

  const formatTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-8">
      {/* Guild Sanctuary Atmospheric Hero Banner */}
      <section className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/25 bg-[#0C1224]">
        {!bannerError ? (
          <img
            src={GUILD_SANCTUARY_IMAGE}
            alt="모험가 길드 성소"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#171230] via-[#0B1020] to-[#070A12]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#070A12]/95 via-[#090E1B]/82 to-[#070A12]/65"
          aria-hidden="true"
        />

        <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Character Profile Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <CharacterPortrait
              heroClass={state.character.heroClass}
              name={state.character.name}
              className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
            />

            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display text-sm font-bold text-[#F5C451] tabular-nums">
                  LV. {state.character.level}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-xs font-medium text-violet-300">
                  {classInfo.name} · {classInfo.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight truncate">
                  {state.character.name}
                </h1>
                <button
                  type="button"
                  onClick={onOpenCharacterModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#172038]/90 hover:bg-[#1E2A4A] border border-slate-700 text-xs font-medium text-slate-200 transition-colors shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>프로필 설정</span>
                </button>
              </div>

              {/* EXP Bar & Gold */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                <div className="w-full sm:w-64 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-violet-300 font-medium">경험치 (EXP)</span>
                    <span className="font-mono-num text-slate-200">
                      {state.character.exp} / {requiredExp} ({expProgressPct}%)
                    </span>
                  </div>
                  <div className="h-2.5 bg-[#070A12] rounded-sm overflow-hidden border border-violet-500/30">
                    <div
                      className="h-full bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#C084FC] transition-all duration-300"
                      style={{ width: `${expProgressPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#F5C451] font-mono-num text-base font-semibold">
                  <Coins className="w-4 h-4 text-[#D4AF37]" />
                  <span>{state.character.gold.toLocaleString()} GOLD</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Today's Adventure Progress & Primary Action */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-5 lg:pt-0 lg:pl-8">
            <div className="lg:text-right space-y-1">
              <div className="text-xs text-slate-400">오늘의 퀘스트 달성</div>
              <div className="font-display text-2xl font-bold text-white tabular-nums">
                {todayCompletedCount} <span className="text-slate-500 text-lg">/ {totalQuestsCount}</span>
              </div>
              <div className="text-xs text-violet-300 tabular-nums">
                장비 보너스 EXP +{equipmentBonuses.expBonusPct}% · GOLD +{equipmentBonuses.goldBonusPct}%
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenNewQuest}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>새 퀘스트 등록</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-Column RPG Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Equipped Loadout & Recent Activity */}
        <div className="lg:col-span-5 space-y-8">
          {/* Equipped Gear Summary */}
          <section className="rpg-panel rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#D4AF37]" />
                <h2 className="text-base font-bold text-white">장착 중인 장비</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F5C451] hover:text-[#FDE68A] transition-colors cursor-pointer"
              >
                <span>장비 상점</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {(['weapon', 'armor', 'accessory'] as EquipmentSlot[]).map((slot) => {
                const item = equippedItems[slot];
                return (
                  <div key={slot} className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5">
                    {item ? (
                      <RelicIcon itemId={item.id} slot={slot} className="w-11 h-11 shrink-0" />
                    ) : (
                      <div className="w-11 h-11 rounded-lg bg-[#0B1020] border border-dashed border-slate-700 flex items-center justify-center text-slate-600 shrink-0">
                        <Swords className="w-4 h-4" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-400">{SLOT_LABELS[slot]}</div>
                      {item ? (
                        <>
                          <div className="text-sm font-semibold text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-violet-300 tabular-nums">
                            {item.expBonusPct > 0 && `EXP +${item.expBonusPct}%`}
                            {item.expBonusPct > 0 && item.goldBonusPct > 0 && ' · '}
                            {item.goldBonusPct > 0 && `GOLD +${item.goldBonusPct}%`}
                          </div>
                        </>
                      ) : (
                        <div className="text-sm text-slate-500">비어 있음</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>보유 장비 {state.ownedItemIds.length} / 6개</span>
              <span className="text-violet-300 tabular-nums">
                누적 EXP {state.character.totalExp.toLocaleString()}
              </span>
            </div>
          </section>

          {/* Recent Activity Log */}
          <section className="rpg-panel rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <h2 className="text-base font-bold text-white">최근 활동 기록</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F5C451] hover:text-[#FDE68A] transition-colors cursor-pointer"
              >
                <span>전체 기록</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentActivities.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm text-slate-400">아직 완료한 퀘스트 기록이 없습니다.</p>
                <p className="text-xs text-slate-500">
                  오늘의 퀘스트를 완료해 첫 경험치와 골드를 획득하세요.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {recentActivities.map((act) => (
                  <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-100 truncate">
                        {act.questTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400 flex items-center gap-2">
                        <span>{DIFFICULTY_CONFIG[act.difficulty].label}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatTime(act.completedAt)}</span>
                      </div>
                    </div>
                    <div className="text-right font-mono-num text-xs shrink-0 space-y-0.5">
                      <div className="text-violet-300">+{act.totalExpEarned} EXP</div>
                      <div className="text-[#F5C451]">+{act.totalGoldEarned} G</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Today's Quests */}
        <section className="lg:col-span-7 rpg-panel rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white">오늘의 퀘스트</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                완료 버튼을 눌러 경험치와 골드를 즉시 획득하세요.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenResetModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1020] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>초기화</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quests')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-[#F5C451] hover:text-[#FDE68A] transition-colors cursor-pointer"
              >
                <span>전체 보기 ({totalQuestsCount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-800/80">
            {previewQuests.map((quest) => {
              const diff = DIFFICULTY_CONFIG[quest.difficulty];
              const bonusExp =
                equipmentBonuses.expBonusPct > 0
                  ? Math.max(1, Math.round((diff.exp * equipmentBonuses.expBonusPct) / 100))
                  : 0;
              const bonusGold =
                equipmentBonuses.goldBonusPct > 0
                  ? Math.max(1, Math.round((diff.gold * equipmentBonuses.goldBonusPct) / 100))
                  : 0;

              return (
                <div
                  key={quest.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h3
                        className={`text-sm sm:text-base font-semibold truncate ${
                          quest.completed ? 'text-slate-500 line-through' : 'text-white'
                        }`}
                      >
                        {quest.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">
                      {quest.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs pt-0.5">
                      <span className={`font-medium ${diff.accentColor}`}>{diff.label}</span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="font-mono-num text-violet-300">
                        EXP +{diff.exp + bonusExp}
                        {bonusExp > 0 && (
                          <span className="text-slate-400"> (기본 {diff.exp})</span>
                        )}
                      </span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="font-mono-num text-[#F5C451]">
                        GOLD +{diff.gold + bonusGold}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={quest.completed}
                    onClick={() => completeQuest(quest.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                      quest.completed
                        ? 'bg-slate-800/70 text-emerald-400/80 border border-emerald-500/20 cursor-not-allowed'
                        : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{quest.completed ? '완료됨' : '퀘스트 완료'}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {totalQuestsCount > previewQuests.length && (
            <div className="pt-2 border-t border-slate-800/80 text-center">
              <button
                type="button"
                onClick={() => onNavigate('quests')}
                className="text-xs font-medium text-slate-300 hover:text-[#F5C451] transition-colors cursor-pointer"
              >
                나머지 {totalQuestsCount - previewQuests.length}개의 퀘스트 더 보기 →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
