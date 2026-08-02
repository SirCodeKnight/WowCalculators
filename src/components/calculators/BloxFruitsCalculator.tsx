import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, Plus, Minus, AlertTriangle, ArrowDown, ArrowUp, DollarSign, TrendingUp, Radio, User, Clock, Share2, MessageCircle } from 'lucide-react';
import { BLOX_FRUITS_ITEMS, formatValue, calculateTradeStatus, type BloxFruitItem } from '../../data/bloxFruits';

const TOTAL_SLOTS = 9;

// Helper to animate numbers
function AnimatedNumber({ value, prefix = '' }: { value: number, prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    let start = displayValue;
    const end = value;
    if (start === end) return;
    
    const duration = 500;
    const startTime = performance.now();
    
    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * easeOutQuart;
      setDisplayValue(current);
      if (progress < 1) requestAnimationFrame(animate);
      else setDisplayValue(end);
    };
    
    requestAnimationFrame(animate);
  }, [value]);

  return <>{prefix}{formatValue(Math.round(displayValue))}</>;
}

// Generate random mock users for the live board
const MOCK_USERS = ["Rip_Indra Fan", "KitsuneSpammer", "BountyHunter99", "DoughMain", "TradingPerms", "BloxGod2024", "NoobToPro"];
const generateMockTrade = () => {
  const getRandomItems = (count: number) => {
    const items: BloxFruitItem[] = [];
    for(let i=0; i<count; i++) {
      items.push(BLOX_FRUITS_ITEMS[Math.floor(Math.random() * 20)]); // pick from top 20
    }
    return items;
  };
  return {
    id: Math.random().toString(36).substr(2, 9),
    user: MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)],
    timestamp: `${Math.floor(Math.random() * 10) + 1}m ago`,
    you: getRandomItems(Math.floor(Math.random() * 3) + 1),
    them: getRandomItems(Math.floor(Math.random() * 3) + 1),
  };
};

interface LiveTrade {
  id: string;
  user: string;
  timestamp: string;
  you: BloxFruitItem[];
  them: BloxFruitItem[];
}

