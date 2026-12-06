import { Award, CheckCircle2, Coins, ScrollText, Sparkles } from 'lucide-react';
import { DIFFICULTY_CONFIG, getRequiredExp } from '../data/gameData';
import { useGame } from '../context/GameContext';

export function ActivityLogView() {
  const { state, requiredExp } = useGame();

  const formatDateTime = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const statCards = [
    {
      label: '현재 레벨',
      value: `LV. ${state.character.level}`,
      sub: `다음 레벨까지 ${Math.max(0, requiredExp - state.character.exp)} EXP`,
      icon: Award,
      accent: 'text-[#F5C451]',
    },
    {
      label: '누적 경험치',
      value: `${state.character.totalExp.toLocaleString()} EXP`,
      sub: `현재 레벨 요구치 ${getRequiredExp(state.character.level)} EXP`,
      icon: Sparkles,
      accent: 'text-violet-300',
    },
    {
      label: '보유 골드',
      value: `${state.character.gold.toLocaleString()} G`,
      sub: `보유 장비 ${state.ownedItemIds.length} / 6개`,
      icon: Coins,
      accent: 'text-[#F5C451]',
    },
    {
      label: '누적 퀘스트 완료 수',
      value: `${state.activities.length.toLocaleString()}회`,
      sub: '일일 초기화와 무관하게 누적 집계',
      icon: CheckCircle2,
      accent: 'text-emerald-300',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">모험가 활동 기록</h1>
        <p className="text-sm text-slate-400 mt-1">
          지금까지 달성한 현실 퀘스트 통계와 성장 발자취를 확인합니다.
        </p>
      </div>

      {/* 4 Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="핵심 성장 통계">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rpg-panel rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{card.label}</span>
                <Icon className={`w-4 h-4 ${card.accent}`} />
              </div>
              <div className={`font-display text-2xl font-bold tabular-nums ${card.accent}`}>
                {card.value}
              </div>
              <div className="text-xs text-slate-500 tabular-nums">{card.sub}</div>
            </div>
          );
        })}
      </section>

      {/* Recent Completed Quests List */}
      <section className="rpg-panel rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ScrollText className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-white">최근 완료한 퀘스트 목록</h2>
          </div>
          <span className="text-xs text-slate-400 tabular-nums">
            총 {state.activities.length}건 기록됨
          </span>
        </div>

        {state.activities.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <p className="text-base font-medium text-slate-300">
              아직 완료된 활동 기록이 없습니다.
            </p>
            <p className="text-sm text-slate-500">
              퀘스트를 완료하면 이 연대기에 보람찬 성장 기록이 쌓입니다.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {state.activities.map((record) => {
              const diff = DIFFICULTY_CONFIG[record.difficulty];
              return (
                <div
                  key={record.id}
                  className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-semibold text-white truncate">
                      {record.questTitle}
                    </div>
                    <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
                      <span className={diff.accentColor}>{diff.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDateTime(record.completedAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 font-mono-num text-xs shrink-0">
                    <span className="text-violet-300">
                      +{record.totalExpEarned} EXP
                      {record.bonusExp > 0 && (
                        <span className="text-slate-400"> (+{record.bonusExp})</span>
                      )}
                    </span>
                    <span className="text-slate-700" aria-hidden="true">|</span>
                    <span className="text-[#F5C451]">
                      +{record.totalGoldEarned} GOLD
                      {record.bonusGold > 0 && (
                        <span className="text-slate-400"> (+{record.bonusGold})</span>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
