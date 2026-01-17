
import React from 'react';

interface SignalLog {
  id: number;
  source: string;
  bot: string;
  action: 'LONG' | 'SHORT' | 'CLOSE';
  pair: string;
  time: string;
  status: 'Executed' | 'Rejected' | 'Timed Out';
  reason: string;
  latency?: string;
}

const SignalLogs: React.FC = () => {
  const logs: SignalLog[] = [
    { id: 1, source: 'TradingView', bot: 'BTC Scalper', action: 'LONG', pair: 'BTC/USDT', time: '10:20:11', status: 'Executed', reason: 'Market Order Filled', latency: '24ms' },
    { id: 2, source: 'Webhook v2', bot: 'BTC Scalper', action: 'SHORT', pair: 'BTC/USDT', time: '12:45:00', status: 'Rejected', reason: 'Constraint: Max 1 Position Active', latency: '12ms' },
    { id: 3, source: 'TradingView', bot: 'BTC Scalper', action: 'CLOSE', pair: 'BTC/USDT', time: '14:30:05', status: 'Executed', reason: 'TP Target Hit (@aggTrade)', latency: '18ms' },
    { id: 4, source: 'Webhook v2', bot: 'ETH Grid King', action: 'LONG', pair: 'ETH/USDT', time: '15:10:22', status: 'Rejected', reason: 'Insufficient API Permissions', latency: '45ms' },
  ];

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24 text-white">
      <div className="px-2 flex justify-between items-end">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tighter">Signal Engine</h2>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-1">Real-time webhook terminal</p>
        </div>
        <div className="text-right">
           <div className="flex items-center space-x-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[9px] font-black text-emerald-400 uppercase">Engine Live</span>
           </div>
        </div>
      </div>

      <div className="space-y-4">
        {logs.map(log => (
          <div key={log.id} className={`bg-[#1a1d2e] border-2 rounded-3xl p-5 relative overflow-hidden transition-all duration-300 ${log.status === 'Executed' ? 'border-[#2d324a] hover:border-yellow-500/20' : 'border-rose-500/10 opacity-90'}`}>
            <div className="flex justify-between items-start relative z-10">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-[8px] font-black text-yellow-500 uppercase tracking-tighter bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/10">{log.source}</span>
                  <span className="text-xs font-black text-white">{log.bot}</span>
                </div>
                
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${log.action === 'LONG' ? 'bg-emerald-500/10 text-emerald-500' : log.action === 'SHORT' ? 'bg-rose-500/10 text-rose-500' : 'bg-sky-500/10 text-sky-500'}`}>
                    {log.action}
                  </span>
                  <p className="text-sm font-black text-white tracking-tight">{log.pair}</p>
                </div>

                <div className="flex flex-col space-y-1">
                  <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest flex items-center">
                    <i className="fa-solid fa-clock mr-1.5 opacity-50"></i>
                    {log.time} • <span className={log.status === 'Executed' ? 'text-gray-400' : 'text-rose-400'}>{log.reason}</span>
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-xl shadow-lg border ${
                  log.status === 'Executed' 
                    ? 'bg-emerald-500 text-black border-emerald-400' 
                    : 'bg-[#0f111a] text-rose-500 border-rose-500/30'
                }`}>
                  {log.status}
                </div>
                {log.latency && (
                  <div className="mt-2 text-[8px] font-black text-gray-600 uppercase tracking-widest">
                    <i className="fa-solid fa-bolt-lightning mr-1"></i> {log.latency}
                  </div>
                )}
              </div>
            </div>

            {log.status === 'Rejected' && (
              <div className="mt-4 pt-4 border-t border-[#2d324a]/50 bg-rose-500/5 -mx-5 -mb-5 px-5 py-3">
                <div className="flex items-start space-x-2">
                  <i className="fa-solid fa-circle-info text-rose-400 text-[10px] mt-0.5"></i>
                  <p className="text-[9px] text-rose-400 font-medium leading-relaxed uppercase tracking-tighter">
                    Action Required: Verify bot constraints or API key "Enable Futures" permission to resolve this rejection.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-[#0f111a] border border-[#2d324a] rounded-3xl p-6 text-center">
        <div className="w-12 h-12 bg-[#1a1d2e] rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-500">
          <i className="fa-solid fa-shield-halved"></i>
        </div>
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Execution Guard Active</h4>
        <p className="text-[9px] text-gray-600 font-bold leading-relaxed px-4">
          All signals are validated against account balance, existing positions, and exchange rate limits before transmission.
        </p>
      </div>
    </div>
  );
};

export default SignalLogs;
