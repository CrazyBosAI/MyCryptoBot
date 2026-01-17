
import React, { useState, useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { mockBots as initialBots } from '../services/mockData';
import { Bot, BotStatus } from '../types';

interface BotManagerProps {
  onEditBot: (bot: Bot) => void;
}

type SortCriteria = 'profit' | 'mdd' | 'createdAt';

const generatePerformanceData = (seed: number) => [
  { day: '01', p: 0 }, 
  { day: '05', p: seed * 0.2 }, 
  { day: '10', p: seed * 0.5 }, 
  { day: '15', p: seed * 0.4 }, 
  { day: '20', p: seed * 0.8 }, 
  { day: '25', p: seed * 1.1 }, 
  { day: '30', p: seed }
];

const BotManager: React.FC<BotManagerProps> = ({ onEditBot }) => {
  const [bots, setBots] = useState<Bot[]>(initialBots);
  const [sortBy, setSortBy] = useState<SortCriteria>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const stats = useMemo(() => ({
    total: bots.length,
    active: bots.filter(b => b.status === 'ACTIVE').length,
    avgProfit: (bots.reduce((acc, b) => acc + b.profit, 0) / (bots.length || 1)).toFixed(2)
  }), [bots]);

  const sortedBots = useMemo(() => {
    return [...bots].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'profit') comparison = a.profit - b.profit;
      else if (sortBy === 'mdd') comparison = a.mdd - b.mdd;
      else if (sortBy === 'createdAt') comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return sortOrder === 'desc' ? -comparison : comparison;
    });
  }, [bots, sortBy, sortOrder]);

  const toggleSort = (criteria: SortCriteria) => {
    if (sortBy === criteria) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(criteria);
      setSortOrder('desc');
    }
  };

  const toggleBotStatus = (id: string) => {
    setBots(prev => prev.map(bot => {
      if (bot.id === id) {
        const newStatus: BotStatus = bot.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
        return { ...bot, status: newStatus };
      }
      return bot;
    }));
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in pb-24 text-white">
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#1a1d2e] p-4 rounded-3xl border border-[#2d324a] text-center shadow-lg">
          <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Total</p>
          <p className="text-lg font-black text-white">{stats.total}</p>
        </div>
        <div className="bg-[#1a1d2e] p-4 rounded-3xl border border-[#2d324a] text-center shadow-lg">
          <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Active</p>
          <p className="text-lg font-black text-emerald-400">{stats.active}</p>
        </div>
        <div className="bg-[#1a1d2e] p-4 rounded-3xl border border-[#2d324a] text-center shadow-lg">
          <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">Avg PnL</p>
          <p className="text-lg font-black text-yellow-500">{stats.avgProfit}%</p>
        </div>
      </div>

      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
        {[{ id: 'profit', label: 'Profit' }, { id: 'mdd', label: 'MDD' }, { id: 'createdAt', label: 'Date' }].map((item) => (
          <button
            key={item.id}
            onClick={() => toggleSort(item.id as SortCriteria)}
            className={`px-4 py-1.5 rounded-full text-[9px] font-black border transition-all whitespace-nowrap flex items-center space-x-1 ${
              sortBy === item.id ? 'bg-white border-white text-black' : 'bg-[#1a1d2e] border-[#2d324a] text-gray-500'
            }`}
          >
            <span>{item.label}</span>
            {sortBy === item.id && <i className={`fa-solid fa-chevron-${sortOrder === 'desc' ? 'down' : 'up'} ml-1`}></i>}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {sortedBots.map((bot) => {
          const chartData = generatePerformanceData(bot.profit);
          // Mocking last signal status for signal bots
          const hasError = bot.type === 'SIGNAL' && bot.profit < 0;
          
          return (
            <div key={bot.id} className={`bg-[#1a1d2e] border transition-all duration-300 rounded-[2.5rem] overflow-hidden shadow-xl ${bot.status === 'PAUSED' ? 'opacity-70 grayscale-[0.3]' : 'border-[#2d324a]'}`}>
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-[#0f111a] border border-[#2d324a] ${bot.status === 'ACTIVE' ? 'text-yellow-500' : 'text-gray-500'}`}>
                    <i className={`fa-solid ${bot.type === 'GRID' ? 'fa-table-cells' : bot.type === 'DCA' ? 'fa-layer-group' : 'fa-bolt'}`}></i>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-black text-white text-sm uppercase tracking-tight">{bot.name}</h3>
                      <span className={`w-1.5 h-1.5 rounded-full ${bot.status === 'ACTIVE' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-rose-500'}`}></span>
                    </div>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="text-[8px] bg-yellow-500/10 text-yellow-500 px-1.5 py-0.5 rounded uppercase font-black tracking-widest">{bot.exchange}</span>
                      <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{bot.pair}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                   <div className={`text-lg font-black ${bot.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                     {bot.profit > 0 ? '+' : ''}{bot.profit}%
                   </div>
                   <div className="text-[8px] text-gray-500 uppercase font-black tracking-widest">Growth</div>
                </div>
              </div>

              {bot.type === 'SIGNAL' && (
                <div className="px-6 pb-4">
                  <div className={`flex items-center space-x-2 p-2 rounded-xl border ${hasError ? 'bg-rose-500/5 border-rose-500/20' : 'bg-emerald-500/5 border-emerald-500/20'}`}>
                    <i className={`fa-solid ${hasError ? 'fa-circle-exclamation text-rose-500' : 'fa-circle-check text-emerald-500'} text-[10px]`}></i>
                    <span className={`text-[9px] font-black uppercase tracking-tighter ${hasError ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {hasError ? 'Last Signal: Rejected (Busy)' : 'Last Signal: Executed (24ms)'}
                    </span>
                  </div>
                </div>
              )}
              
              <div className="h-24 w-full bg-[#0f111a]/30 relative pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id={`colorP-${bot.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={bot.profit >= 0 ? "#10b981" : "#f43f5e"} stopOpacity={0.2}/>
                        <stop offset="95%" stopColor={bot.profit >= 0 ? "#10b981" : "#f43f5e"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="p" stroke={bot.profit >= 0 ? "#10b981" : "#f43f5e"} fillOpacity={1} fill={`url(#colorP-${bot.id})`} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="p-4 grid grid-cols-3 gap-2 border-t border-[#2d324a]/30 bg-black/10">
                <div className="text-center">
                  <div className="text-xs font-black text-white">68%</div>
                  <div className="text-[7px] text-gray-500 uppercase font-black mt-1 tracking-widest">Accuracy</div>
                </div>
                <div className="text-center border-x border-[#2d324a]/30">
                  <div className="text-xs font-black text-white">128</div>
                  <div className="text-[7px] text-gray-500 uppercase font-black mt-1 tracking-widest">Trades</div>
                </div>
                <div className="text-center">
                  <div className="text-xs font-black text-rose-400">-{bot.mdd}%</div>
                  <div className="text-[7px] text-gray-500 uppercase font-black mt-1 tracking-widest">Max DD</div>
                </div>
              </div>

              <div className="p-4 flex space-x-2 bg-black/10">
                 <button onClick={() => onEditBot(bot)} className="flex-[2] bg-[#1a1d2e] border border-[#2d324a] text-white py-3.5 rounded-2xl font-black text-[9px] uppercase tracking-widest active:scale-95 transition-all">
                   Engine Settings
                 </button>
                 <button onClick={() => toggleBotStatus(bot.id)} className={`flex-1 py-3.5 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all active:scale-95 border ${
                   bot.status === 'ACTIVE' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                 }`}>
                   {bot.status === 'ACTIVE' ? 'Stop' : 'Run'}
                 </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BotManager;