export default function BloxFruitsCalculator() {
  const [yourOffer, setYourOffer] = useState<BloxFruitItem[]>([]);
  const [theirOffer, setTheirOffer] = useState<BloxFruitItem[]>([]);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSide, setActiveSide] = useState<'you' | 'them' | null>(null);

  // Live Trade Board State
  const [liveTrades, setLiveTrades] = useState<LiveTrade[]>([
    generateMockTrade(),
    generateMockTrade(),
    generateMockTrade()
  ]);

  const stats = useMemo(() => {
    const calcStats = (offer: BloxFruitItem[]) => ({
      value: offer.reduce((sum, item) => sum + item.value, 0),
      demand: offer.length ? Math.round(offer.reduce((sum, item) => sum + item.demand, 0) / offer.length) : 0,
      price: 0 // Placeholder
    });
    return {
      you: calcStats(yourOffer),
      them: calcStats(theirOffer)
    };
  }, [yourOffer, theirOffer]);

  const tradeStatus = useMemo(() => calculateTradeStatus(yourOffer, theirOffer), [yourOffer, theirOffer]);

  const totalValue = stats.you.value + stats.them.value;
  const leftPercent = totalValue === 0 ? 50 : (stats.you.value / totalValue) * 100;
  const rightPercent = totalValue === 0 ? 50 : (stats.them.value / totalValue) * 100;

  const openModal = (side: 'you' | 'them') => {
    setActiveSide(side);
    setModalOpen(true);
  };

  const addItem = (item: BloxFruitItem) => {
    if (activeSide === 'you' && yourOffer.length < TOTAL_SLOTS) setYourOffer(prev => [...prev, item]);
    else if (activeSide === 'them' && theirOffer.length < TOTAL_SLOTS) setTheirOffer(prev => [...prev, item]);
    setModalOpen(false);
  };

  const removeItem = (side: 'you' | 'them', index: number) => {
    if (side === 'you') setYourOffer(prev => prev.filter((_, i) => i !== index));
    else setTheirOffer(prev => prev.filter((_, i) => i !== index));
  };

  const handlePostTrade = () => {
    if (yourOffer.length === 0 && theirOffer.length === 0) return;
    const newTrade: LiveTrade = {
      id: Math.random().toString(36).substr(2, 9),
      user: "You",
      timestamp: "Just now",
      you: [...yourOffer],
      them: [...theirOffer]
    };
    setLiveTrades(prev => [newTrade, ...prev]);
    // Optional: reset calculator
    // setYourOffer([]); setTheirOffer([]);
  };

  return (
    <div className="flex flex-col items-center gap-10 max-w-7xl mx-auto pb-20">
      <div className="bg-[#0b0b0e] text-white min-h-[800px] w-full rounded-3xl p-6 md:p-10 font-sans border border-white/5 flex flex-col items-center animate-in fade-in duration-700 ease-out shadow-2xl relative overflow-hidden">
        
        {/* Background ambient light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Top Status UI */}
        <div className="w-full max-w-4xl flex flex-col items-center mb-12 relative z-10">
          <div className="px-8 py-3 rounded-2xl bg-[#141417] border border-white/5 flex items-center gap-3 shadow-lg mb-8 transition-all duration-500 hover:scale-105 cursor-default group">
            {tradeStatus.status === 'Neutral' || tradeStatus.status === 'Fair' ? (
              <div className="w-4 h-[2px] bg-gray-400 transition-all duration-300 group-hover:w-6"></div>
            ) : tradeStatus.status === 'Win' ? (
              <Plus className="w-4 h-4 text-emerald-500 transition-all duration-300 scale-110 group-hover:rotate-90" />
            ) : (
              <Minus className="w-4 h-4 text-rose-500 transition-all duration-300 scale-110 group-hover:scale-125" />
            )}
            <span className={`font-black tracking-wide transition-colors duration-300 ${
              tradeStatus.status === 'Neutral' ? 'text-gray-300' :
              tradeStatus.status === 'Fair' ? 'text-blue-400' :
              tradeStatus.status === 'Win' ? 'text-emerald-500' :
              'text-rose-500'
            }`}>
              {tradeStatus.status}
            </span>
          </div>

          {tradeStatus.warning && (
            <div className="absolute top-16 px-6 py-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-3 shadow-[0_0_15px_rgba(245,158,11,0.1)] max-w-lg text-center animate-in fade-in slide-in-from-top-2 duration-300 z-20 backdrop-blur-md">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 animate-pulse" />
              <span className="text-amber-500/90 text-xs font-bold leading-tight">{tradeStatus.warning}</span>
            </div>
          )}

          <div className="w-full max-w-3xl h-10 md:h-12 bg-[#120f18] rounded-full overflow-hidden flex relative border border-purple-500/10 shadow-inner group cursor-pointer hover:border-purple-500/30 transition-colors">
            <div 
              className="h-full bg-gradient-to-r from-[#5b2bb5] to-[#7c44e6] transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) group-hover:brightness-110 relative overflow-hidden" 
              style={{ width: `${leftPercent}%` }} 
            >
              <div className="absolute inset-0 bg-white/10 w-full h-full -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </div>
            
            <div className="w-[3px] h-full bg-[#0b0b0e] absolute left-1/2 top-0 -translate-x-1/2 z-10 opacity-100 shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
            
            <div 
              className="h-full bg-gradient-to-l from-[#5b2bb5] to-[#7c44e6] transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) absolute right-0 group-hover:brightness-110 relative overflow-hidden" 
              style={{ width: `${rightPercent}%` }} 
            >
              <div className="absolute inset-0 bg-white/10 w-full h-full translate-x-full group-hover:animate-[shimmer_1.5s_infinite_reverse]" />
            </div>
          </div>
        </div>

        {/* Grids Container with Stat Dashboards */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 relative z-10">
          <TradeSide side="you" items={yourOffer} stats={stats.you} onAdd={() => openModal('you')} onRemove={(index) => removeItem('you', index)} />
          <TradeSide side="them" items={theirOffer} stats={stats.them} onAdd={() => openModal('them')} onRemove={(index) => removeItem('them', index)} />
        </div>

        {/* Action Buttons */}
        <div className="mt-16 relative z-10 flex flex-col items-center gap-4">
          <button 
            onClick={handlePostTrade}
            disabled={yourOffer.length === 0 && theirOffer.length === 0}
            className="group relative px-8 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-[#1a1a24] disabled:text-gray-500 rounded-2xl font-black text-lg tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(147,51,234,0.3)] disabled:shadow-none hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite] disabled:hidden" />
            <span className="relative flex items-center gap-2">
              <Share2 className="w-5 h-5" /> POST THIS TRADE TO LIVE BOARD
            </span>
          </button>
          <p className="text-gray-500 text-sm font-medium flex items-center gap-2">
            <Radio className="w-4 h-4 animate-pulse text-rose-500" /> Over 1,200 active traders right now
          </p>
        </div>

        <AddItemModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSelect={addItem} />
      </div>

      {/* ---------------- LIVE TRADE BOARD ---------------- */}
      <div className="w-full max-w-5xl flex flex-col gap-6 animate-in slide-in-from-bottom-10 fade-in duration-1000 delay-300">
        <div className="flex items-center justify-between border-b border-white/5 pb-4 px-2">
          <h2 className="text-3xl font-black text-white flex items-center gap-3">
            <div className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500"></span>
            </div>
            LIVE TRADE BOARD
          </h2>
          <span className="text-gray-400 text-sm font-bold bg-[#141417] px-4 py-2 rounded-full border border-white/5 shadow-inner">
            Auto-updating...
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {liveTrades.map((trade, i) => (
            <div key={trade.id} className="bg-[#0b0b0e] border border-white/5 hover:border-purple-500/30 rounded-2xl p-5 md:p-6 shadow-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(147,51,234,0.1)] group flex flex-col gap-4 animate-in fade-in slide-in-from-top-4" style={{ animationDelay: `${i * 100}ms` }}>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-rose-500 flex items-center justify-center p-0.5">
                    <div className="w-full h-full bg-[#111114] rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gray-300" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-200">{trade.user}</h4>
                    <span className="text-xs text-gray-500 font-medium flex items-center gap-1"><Clock className="w-3 h-3" /> {trade.timestamp}</span>
                  </div>
                </div>
                <button className="px-5 py-2 bg-[#1a1a24] hover:bg-purple-600 border border-white/5 hover:border-purple-500 rounded-xl font-bold text-sm text-gray-300 hover:text-white transition-all shadow-md flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" /> Message
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-center bg-[#111114] rounded-xl p-4 border border-white/5">
                <div className="flex justify-start">
                  <MiniTradeGrid items={trade.you} label="Offering" />
                </div>
                <div className="hidden md:flex flex-col items-center text-gray-500 px-4">
                  <span className="text-[10px] uppercase font-black tracking-widest">For</span>
                  <div className="w-full h-[1px] bg-white/10 my-1 relative">
                    <ArrowDown className="w-3 h-3 absolute left-1/2 -top-1.5 -translate-x-1/2 -rotate-90 text-purple-500/50" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <MiniTradeGrid items={trade.them} label="Looking For" />
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mini Grid for the Live Board
function MiniTradeGrid({ items, label }: { items: BloxFruitItem[], label: string }) {
  const value = items.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className="flex flex-col items-center md:items-start gap-3 w-full">
      <div className="flex items-center justify-between w-full text-xs font-bold px-2">
        <span className="text-gray-400 uppercase tracking-wider">{label}</span>
        <span className="text-emerald-400 font-black">{formatValue(value)}</span>
      </div>
      <div className="flex gap-2 flex-wrap justify-center md:justify-start">
        {items.map((item, i) => (
          <div key={i} className="w-14 h-14 bg-[#141417] border border-white/10 rounded-xl flex items-center justify-center p-1.5 relative group/item">
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain drop-shadow-md group-hover/item:scale-110 transition-transform" />
            {/* Tooltip */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold py-1 px-2 rounded pointer-events-none opacity-0 group-hover/item:opacity-100 transition-opacity whitespace-nowrap z-30">
              {item.name}
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-gray-600 text-xs font-medium py-4 px-2">Nothing selected</div>}
      </div>
    </div>
  );
}


function TradeSide({ 
  side,
  items,
  stats,
  onAdd, 
  onRemove 
}: { 
  side: 'you' | 'them',
  items: BloxFruitItem[], 
  stats: { value: number, demand: number, price: number },
  onAdd: () => void,
  onRemove: (index: number) => void
}) {
  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-center mb-4">
        <div className="px-5 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 flex items-center gap-2 text-sm font-bold shadow-[0_0_15px_rgba(168,85,247,0.05)] hover:bg-purple-500/10 hover:border-purple-500/40 transition-all duration-300">
          {side === 'you' ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
          {side === 'you' ? 'You' : 'Them'}
        </div>
      </div>

      <div className="bg-[#111114] border border-purple-500/10 rounded-2xl p-4 md:p-5 flex justify-between items-center mb-6 shadow-lg hover:border-purple-500/30 transition-colors duration-500 group">
        <div className="flex items-center gap-3 flex-1 justify-center">
          <div className="w-8 h-8 rounded-full bg-[#2a1b4d] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
            <DollarSign className="w-4 h-4 text-[#9b66ff]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Value</span>
            <span className="text-xl md:text-2xl font-black text-[#9b66ff] leading-none tracking-tight">
              <AnimatedNumber value={stats.value} />
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-1 justify-center border-l border-white/5">
          <div className="w-8 h-8 rounded-full bg-[#3d2b15] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
            <DollarSign className="w-4 h-4 text-[#eab308]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Price</span>
            <span className="text-xl md:text-2xl font-black text-[#eab308] leading-none tracking-tight">
              <AnimatedNumber value={stats.price} />
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-1 justify-center border-l border-white/5">
          <div className="w-8 h-8 rounded-full bg-[#163a24] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
            <TrendingUp className="w-4 h-4 text-[#22c55e]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Demand</span>
            <span className="text-xl md:text-2xl font-black text-[#22c55e] leading-none tracking-tight">
              {stats.demand}/10
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {Array.from({ length: TOTAL_SLOTS }).map((_, i) => {
          const item = items[i];
          if (item) {
            const isLimited = item.type === 'Limited';
            return (
              <div 
                key={i} 
                className={`group relative aspect-square bg-[#141417] rounded-2xl border flex flex-col items-center justify-center p-2 transition-all duration-300 hover:bg-[#1a1a1f] animate-in zoom-in-95 duration-200 hover:-translate-y-1 shadow-lg
                  ${isLimited ? 'border-rose-500/40 hover:border-rose-500/80 shadow-[0_0_20px_rgba(225,29,72,0.15)]' : 'border-white/5 hover:border-purple-500/40'}
                `}
              >
                <button 
                  onClick={() => onRemove(i)}
                  className="absolute top-2 right-2 w-6 h-6 bg-black/80 backdrop-blur-md rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-rose-500 transition-all duration-200 z-20 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100"
                >
                  <X className="w-3 h-3" />
                </button>
                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2 w-full">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)" />
                  <div className="flex flex-col items-center">
                    <span className={`font-bold text-xs md:text-sm text-center leading-tight line-clamp-1 ${isLimited ? 'text-rose-200' : 'text-gray-200'}`}>
                      {item.name}
                    </span>
                    {item.type === 'Permanent' && <span className="text-[9px] font-black uppercase text-amber-400 tracking-wider bg-amber-400/10 px-1.5 rounded-sm mt-0.5">Perm</span>}
                    {item.type === 'Limited' && <span className="text-[9px] font-black uppercase text-rose-500 tracking-wider bg-rose-500/10 px-1.5 rounded-sm mt-0.5">Limited</span>}
                  </div>
                </div>
              </div>
            );
          }
          if (i === items.length) {
            return (
              <button 
                key={i} 
                onClick={onAdd}
                className="aspect-square bg-[#0f0f12] hover:bg-[#161619] border border-dashed border-white/10 hover:border-purple-500/50 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-300 group animate-in fade-in"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-purple-500/20 flex items-center justify-center transition-all duration-500 transform group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  <Plus className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                </div>
              </button>
            );
          }
          return <div key={i} className="aspect-square bg-[#0a0a0c] border border-white/5 rounded-2xl opacity-50"></div>;
        })}
      </div>
    </div>
  );
}

function AddItemModal({ isOpen, onClose, onSelect }: { isOpen: boolean, onClose: () => void, onSelect: (item: BloxFruitItem) => void }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Physical' | 'Permanent' | 'Gamepasses' | 'Limiteds'>('All');

  if (!isOpen) return null;

  const filteredItems = BLOX_FRUITS_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || 
                         (filter === 'Physical' && item.type === 'Physical') || 
                         (filter === 'Permanent' && item.type === 'Permanent') || 
                         (filter === 'Gamepasses' && item.type === 'Gamepass') ||
                         (filter === 'Limiteds' && item.type === 'Limited');
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-[#111114] border border-white/10 rounded-3xl w-full max-w-5xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 cubic-bezier(0.2, 0.8, 0.2, 1)">
        <div className="p-6 md:p-8 border-b border-white/5 bg-[#141417]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-black text-white flex items-center gap-2">
                <Search className="w-6 h-6 text-purple-500" /> Item Database
              </h3>
              <p className="text-gray-400 text-sm mt-1">Select an item to add to the trade slot.</p>
            </div>
            <button onClick={onClose} className="p-2 bg-white/5 hover:bg-rose-500/20 rounded-full transition-colors text-white/50 hover:text-rose-400">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name..." 
              autoFocus
              className="w-full bg-[#0a0a0c] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all font-medium shadow-inner text-lg"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            {(['All', 'Physical', 'Permanent', 'Gamepasses', 'Limiteds'] as const).map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${filter === f ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)] scale-105' : 'bg-[#1a1a1f] text-gray-400 hover:bg-[#25252b] hover:text-white hover:scale-105'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar bg-[#0b0b0e]">
          {filteredItems.length === 0 ? (
            <div className="text-center text-gray-600 py-16 font-medium animate-in fade-in">No items found matching "{search}"</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {filteredItems.map((item, idx) => (
                <button 
                  key={item.id}
                  onClick={() => onSelect(item)}
                  style={{ animationDelay: `${Math.min(idx * 30, 500)}ms` }}
                  className={`group bg-[#141417] border rounded-2xl p-4 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105 hover:bg-[#1a1a1f] hover:-translate-y-1 relative overflow-hidden animate-in fade-in zoom-in-95 fill-mode-both
                    ${item.type === 'Limited' ? 'border-rose-500/20 hover:border-rose-500/60 hover:shadow-[0_0_20px_rgba(225,29,72,0.2)]' : 'border-white/5 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]'}
                  `}
                >
                  <div className="w-16 h-16 flex items-center justify-center relative z-10 transform group-hover:-translate-y-2 group-hover:rotate-3 transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" />
                  </div>
                  <div className="text-center relative z-10 w-full mt-1">
                    <h4 className={`font-bold text-sm truncate w-full transition-colors ${item.type === 'Limited' ? 'text-rose-100 group-hover:text-rose-300' : 'text-gray-200 group-hover:text-white'}`}>{item.name}</h4>
                    <p className={`text-[10px] font-black uppercase mt-0.5 tracking-wider ${item.type === 'Permanent' ? 'text-amber-400' : item.type === 'Limited' ? 'text-rose-400' : item.type === 'Gamepass' ? 'text-purple-400' : 'text-gray-500'}`}>
                      {item.type}
                    </p>
                    <p className="text-emerald-400 font-black text-sm mt-1 transition-transform group-hover:scale-110 origin-center inline-block drop-shadow-md">{formatValue(item.value)}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
