import React, { useState } from 'react';
import { Award, Check, Coins, RotateCcw, Sparkles, X } from 'lucide-react';
import { CHARACTER_CLASSES, DIFFICULTY_CONFIG, getRequiredExp } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { CharacterClass, QuestDifficulty } from '../types/game';
import { CharacterPortrait } from './RelicIcon';

interface NewQuestModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewQuestModal({ open, onClose }: NewQuestModalProps) {
  const { addQuest } = useGame();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('normal');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addQuest(title, description, difficulty);
    if (!res.ok) {
      setError(res.message || '입력을 확인해 주세요.');
      return;
    }
    setTitle('');
    setDescription('');
    setDifficulty('normal');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-quest-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#11182C] border border-[#D4AF37]/30 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 id="new-quest-title" className="text-lg font-bold text-[#F5C451]">
            새 퀘스트 등록
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label htmlFor="quest-name-input" className="block text-sm font-medium text-slate-200 mb-2">
              퀘스트 이름
            </label>
            <input
              id="quest-name-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="예: 영단어 30개 암기하기"
              maxLength={48}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1B] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#D4AF37]"
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="quest-desc-input" className="block text-sm font-medium text-slate-200 mb-2">
              퀘스트 설명
            </label>
            <textarea
              id="quest-desc-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="수행 조건이나 구체적인 목표를 적어주세요."
              rows={3}
              maxLength={140}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1B] border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#D4AF37] resize-none"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-200 mb-2">
              난이도 및 기본 보상
            </span>
            <div className="grid grid-cols-3 gap-3">
              {(['easy', 'normal', 'hard'] as QuestDifficulty[]).map((level) => {
                const cfg = DIFFICULTY_CONFIG[level];
                const selected = difficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1A2442] border-[#D4AF37] text-white'
                        : 'bg-[#0B1020] border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className={`text-sm font-semibold ${cfg.accentColor}`}>
                      {cfg.label}
                    </div>
                    <div className="mt-1 text-xs text-slate-400 font-mono-num">
                      EXP +{cfg.exp}
                    </div>
                    <div className="text-xs text-[#F5C451] font-mono-num">
                      GOLD +{cfg.gold}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] text-sm font-semibold transition-colors cursor-pointer"
            >
              등록하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface CharacterModalProps {
  open: boolean;
  onClose: () => void;
}

export function CharacterModal({ open, onClose }: CharacterModalProps) {
  const { state, updateCharacter } = useGame();
  const [name, setName] = useState(state.character.name);
  const [heroClass, setHeroClass] = useState<CharacterClass>(state.character.heroClass);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateCharacter(name, heroClass);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="char-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl bg-[#11182C] border border-[#D4AF37]/30 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 id="char-modal-title" className="text-lg font-bold text-[#F5C451]">
            모험가 프로필 설정
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-6">
          <div>
            <label htmlFor="hero-name-input" className="block text-sm font-medium text-slate-200 mb-2">
              모험가 이름
            </label>
            <input
              id="hero-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={16}
              placeholder="캐릭터 이름을 입력하세요"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#090E1B] border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-200 mb-3">
              클래스 선택
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['paladin', 'mage', 'ranger'] as CharacterClass[]).map((clsKey) => {
                const info = CHARACTER_CLASSES[clsKey];
                const selected = heroClass === clsKey;
                return (
                  <button
                    key={clsKey}
                    type="button"
                    onClick={() => setHeroClass(clsKey)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-3 ${
                      selected
                        ? 'bg-[#192340] border-[#D4AF37] ring-1 ring-[#D4AF37]/40'
                        : 'bg-[#0B1020] border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CharacterPortrait heroClass={clsKey} name={name || '모험가'} className="w-14 h-14 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          <span>{info.name}</span>
                          {selected && <Check className="w-3.5 h-3.5 text-[#F5C451]" />}
                        </div>
                        <div className="text-xs text-violet-300 truncate">{info.title}</div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {info.lore}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-5 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] disabled:opacity-40 text-[#070A12] text-sm font-semibold transition-colors cursor-pointer"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ConfirmResetModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmResetModal({ open, onClose, onConfirm }: ConfirmResetModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="w-full max-w-md rounded-xl bg-[#11182C] border border-[#D4AF37]/30 shadow-2xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1A2442] border border-[#D4AF37]/30 flex items-center justify-center text-[#F5C451]">
            <RotateCcw className="w-5 h-5" />
          </div>
          <h2 id="reset-modal-title" className="text-base font-bold text-white">
            오늘의 퀘스트를 초기화할까요?
          </h2>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          완료된 모든 퀘스트가 다시 수행 가능한 상태로 돌아갑니다. 현재 레벨, 경험치, 골드, 보유 장비 및 과거 활동 기록은 그대로 유지됩니다.
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            취소
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            초기화 실행
          </button>
        </div>
      </div>
    </div>
  );
}

export function LevelUpOverlay() {
  const { levelUpEvent, dismissLevelUp, state } = useGame();
  if (!levelUpEvent) return null;

  const nextTarget = getRequiredExp(levelUpEvent.newLevel);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#172038] to-[#0D1326] border border-[#D4AF37]/60 shadow-[0_0_50px_rgba(212,175,55,0.22)] p-8 text-center space-y-5">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/50 flex items-center justify-center text-[#F5C451]">
          <Award className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <p className="font-display text-xs tracking-[0.2em] text-[#F5C451] uppercase">
            Level Up
          </p>
          <h2 id="levelup-title" className="text-2xl font-bold text-white">
            레벨이 상승했습니다!
          </h2>
          <p className="text-sm text-slate-300">
            {state.character.name}의 꾸준한 모험이 새로운 경지에 도달했습니다.
          </p>
        </div>

        <div className="py-4 px-5 rounded-xl bg-[#090E1B] border border-slate-800 flex items-center justify-center gap-5">
          <span className="font-display text-xl text-slate-400 tabular-nums">
            LV. {levelUpEvent.previousLevel}
          </span>
          <span className="text-[#D4AF37] font-bold">→</span>
          <span className="font-display text-3xl font-bold text-[#F5C451] tabular-nums">
            LV. {levelUpEvent.newLevel}
          </span>
        </div>

        <p className="text-xs text-violet-300 tabular-nums">
          다음 레벨(LV. {levelUpEvent.newLevel + 1})까지 필요 경험치: {nextTarget} EXP
        </p>

        <button
          type="button"
          onClick={dismissLevelUp}
          className="w-full py-3 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] font-semibold text-sm transition-colors cursor-pointer"
        >
          모험 계속하기
        </button>
      </div>
    </div>
  );
}

export function RewardToast() {
  const { rewardFeedback, dismissRewardFeedback } = useGame();
  if (!rewardFeedback) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-40 max-w-sm w-[calc(100%-2.5rem)] rounded-xl bg-[#131B33] border border-[#D4AF37]/50 shadow-2xl p-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#F5C451] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>퀘스트 완료 보상 지급</span>
          </div>
          <p className="text-sm font-medium text-white truncate max-w-[260px]">
            {rewardFeedback.questTitle}
          </p>
          <div className="flex items-center gap-3 text-xs font-mono-num pt-1">
            <span className="text-violet-300">
              +{rewardFeedback.totalExp} EXP
              {rewardFeedback.bonusExp > 0 && ` (장비 +${rewardFeedback.bonusExp})`}
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#F5C451]">
              <Coins className="w-3 h-3" />
              +{rewardFeedback.totalGold} G
              {rewardFeedback.bonusGold > 0 && ` (+${rewardFeedback.bonusGold})`}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={dismissRewardFeedback}
          aria-label="알림 닫기"
          className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
