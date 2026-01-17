
import React, { useState, useMemo } from 'react';
import { mockTradeLogs } from '../services/mockData';

interface Position {
  id: number;
  pair: string;
  type: 'Long' | 'Short';
  leverage: string;
  size: string;
  entry: string;
  pnl: string;
  pnlValue: number;
  status: 'Live' | 'Closed';
  exchange: string;
  timestamp?: string;
}

const Positions: React.FC = () => {
  const [tab, setTab] = useState<'live' | 'history'>('live');
  const [filterExchange, setFilterExchange] = useState('ALL');

  const livePositions: Position[] = useMemo(() => [
    { id: 1, pair: 'BTC/USDT', type: 'Long', leverage: '10x', size: '0.2 BTC', entry: '64,200', pnl: '+124.50', pnlValue: 124.50, status: 'Live', exchange: 'BINANCE' },
    { id: 2, pair: 'ETH/USDT', type: 'Short', leverage: '5x', size: '2.5 ETH', entry: '3,450', pnl: '-12.20', pnlValue: -12.20, status: 'Live', exchange: 'HYPERLIQUID' },
  ], []);

  const historyPositions: Position[] = useMemo(() => [
    { id: 101, pair: 'SOL/USDT', type: 'Long', leverage: '20x', size: '150 SOL', entry: '142.50', pnl: '+450.00', pnlValue: 450.00, status: 'Closed', exchange: 'BINANCE', timestamp: '2024-03-14 18:22' },
    { id: 102, pair: 'LINK/USDT', type: 'Short', leverage: '10x', size: '500 LINK', entry: '18.20', pnl: '+85.40', pnlValue: 85.40, status: 'Closed', exchange: 'BYBIT', timestamp: '2024-03-14 15:10' },
    { id: 103, pair: 'AVAX/USDT', type: 'Long', leverage: '5x', size: '100 AVAX', entry: '54.10', pnl: '-15.00', pnlValue: -15.00, status: 'Closed', exchange: 'OKX', timestamp: '2024-03-13 09:45' },
  ], []);

  const filteredData = useMemo(() => {
    const data = tab === 'live' ? livePositions : historyPositions;
    if (filterExchange === 'ALL') return data;
    return data.filter(pos => pos.exchange === filterExchange);
  }, [tab, filterExchange, livePositions, historyPositions]);

  const exchanges = ['ALL', 'BINANCE', 'HYPERLIQUID', 'BYBIT', 'OKX'];

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      {/* Tab Switcher */}
      <div className="flex bg-[#1a1d2e] p-1 rounded-2xl border border-[#2d324a] shadow-inner">
        <button 
          onClick={() => setTab('live')}
          className={`flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all ${tab === 'live' ? 'bg-yellow-500 text-black shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
        >LIVE POSITIONS</button>
        <button 
          onClick={() => setTab('history')}
          className={`flex-1 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all ${tab === 'history' ? 'bg-yellow-500 text-black shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
        >TRADING HISTORY</button>
      </div>

      {/* Filter Row */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
        {exchanges.map(f => (
          <button 
            key={f}
            onClick={() => setFilterExchange(f)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-black border transition-all whitespace-nowrap ${filterExchange === f ? 'bg-white text-black border-white' : 'bg-[#1a1d2e] border-[#2d324a] text-gray-500 hover:border-gray-600'}`}
          >{f}</button>
        ))}
      </div>

      {/* Positions List */}
      <div className="space-y-4">
        {filteredData.map(pos => (
          <div key={pos.id} className="bg-[#1a1d2e] border border-[#2d324a] rounded-3xl p-5 shadow-xl transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-black text-white text-base">{pos.pair}</h3>
                  <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${pos.type === 'Long' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
                    {pos.type} {pos.leverage}
                  </span>
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-[9px] text-yellow-500 font-bold uppercase tracking-widest">{pos.exchange}</span>
                  {pos.timestamp && <span className="text-[9px] text-gray-500 font-medium">• {pos.timestamp}</span>}
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-black ${pos.pnlValue >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {pos.pnl} <span className="text-[10px] font-bold">USDT</span>
                </p>
                <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest">
                  {tab === 'live' ? 'Unrealized PNL' : 'Realized PNL'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-t border-[#2d324a]/30">
              <div className="space-y-1">
                <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest">Position Size</p>
                <p className="text-white text-xs font-bold">{pos.size}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest">Entry Price</p>
                <p className="text-white text-xs font-bold">${pos.entry}</p>
              </div>
            </div>

            {tab === 'live' && (
              <div className="flex space-x-2 mt-2">
                <button className="flex-1 bg-rose-500/10 text-rose-500 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-rose-500/20 active:bg-rose-500 active:text-white transition-all">
                  Close Pos
                </button>
                <button className="bg-[#2d324a] text-white p-3 rounded-2xl active:scale-95 transition-all">
                  <i className="fa-solid fa-share-nodes"></i>
                </button>
              </div>
            )}
            
            {tab === 'history' && (
              <div className="mt-2 text-center">
                <button className="text-gray-500 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors">
                  View Trade Details <i className="fa-solid fa-chevron-right ml-1"></i>
                </button>
              </div>
            )}
          </div>
        ))}

        {filteredData.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center opacity-40">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mb-4">
              <i className={`fa-solid ${tab === 'live' ? 'fa-chart-pie' : 'fa-clock-rotate-left'} text-2xl`}></i>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em]">No {tab} records for {filterExchange}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Positions;
