import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createInitialState,
  DIFFICULTY_CONFIG,
  getRequiredExp,
  getTodayDateString,
  SHOP_EQUIPMENT,
  STORAGE_KEY,
} from '../data/gameData';
import {
  ActivityRecord,
  CharacterClass,
  EquipmentItem,
  EquipmentSlot,
  GameState,
  LevelUpEvent,
  Quest,
  QuestDifficulty,
  RewardFeedback,
} from '../types/game';
import {
  playEquipSound,
  playLevelUpSound,
  playPurchaseSound,
  playQuestCompleteSound,
} from '../utils/sound';

interface EquipmentBonuses {
  expBonusPct: number;
  goldBonusPct: number;
}

interface ActionResult {
  ok: boolean;
  message?: string;
}

interface GameContextValue {
  state: GameState;
  requiredExp: number;
  expProgressPct: number;
  equipmentBonuses: EquipmentBonuses;
  equippedItems: Record<EquipmentSlot, EquipmentItem | null>;
  todayCompletedCount: number;
  totalQuestsCount: number;
  rewardFeedback: RewardFeedback | null;
  levelUpEvent: LevelUpEvent | null;
  updateCharacter: (name: string, heroClass: CharacterClass) => void;
  addQuest: (title: string, description: string, difficulty: QuestDifficulty) => ActionResult;
  deleteQuest: (questId: string) => void;
  completeQuest: (questId: string) => ActionResult;
  resetDailyQuests: () => void;
  buyItem: (itemId: string) => ActionResult;
  toggleEquip: (itemId: string) => ActionResult;
  unequipSlot: (slot: EquipmentSlot) => void;
  dismissRewardFeedback: () => void;
  dismissLevelUp: () => void;
  toggleSound: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

function loadSavedState(): GameState {
  const fallback = createInitialState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const today = getTodayDateString();
    const shouldDailyReset = parsed.lastResetDate !== today;

    const quests: Quest[] = Array.isArray(parsed.quests) && parsed.quests.length > 0
      ? parsed.quests.map((q) => ({
          ...q,
          completed: shouldDailyReset ? false : Boolean(q.completed),
          completedAt: shouldDailyReset ? undefined : q.completedAt,
        }))
      : fallback.quests;

    return {
      character: {
        name: parsed.character?.name?.trim() || fallback.character.name,
        heroClass:
          parsed.character?.heroClass === 'paladin' ||
          parsed.character?.heroClass === 'mage' ||
          parsed.character?.heroClass === 'ranger'
            ? parsed.character.heroClass
            : fallback.character.heroClass,
        level: Math.max(1, Number(parsed.character?.level) || 1),
        exp: Math.max(0, Number(parsed.character?.exp) || 0),
        totalExp: Math.max(0, Number(parsed.character?.totalExp) || 0),
        gold: Math.max(0, Number(parsed.character?.gold) || 0),
      },
      quests,
      ownedItemIds: Array.isArray(parsed.ownedItemIds) ? parsed.ownedItemIds : [],
      equipped: {
        weapon: parsed.equipped?.weapon ?? null,
        armor: parsed.equipped?.armor ?? null,
        accessory: parsed.equipped?.accessory ?? null,
      },
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      lastResetDate: today,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return fallback;
  }
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(() => loadSavedState());
  const [rewardFeedback, setRewardFeedback] = useState<RewardFeedback | null>(null);
  const [levelUpEvent, setLevelUpEvent] = useState<LevelUpEvent | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Automatic daily quest reset check when date rolls over
  useEffect(() => {
    const checkDateReset = () => {
      const today = getTodayDateString();
      setState((prev) => {
        if (prev.lastResetDate === today) return prev;
        return {
          ...prev,
          lastResetDate: today,
          quests: prev.quests.map((q) => ({
            ...q,
            completed: false,
            completedAt: undefined,
          })),
        };
      });
    };

    const interval = window.setInterval(checkDateReset, 60_000);
    window.addEventListener('focus', checkDateReset);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', checkDateReset);
    };
  }, []);

