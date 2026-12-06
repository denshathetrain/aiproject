import { useMemo, useState } from 'react';
import { Check, Coins, Lock, Shield, Sparkles } from 'lucide-react';
import { SHOP_EQUIPMENT, SLOT_LABELS } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { EquipmentSlot } from '../types/game';
import { RelicIcon } from './RelicIcon';

type ShopFilter = 'all' | 'owned' | EquipmentSlot;

export function ShopView() {
  const { state, equippedItems, equipmentBonuses, buyItem, toggleEquip, unequipSlot } = useGame();
  const [filter, setFilter] = useState<ShopFilter>('all');
  const [notice, setNotice] = useState<{ text: string; ok: boolean } | null>(null);

  const filteredItems = useMemo(() => {
    return SHOP_EQUIPMENT.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'owned') return state.ownedItemIds.includes(item.id);
      return item.slot === filter;
    });
  }, [filter, state.ownedItemIds]);

  const handleBuy = (itemId: string) => {
    const res = buyItem(itemId);
    if (res.message) {
      setNotice({ text: res.message, ok: res.ok });
    }
  };

  const handleToggleEquip = (itemId: string) => {
    const res = toggleEquip(itemId);
    if (res.message) {
      setNotice({ text: res.message, ok: res.ok });
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">왕실 대장간 및 장비 상점</h1>
          <p className="text-sm text-slate-400 mt-1">
            퀘스트로 모은 골드로 장비를 구매하고 장착해 경험치 및 골드 보너스를 획득하세요.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#11182C] border border-[#D4AF37]/30 font-mono-num text-sm font-semibold text-[#F5C451] shrink-0">
          <Coins className="w-4 h-4 text-[#D4AF37]" />
          <span>보유 골드 {state.character.gold.toLocaleString()} G</span>
        </div>
      </div>

      {/* Currently Equipped Loadout */}
      <section className="rpg-panel-gold rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-base font-bold text-white">현재 장착 중인 장비</h2>
          </div>

          <div className="flex items-center gap-3 text-xs text-violet-300 tabular-nums">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>
              적용 중인 총 보너스: EXP +{equipmentBonuses.expBonusPct}% · GOLD +{equipmentBonuses.goldBonusPct}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['weapon', 'armor', 'accessory'] as EquipmentSlot[]).map((slot) => {
            const item = equippedItems[slot];
            return (
              <div
                key={slot}
                className="p-4 rounded-lg bg-[#0B1020] border border-slate-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item ? (
                    <RelicIcon itemId={item.id} slot={slot} className="w-12 h-12 shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-[#11182C] border border-dashed border-slate-700 flex items-center justify-center text-slate-600 shrink-0 text-xs">
                      빈 슬롯
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">{SLOT_LABELS[slot]}</div>
                    {item ? (
                      <>
                        <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                        <div className="text-xs text-violet-300 tabular-nums">
                          {item.expBonusPct > 0 && `EXP +${item.expBonusPct}%`}
                          {item.expBonusPct > 0 && item.goldBonusPct > 0 && ' · '}
                          {item.goldBonusPct > 0 && `GOLD +${item.goldBonusPct}%`}
                        </div>
                      </>
                    ) : (
                      <div className="text-sm text-slate-500">장착된 장비 없음</div>
                    )}
                  </div>
                </div>

                {item && (
                  <button
                    type="button"
                    onClick={() => unequipSlot(slot)}
                    className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors shrink-0 cursor-pointer"
                  >
                    해제
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Action notice */}
      {notice && (
        <div
          className={`px-4 py-3 rounded-lg border text-sm flex items-center justify-between ${
            notice.ok
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/30 text-rose-200'
          }`}
          role="status"
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-xs underline opacity-80 hover:opacity-100 cursor-pointer"
          >
            닫기
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0B1020] border border-slate-800">
          {(
            [
              { id: 'all', label: '전체 (6)' },
              { id: 'owned', label: `보유 장비 (${state.ownedItemIds.length})` },
              { id: 'weapon', label: '무기' },
              { id: 'armor', label: '방어구' },
              { id: 'accessory', label: '액세서리' },
            ] as { id: ShopFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#1A2442] text-[#F5C451]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Equipment Catalog */}
      {filteredItems.length === 0 ? (
        <div className="rpg-panel rounded-xl py-12 px-6 text-center space-y-2">
          <p className="text-base font-medium text-slate-300">아직 구매한 장비가 없습니다.</p>
          <p className="text-sm text-slate-500">
            퀘스트를 완료해 골드를 모은 뒤 첫 장비를 구매해 보세요.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isOwned = state.ownedItemIds.includes(item.id);
            const isEquipped = state.equipped[item.slot] === item.id;
            const canAfford = state.character.gold >= item.price;

            return (
              <article
                key={item.id}
                className={`rounded-xl p-5 border flex flex-col justify-between gap-5 transition-colors ${
                  isEquipped
                    ? 'bg-[#151D36] border-[#D4AF37]/60'
                    : 'bg-[#11182C] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <RelicIcon itemId={item.id} slot={item.slot} className="w-14 h-14 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        <span>{SLOT_LABELS[item.slot]}</span>
                        {isEquipped && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#F5C451] font-semibold">장착 중</span>
                          </>
                        )}
                        {!isEquipped && isOwned && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-300 font-medium">보유 중</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-white mt-0.5 truncate">
                        {item.name}
                      </h3>
                      <div className="text-xs font-mono-num text-[#F5C451] mt-1">
                        {item.price.toLocaleString()} GOLD
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800/80">
                  <div className="text-xs text-violet-300 font-medium tabular-nums">
                    효과: {item.expBonusPct > 0 ? `퀘스트 EXP +${item.expBonusPct}%` : ''}
                    {item.expBonusPct > 0 && item.goldBonusPct > 0 ? ' · ' : ''}
                    {item.goldBonusPct > 0 ? `퀘스트 GOLD +${item.goldBonusPct}%` : ''}
                  </div>

                  {isOwned ? (
                    <button
                      type="button"
                      onClick={() => handleToggleEquip(item.id)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors min-h-[40px] cursor-pointer ${
                        isEquipped
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600'
                          : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>{isEquipped ? '장착 해제' : '장착하기'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => handleBuy(item.id)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors min-h-[40px] ${
                        canAfford
                          ? 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#070A12] cursor-pointer'
                          : 'bg-[#0B1020] text-slate-500 border border-slate-800 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? (
                        <>
                          <Coins className="w-4 h-4" />
                          <span>구매하기 ({item.price} G)</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>골드 부족 ({item.price - state.character.gold} G 필요)</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
