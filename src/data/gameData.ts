import {
  CharacterClass,
  CharacterClassInfo,
  EquipmentItem,
  EquipmentSlot,
  GameState,
  Quest,
  QuestDifficulty,
} from '../types/game';

export const STORAGE_KEY = 'life_quest_rpg_save_v1';

export const GUILD_SANCTUARY_IMAGE =
  '/src/assets/images/guild_sanctuary_banner_1796186039340.jpg';

export const CHARACTER_CLASSES: Record<CharacterClass, CharacterClassInfo> = {
  paladin: {
    id: 'paladin',
    name: '수호 기사',
    title: '여명 기사단의 맹세자',
    lore: '흔들리지 않는 규율과 강인한 의지로 일상의 시련을 돌파하는 전열의 수호자입니다.',
    portraitUrl: '/src/assets/images/hero_paladin_1796186038179.jpg',
  },
  mage: {
    id: 'mage',
    name: '비전 마도사',
    title: '성좌 도서관의 탐구자',
    lore: '깊은 사색과 지식의 축적을 마력으로 승화시켜 내면의 성장을 이끄는 비전 술사입니다.',
    portraitUrl: '/src/assets/images/hero_mage_1796186037625.jpg',
  },
  ranger: {
    id: 'ranger',
    name: '그림자 추적자',
    title: '월광 숲의 정찰자',
    lore: '날카로운 집중력과 민첩한 실행력으로 목표를 끝까지 추적해 완수하는 사냥꾼입니다.',
    portraitUrl: '/src/assets/images/hero_ranger_1796186037682.jpg',
  },
};

export const DIFFICULTY_CONFIG: Record<
  QuestDifficulty,
  {
    label: string;
    exp: number;
    gold: number;
    accentColor: string;
    borderTint: string;
  }
> = {
  easy: {
    label: '쉬움',
    exp: 10,
    gold: 5,
    accentColor: 'text-emerald-300',
    borderTint: 'border-emerald-400/25',
  },
  normal: {
    label: '보통',
    exp: 20,
    gold: 10,
    accentColor: 'text-violet-300',
    borderTint: 'border-violet-400/30',
  },
  hard: {
    label: '어려움',
    exp: 40,
    gold: 20,
    accentColor: 'text-amber-300',
    borderTint: 'border-amber-400/35',
  },
};

export const SLOT_LABELS: Record<EquipmentSlot, string> = {
  weapon: '무기',
  armor: '방어구',
  accessory: '액세서리',
};

export const DEFAULT_QUESTS: Omit<Quest, 'completed' | 'completedAt' | 'createdAt'>[] = [
  {
    id: 'quest_study_30',
    title: '30분 공부하기',
    description: '전공 서적이나 자격증, 어학 공부를 30분 동안 집중해서 진행합니다.',
    difficulty: 'normal',
    isDefault: true,
  },
  {
    id: 'quest_workout_20',
    title: '20분 운동하기',
    description: '스트레칭, 근력 운동 또는 유산소 운동으로 체력을 단련합니다.',
    difficulty: 'hard',
    isDefault: true,
  },
  {
    id: 'quest_read_10',
    title: '책 10페이지 읽기',
    description: '마음을 살찌우는 독서를 하루 10페이지 이상 꾸준히 이어갑니다.',
    difficulty: 'normal',
    isDefault: true,
  },
  {
    id: 'quest_clean_room',
    title: '방 청소하기',
    description: '책상과 생활 공간을 정돈해 집중할 수 있는 환경을 만듭니다.',
    difficulty: 'normal',
    isDefault: true,
  },
  {
    id: 'quest_drink_water',
    title: '물 5잔 마시기',
    description: '맑은 정신과 활력을 위해 하루 동안 물 5잔을 채워 마십니다.',
    difficulty: 'easy',
    isDefault: true,
  },
];

export const SHOP_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'weapon_iron_sword',
    name: '수습 기사의 철검',
    slot: 'weapon',
    price: 80,
    description: '견습 모험가에게 수여되는 단단한 강철 검. 퀘스트 수행 시 얻는 숙련도가 높아집니다.',
    expBonusPct: 15,
    goldBonusPct: 0,
  },
  {
    id: 'weapon_star_staff',
    name: '별빛 마력 지팡이',
    slot: 'weapon',
    price: 180,
    description: '자수정 결정을 품은 비전의 지팡이. 경험치와 길드 현상금을 크게 끌어올립니다.',
    expBonusPct: 30,
    goldBonusPct: 10,
  },
  {
    id: 'armor_mist_leather',
    name: '밤안개 가죽 갑옷',
    slot: 'armor',
    price: 70,
    description: '가볍고 질긴 야간 정찰용 흉갑. 임무 완료 시 추가 전리품 골드를 확보합니다.',
    expBonusPct: 0,
    goldBonusPct: 15,
  },
  {
    id: 'armor_royal_plate',
    name: '왕실 수호자의 흉갑',
    slot: 'armor',
    price: 200,
    description: '황금 문양이 새겨진 고위 기사의 판금 갑옷. 모든 보상의 품격을 격상시킵니다.',
    expBonusPct: 15,
    goldBonusPct: 30,
  },
  {
    id: 'acc_dawn_ring',
    name: '여명의 청동 반지',
    slot: 'accessory',
    price: 60,
    description: '첫 모험의 기억을 담은 고대 반지. 균형 잡힌 경험치와 골드 보너스를 부여합니다.',
    expBonusPct: 10,
    goldBonusPct: 10,
  },
  {
    id: 'acc_arcane_amulet',
    name: '아르카나 영혼 부적',
    slot: 'accessory',
    price: 220,
    description: '보랏빛 성좌의 기운이 깃든 최상급 부적. 퀘스트 성장 속도를 극대화합니다.',
    expBonusPct: 25,
    goldBonusPct: 25,
  },
];

export function getRequiredExp(level: number): number {
  return 50 + Math.max(0, level - 1) * 35;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createInitialState(): GameState {
  const today = getTodayDateString();
  const nowIso = new Date().toISOString();
  return {
    character: {
      name: '아르덴',
      heroClass: 'paladin',
      level: 1,
      exp: 0,
      totalExp: 0,
      gold: 0,
    },
    quests: DEFAULT_QUESTS.map((q) => ({
      ...q,
      completed: false,
      createdAt: nowIso,
    })),
    ownedItemIds: [],
    equipped: {
      weapon: null,
      armor: null,
      accessory: null,
    },
    activities: [],
    lastResetDate: today,
    soundEnabled: true,
  };
}