  // Auto-dismiss reward toast
  useEffect(() => {
    if (!rewardFeedback) return;
    const timer = window.setTimeout(() => {
      setRewardFeedback(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [rewardFeedback]);

  const equippedItems = useMemo<Record<EquipmentSlot, EquipmentItem | null>>(() => {
    const findItem = (id: string | null) =>
      id ? SHOP_EQUIPMENT.find((item) => item.id === id) ?? null : null;

    return {
      weapon: findItem(state.equipped.weapon),
      armor: findItem(state.equipped.armor),
      accessory: findItem(state.equipped.accessory),
    };
  }, [state.equipped]);

  const equipmentBonuses = useMemo<EquipmentBonuses>(() => {
    const active = [equippedItems.weapon, equippedItems.armor, equippedItems.accessory];
    return active.reduce(
      (acc, item) => {
        if (!item) return acc;
        return {
          expBonusPct: acc.expBonusPct + item.expBonusPct,
          goldBonusPct: acc.goldBonusPct + item.goldBonusPct,
        };
      },
      { expBonusPct: 0, goldBonusPct: 0 }
    );
  }, [equippedItems]);

  const requiredExp = getRequiredExp(state.character.level);
  const expProgressPct = Math.min(100, Math.round((state.character.exp / requiredExp) * 100));
  const todayCompletedCount = state.quests.filter((q) => q.completed).length;
  const totalQuestsCount = state.quests.length;

  const updateCharacter = useCallback((name: string, heroClass: CharacterClass) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    setState((prev) => ({
      ...prev,
      character: {
        ...prev.character,
        name: cleanName.slice(0, 16),
        heroClass,
      },
    }));
  }, []);

  const addQuest = useCallback(
    (title: string, description: string, difficulty: QuestDifficulty): ActionResult => {
      const cleanTitle = title.trim();
      const cleanDesc = description.trim();
      if (!cleanTitle) {
        return { ok: false, message: '퀘스트 이름을 입력해 주세요.' };
      }

      const newQuest: Quest = {
        id: `quest_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: cleanTitle.slice(0, 48),
        description:
          cleanDesc.slice(0, 140) || '현실의 목표를 완수하고 모험가의 역량을 증명합니다.',
        difficulty,
        completed: false,
        isDefault: false,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        quests: [newQuest, ...prev.quests],
      }));

      return { ok: true };
    },
    []
  );

  const deleteQuest = useCallback((questId: string) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q.id !== questId),
    }));
  }, []);

  const completeQuest = useCallback(
    (questId: string): ActionResult => {
      const targetQuest = state.quests.find((q) => q.id === questId);
      if (!targetQuest) {
        return { ok: false, message: '퀘스트를 찾을 수 없습니다.' };
      }
      if (targetQuest.completed) {
        return { ok: false, message: '이미 완료한 퀘스트는 중복 보상을 받을 수 없습니다.' };
      }

      const base = DIFFICULTY_CONFIG[targetQuest.difficulty];
      const bonusExp =
        equipmentBonuses.expBonusPct > 0
          ? Math.max(1, Math.round((base.exp * equipmentBonuses.expBonusPct) / 100))
          : 0;
      const bonusGold =
        equipmentBonuses.goldBonusPct > 0
          ? Math.max(1, Math.round((base.gold * equipmentBonuses.goldBonusPct) / 100))
          : 0;

      const totalExpEarned = base.exp + bonusExp;
      const totalGoldEarned = base.gold + bonusGold;
      const nowIso = new Date().toISOString();

      let nextLevel = state.character.level;
      let nextExp = state.character.exp + totalExpEarned;
      const previousLevel = state.character.level;

      while (nextExp >= getRequiredExp(nextLevel)) {
        nextExp -= getRequiredExp(nextLevel);
        nextLevel += 1;
      }

      const newActivity: ActivityRecord = {
        id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        questId: targetQuest.id,
        questTitle: targetQuest.title,
        difficulty: targetQuest.difficulty,
        baseExp: base.exp,
        bonusExp,
        totalExpEarned,
        baseGold: base.gold,
        bonusGold,
        totalGoldEarned,
        completedAt: nowIso,
      };

      setState((prev) => {
        const currentTarget = prev.quests.find((q) => q.id === questId);
        if (!currentTarget || currentTarget.completed) return prev;

        return {
          ...prev,
          character: {
            ...prev.character,
            level: nextLevel,
            exp: nextExp,
            totalExp: prev.character.totalExp + totalExpEarned,
            gold: prev.character.gold + totalGoldEarned,
          },
          quests: prev.quests.map((q) =>
            q.id === questId ? { ...q, completed: true, completedAt: nowIso } : q
          ),
          activities: [newActivity, ...prev.activities].slice(0, 100),
        };
      });

      setRewardFeedback({
        id: newActivity.id,
        questTitle: targetQuest.title,
        totalExp: totalExpEarned,
        bonusExp,
        totalGold: totalGoldEarned,
        bonusGold,
      });

      if (nextLevel > previousLevel) {
        setLevelUpEvent({ previousLevel, newLevel: nextLevel });
        playLevelUpSound(state.soundEnabled);
      } else {
        playQuestCompleteSound(state.soundEnabled);
      }

      return { ok: true };
    },
    [state.quests, state.character, state.soundEnabled, equipmentBonuses]
  );

  const resetDailyQuests = useCallback(() => {
    const today = getTodayDateString();
    setState((prev) => ({
      ...prev,
      lastResetDate: today,
      quests: prev.quests.map((q) => ({
        ...q,
        completed: false,
        completedAt: undefined,
      })),
    }));
  }, []);

  const buyItem = useCallback(
    (itemId: string): ActionResult => {
      const item = SHOP_EQUIPMENT.find((i) => i.id === itemId);
      if (!item) {
        return { ok: false, message: '존재하지 않는 장비입니다.' };
      }
      if (state.ownedItemIds.includes(itemId)) {
        return { ok: false, message: '이미 보유 중인 장비입니다.' };
      }
      if (state.character.gold < item.price) {
        return {
          ok: false,
          message: `골드가 부족합니다. (${item.price - state.character.gold} G 더 필요)`,
        };
      }

      setState((prev) => {
        if (prev.ownedItemIds.includes(itemId) || prev.character.gold < item.price) {
          return prev;
        }
        return {
          ...prev,
          character: {
            ...prev.character,
            gold: prev.character.gold - item.price,
          },
          ownedItemIds: [...prev.ownedItemIds, itemId],
        };
      });

      playPurchaseSound(state.soundEnabled);
      return { ok: true, message: `${item.name}을(를) 구매했습니다.` };
    },
    [state.ownedItemIds, state.character.gold, state.soundEnabled]
  );

  const toggleEquip = useCallback(
    (itemId: string): ActionResult => {
      const item = SHOP_EQUIPMENT.find((i) => i.id === itemId);
      if (!item) {
        return { ok: false, message: '장비를 찾을 수 없습니다.' };
      }
      if (!state.ownedItemIds.includes(itemId)) {
        return { ok: false, message: '먼저 상점에서 구매해야 장착할 수 있습니다.' };
      }

      const isCurrentlyEquipped = state.equipped[item.slot] === itemId;
      setState((prev) => ({
        ...prev,
        equipped: {
          ...prev.equipped,
          [item.slot]: isCurrentlyEquipped ? null : itemId,
        },
      }));

      playEquipSound(state.soundEnabled);
      return {
        ok: true,
        message: isCurrentlyEquipped
          ? `${item.name} 장착을 해제했습니다.`
          : `${item.name}을(를) 장착했습니다.`,
      };
    },
    [state.ownedItemIds, state.equipped, state.soundEnabled]
  );

  const unequipSlot = useCallback(
    (slot: EquipmentSlot) => {
      setState((prev) => ({
        ...prev,
        equipped: {
          ...prev.equipped,
          [slot]: null,
        },
      }));
      playEquipSound(state.soundEnabled);
    },
    [state.soundEnabled]
  );

  const dismissRewardFeedback = useCallback(() => setRewardFeedback(null), []);
  const dismissLevelUp = useCallback(() => setLevelUpEvent(null), []);
  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  return (
    <GameContext.Provider
      value={{
        state,
        requiredExp,
        expProgressPct,
        equipmentBonuses,
        equippedItems,
        todayCompletedCount,
        totalQuestsCount,
        rewardFeedback,
        levelUpEvent,
        updateCharacter,
        addQuest,
        deleteQuest,
        completeQuest,
        resetDailyQuests,
        buyItem,
        toggleEquip,
        unequipSlot,
        dismissRewardFeedback,
        dismissLevelUp,
        toggleSound,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
