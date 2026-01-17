
import React from 'react';
import { mockTradeLogs } from '../services/mockData';

const Orders: React.FC = () => {
  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-black text-white">Recent Orders</h2>
        <button className="text-yellow-500 text-xs font-bold uppercase tracking-widest">Filter <i className="fa-solid fa-filter ml-1"></i></button>
      </div>

      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-3xl overflow-hidden divide-y divide-[#2d324a]/50 shadow-xl">
        {mockTradeLogs.map(log => (
          <div key={log.id} className="p-5 flex justify-between items-center hover:bg-[#0f111a]/20 transition-colors">
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${log.side === 'BUY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {log.side === 'BUY' ? 'B' : 'S'}
              </div>
              <div>
                <p className="font-bold text-white text-sm">{log.pair}</p>
                <p className="text-[10px] text-gray-500">{log.timestamp}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-bold text-sm">${log.price.toLocaleString()}</p>
              <p className={`text-[10px] font-bold uppercase tracking-widest ${log.status === 'FILLED' ? 'text-emerald-400' : 'text-yellow-500'}`}>
                {log.status}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center py-4">
        <p className="text-xs text-gray-600 italic">Showing last 20 transactions from all connected APIs</p>
      </div>
    </div>
  );
};

export default Orders;
