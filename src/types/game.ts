export type CharacterClass = 'paladin' | 'mage' | 'ranger';

export type QuestDifficulty = 'easy' | 'normal' | 'hard';

export type EquipmentSlot = 'weapon' | 'armor' | 'accessory';

export type NavTab = 'hub' | 'quests' | 'shop' | 'history';

export interface CharacterClassInfo {
  id: CharacterClass;
  name: string;
  title: string;
  lore: string;
  portraitUrl: string;
}

export interface CharacterProfile {
  name: string;
  heroClass: CharacterClass;
  level: number;
  exp: number;
  totalExp: number;
  gold: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: QuestDifficulty;
  completed: boolean;
  completedAt?: string;
  isDefault: boolean;
  createdAt: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  price: number;
  description: string;
  expBonusPct: number;
  goldBonusPct: number;
}

export type EquippedSlots = Record<EquipmentSlot, string | null>;

export interface ActivityRecord {
  id: string;
  questId: string;
  questTitle: string;
  difficulty: QuestDifficulty;
  baseExp: number;
  bonusExp: number;
  totalExpEarned: number;
  baseGold: number;
  bonusGold: number;
  totalGoldEarned: number;
  completedAt: string;
}

export interface GameState {
  character: CharacterProfile;
  quests: Quest[];
  ownedItemIds: string[];
  equipped: EquippedSlots;
  activities: ActivityRecord[];
  lastResetDate: string;
  soundEnabled: boolean;
}

export interface RewardFeedback {
  id: string;
  questTitle: string;
  totalExp: number;
  bonusExp: number;
  totalGold: number;
  bonusGold: number;
}

export interface LevelUpEvent {
  previousLevel: number;
  newLevel: number;
}
