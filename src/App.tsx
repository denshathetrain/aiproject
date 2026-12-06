import { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { ActivityLogView } from './components/ActivityLogView';
import { HeroHubView } from './components/HeroHubView';
import {
  CharacterModal,
  ConfirmResetModal,
  LevelUpOverlay,
  NewQuestModal,
  RewardToast,
} from './components/Modals';
import { QuestBoardView } from './components/QuestBoardView';
import { ShopView } from './components/ShopView';
import { TopNav } from './components/TopNav';
import { NavTab } from './types/game';

function LifeQuestAppShell() {
  const { resetDailyQuests } = useGame();
  const [activeTab, setActiveTab] = useState<NavTab>('hub');
  const [newQuestOpen, setNewQuestOpen] = useState(false);
  const [characterModalOpen, setCharacterModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#070A12] text-[#ECEFF7]">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenNewQuest={() => setNewQuestOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'hub' && (
          <HeroHubView
            onNavigate={setActiveTab}
            onOpenNewQuest={() => setNewQuestOpen(true)}
            onOpenCharacterModal={() => setCharacterModalOpen(true)}
            onOpenResetModal={() => setResetModalOpen(true)}
          />
        )}
        {activeTab === 'quests' && (
          <QuestBoardView
            onOpenNewQuest={() => setNewQuestOpen(true)}
            onOpenResetModal={() => setResetModalOpen(true)}
          />
        )}
        {activeTab === 'shop' && <ShopView />}
        {activeTab === 'history' && <ActivityLogView />}
      </main>

      <footer className="border-t border-slate-800/70 py-5 px-4 sm:px-6 text-center text-xs text-slate-500">
        LIFE QUEST · 현실의 작은 성취가 모험의 성장이 됩니다. 모든 진행 데이터는 현재 브라우저에 자동 저장됩니다.
      </footer>

      {newQuestOpen && (
        <NewQuestModal open={newQuestOpen} onClose={() => setNewQuestOpen(false)} />
      )}
      {characterModalOpen && (
        <CharacterModal
          open={characterModalOpen}
          onClose={() => setCharacterModalOpen(false)}
        />
      )}
      {resetModalOpen && (
        <ConfirmResetModal
          open={resetModalOpen}
          onClose={() => setResetModalOpen(false)}
          onConfirm={resetDailyQuests}
        />
      )}
      <LevelUpOverlay />
      <RewardToast />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <LifeQuestAppShell />
    </GameProvider>
  );
}
