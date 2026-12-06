import { useMemo, useState } from 'react';
import { CheckCircle2, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { DIFFICULTY_CONFIG } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { QuestDifficulty } from '../types/game';

interface QuestBoardViewProps {
  onOpenNewQuest: () => void;
  onOpenResetModal: () => void;
}

type StatusFilter = 'all' | 'active' | 'completed';
type DifficultyFilter = 'all' | QuestDifficulty;

export function QuestBoardView({ onOpenNewQuest, onOpenResetModal }: QuestBoardViewProps) {
  const { state, equipmentBonuses, todayCompletedCount, totalQuestsCount, completeQuest, deleteQuest } =
    useGame();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all');

  const filteredQuests = useMemo(() => {
    return state.quests.filter((q) => {
      if (statusFilter === 'active' && q.completed) return false;
      if (statusFilter === 'completed' && !q.completed) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      return true;
    });
  }, [state.quests, statusFilter, diffFilter]);

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">모험가 퀘스트 게시판</h1>
          <p className="text-sm text-slate-400 mt-1 tabular-nums">
            오늘 완료한 퀘스트 {todayCompletedCount} / {totalQuestsCount}개 · 매일 자정이 지나면 일일 퀘스트가 자동으로 초기화됩니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResetModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#11182C] hover:bg-[#172038] border border-slate-700 text-xs sm:text-sm font-medium text-slate-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-slate-400" />
            <span>오늘의 퀘스트 초기화</span>
          </button>

          <button
            type="button"
            onClick={onOpenNewQuest}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>새 퀘스트 등록</span>
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        {/* Status segmented tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1020] border border-slate-800">
          {(
            [
              { id: 'all', label: '전체' },
              { id: 'active', label: '진행 중' },
              { id: 'completed', label: '완료됨' },
            ] as { id: StatusFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#1A2442] text-[#F5C451]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Difficulty segmented tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1020] border border-slate-800">
          {(
            [
              { id: 'all', label: '모든 난이도' },
              { id: 'easy', label: '쉬움' },
              { id: 'normal', label: '보통' },
              { id: 'hard', label: '어려움' },
            ] as { id: DifficultyFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDiffFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                diffFilter === tab.id
                  ? 'bg-[#1A2442] text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quest List */}
      {filteredQuests.length === 0 ? (
        <div className="rpg-panel rounded-xl py-14 px-6 text-center space-y-3">
          <p className="text-base font-medium text-slate-300">
            해당 조건에 맞는 퀘스트가 없습니다.
          </p>
          <p className="text-sm text-slate-500">
            필터를 변경하거나 새로운 모험 퀘스트를 직접 등록해 보세요.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenNewQuest}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>새 퀘스트 추가</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuests.map((quest) => {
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
              <article
                key={quest.id}
                className={`rounded-xl p-5 border transition-colors flex flex-col justify-between gap-5 ${
                  quest.completed
                    ? 'bg-[#0C1120] border-slate-800/70'
                    : 'bg-[#11182C] border-slate-800 hover:border-[#D4AF37]/35'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <span className={`font-semibold ${diff.accentColor}`}>
                          {diff.label}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">·</span>
                        <span className="text-slate-400">
                          {quest.isDefault ? '기본 일일 퀘스트' : '사용자 등록 퀘스트'}
                        </span>
                      </div>
                      <h2
                        className={`text-base font-bold ${
                          quest.completed ? 'text-slate-500 line-through' : 'text-white'
                        }`}
                      >
                        {quest.title}
                      </h2>
                    </div>

                    {!quest.isDefault && (
                      <button
                        type="button"
                        onClick={() => deleteQuest(quest.id)}
                        title="퀘스트 삭제"
                        aria-label={`${quest.title} 삭제`}
                        className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {quest.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <div className="font-mono-num text-xs flex items-center gap-2.5">
                    <span className="text-violet-300">
                      EXP +{diff.exp + bonusExp}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="text-[#F5C451]">
                      GOLD +{diff.gold + bonusGold}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={quest.completed}
                    onClick={() => completeQuest(quest.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
                      quest.completed
                        ? 'bg-slate-800/70 text-emerald-400/80 border border-emerald-500/20 cursor-not-allowed'
                        : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{quest.completed ? '완료됨' : '완료하기'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
