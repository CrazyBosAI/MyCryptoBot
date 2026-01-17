
import React, { useState, useMemo } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, Cell 
} from 'recharts';
import { THEME } from '../constants';
import { mockBots, mockTradeLogs } from '../services/mockData';
import { Exchange } from '../types';

const Dashboard: React.FC = () => {
  const [exchangeFilter, setExchangeFilter] = useState<Exchange | 'ALL'>('ALL');
  const [dateFilter, setDateFilter] = useState<'7D' | '30D' | 'ALL'>('7D');

  // Simulated data generation based on filters
  const performanceData = useMemo(() => {
    const base = [
      { name: 'Mon', profit: 400, volume: 12000 },
      { name: 'Tue', profit: 700, volume: 15000 },
      { name: 'Wed', profit: 500, volume: 9000 },
      { name: 'Thu', profit: 1200, volume: 22000 },
      { name: 'Fri', profit: 1100, volume: 19000 },
      { name: 'Sat', profit: 1800, volume: 25000 },
      { name: 'Sun', profit: 2400, volume: 32000 },
    ];
    
    // In a real app, we would filter actual trade data here
    // For this demo, we shift values slightly to simulate filter changes
    const multiplier = exchangeFilter === 'ALL' ? 1 : 0.6;
    return base.map(d => ({
      ...d,
      profit: Math.floor(d.profit * multiplier),
      volume: Math.floor(d.volume * multiplier)
    }));
  }, [exchangeFilter, dateFilter]);

  const stats = useMemo(() => {
    const totalVolume = performanceData.reduce((acc, curr) => acc + curr.volume, 0);
    const totalProfit = performanceData.reduce((acc, curr) => acc + curr.profit, 0);
    const winRate = 68; // Mocked
    return { totalVolume, totalProfit, winRate };
  }, [performanceData]);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in pb-24 text-white">
      {/* Header & Global Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tighter">Performance Analytics</h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Real-time data engine active</p>
        </div>
        
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* Exchange Filter */}
          <div className="flex bg-[#1a1d2e] p-1 rounded-xl border border-[#2d324a] overflow-x-auto no-scrollbar">
            {(['ALL', 'BINANCE', 'HYPERLIQUID', 'BYBIT', 'OKX'] as const).map(ex => (
              <button
                key={ex}
                onClick={() => setExchangeFilter(ex)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all whitespace-nowrap ${
                  exchangeFilter === ex ? 'bg-yellow-500 text-black shadow-lg' : 'text-gray-500 hover:text-white'
                }`}
              >
                {ex}
              </button>
            ))}
          </div>

          {/* Date Filter */}
          <div className="flex bg-[#1a1d2e] p-1 rounded-xl border border-[#2d324a]">
            {(['7D', '30D', 'ALL'] as const).map(d => (
              <button
                key={d}
                onClick={() => setDateFilter(d)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                  dateFilter === d ? 'bg-white text-black' : 'text-gray-500 hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#1a1d2e] p-5 rounded-3xl border border-[#2d324a] shadow-xl">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Total PnL</p>
          <p className="text-2xl font-black text-emerald-400">+${stats.totalProfit.toLocaleString()}</p>
          <div className="h-1 w-full bg-gray-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-emerald-500 w-[70%]"></div>
          </div>
        </div>
        <div className="bg-[#1a1d2e] p-5 rounded-3xl border border-[#2d324a] shadow-xl">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Trading Volume</p>
          <p className="text-2xl font-black text-white">${(stats.totalVolume / 1000).toFixed(1)}k</p>
          <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase">Aggregated across APIs</p>
        </div>
        <div className="bg-[#1a1d2e] p-5 rounded-3xl border border-[#2d324a] shadow-xl">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Win Rate</p>
          <p className="text-2xl font-black text-yellow-500">{stats.winRate}%</p>
          <p className="text-[10px] text-emerald-400 mt-2 font-bold uppercase"><i className="fa-solid fa-arrow-trend-up mr-1"></i> Stable</p>
        </div>
        <div className="bg-[#1a1d2e] p-5 rounded-3xl border border-[#2d324a] shadow-xl">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Fees Paid</p>
          <p className="text-2xl font-black text-rose-400">$84.20</p>
          <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase">Estimated VIP Rebates</p>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Equity Curve */}
        <div className="lg:col-span-2 bg-[#1a1d2e] rounded-[2rem] border border-[#2d324a] p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-black uppercase tracking-widest text-white">Cumulative Profit Growth</h3>
            <div className="flex items-center space-x-2 text-[10px] font-black text-emerald-400">
               <i className="fa-solid fa-circle text-[6px]"></i>
               <span>REAL-TIME FEED</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f5b300" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f5b300" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d324a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1d2e', border: '1px solid #2d324a', borderRadius: '16px', fontSize: '10px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#f5b300' }}
                />
                <Area type="monotone" dataKey="profit" stroke="#f5b300" fillOpacity={1} fill="url(#colorProfit)" strokeWidth={3} animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Volume Distribution */}
        <div className="bg-[#1a1d2e] rounded-[2rem] border border-[#2d324a] p-6 shadow-2xl">
          <h3 className="text-sm font-black uppercase tracking-widest text-white mb-8">Volume by Day</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d324a" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                   cursor={{fill: '#2d324a', opacity: 0.4}}
                   contentStyle={{ backgroundColor: '#1a1d2e', border: '1px solid #2d324a', borderRadius: '16px', fontSize: '10px' }}
                />
                <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#f5b300' : '#4b5563'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Asset Distribution / Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] p-6">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6">Execution Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'BTC/USDT', value: 45, color: 'bg-yellow-500' },
              { label: 'ETH/USDT', value: 30, color: 'bg-indigo-500' },
              { label: 'SOL/USDT', value: 15, color: 'bg-emerald-500' },
              { label: 'Others', value: 10, color: 'bg-gray-600' },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#0f111a] rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] p-6">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6">Engine Latency Log</h3>
          <div className="space-y-4">
            {mockTradeLogs.slice(0, 3).map(log => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-[#0f111a] rounded-2xl border border-[#2d324a]/50">
                 <div className="flex items-center space-x-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 text-xs">
                     <i className="fa-solid fa-bolt-lightning"></i>
                   </div>
                   <div>
                     <p className="text-xs font-black uppercase tracking-tighter">{log.pair}</p>
                     <p className="text-[9px] text-gray-500 font-bold uppercase">Tick-to-Order: 18ms</p>
                   </div>
                 </div>
                 <span className="text-[9px] font-black text-emerald-400 border border-emerald-400/20 px-2 py-0.5 rounded uppercase">Verified</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
