
import React, { useState, useMemo } from 'react';
import { BotType, Exchange, Bot } from '../types';

interface BotBuilderProps {
  onClose: () => void;
  editBot?: Bot | null;
}

const EXCHANGE_SYMBOLS: Record<Exchange, string[]> = {
  BINANCE: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'ADA/USDT'],
  HYPERLIQUID: ['BTC/USDC', 'ETH/USDC', 'SOL/USDC', 'ARB/USDC', 'TIA/USDC'],
  BYBIT: ['BTC/USDT', 'ETH/USDT', 'XRP/USDT', 'BIT/USDT'],
  OKX: ['BTC/USDT', 'ETH/USDT', 'OKB/USDT', 'DOT/USDT'],
};

const BotBuilder: React.FC<BotBuilderProps> = ({ onClose, editBot }) => {
  const [step, setStep] = useState(1);
  const [botData, setBotData] = useState({
    name: editBot?.name || '',
    type: (editBot?.type || 'SIGNAL') as BotType,
    exchange: (editBot?.exchange || 'BINANCE') as Exchange,
    pair: editBot?.pair || 'BTC/USDT',
    capital: 1000,
    leverage: 10,
    maxPositions: 1, // Enforced constraint: Maximum open position is one
    tp: 5.0,
    sl: 2.0,
    trailingEnabled: true,
    trailingCallback: 0.5,
    webhookUrl: 'https://api.mycryptobot.io/v1/webhook/' + (editBot?.id || '9bd307ec-fb4a-43d5-bab6-3fbec3a870d5'),
    payloadTemplate: `{
  "secret": "eyJhbGciOiJIUzI1NiJ9.eyJzaWduYWxzX3NvdXJjZV9pZCI6MTUzMjAzfQ.xFIfc3guyYvyVqvR34bkQ_8d3B3eIbW2G-u256IKPeo",
  "max_lag": "300",
  "timestamp": "{{timenow}}",
  "trigger_price": "{{close}}",
  "tv_exchange": "{{exchange}}",
  "tv_instrument": "{{ticker}}",
  "action": "enter_short",
  "bot_uuid": "${editBot?.id || '9bd307ec-fb4a-43d5-bab6-3fbec3a870d5'}"
}`
  });

  const availableSymbols = useMemo(() => EXCHANGE_SYMBOLS[botData.exchange], [botData.exchange]);

  const steps = [
    { num: 1, label: 'Type' },
    { num: 2, label: 'Market' },
    { num: 3, label: 'Risk' },
    { num: 4, label: 'Review' }
  ];

  const strategies = [
    { id: 'SIGNAL', title: 'Signal Bot', desc: 'Real-time Webhook execution (TV Alerts)', icon: 'fa-bolt', color: 'text-yellow-500' },
    { id: 'DCA', title: 'DCA Bot', desc: 'Dollar Cost Average entry strategy', icon: 'fa-layer-group', color: 'text-sky-400' },
    { id: 'GRID', title: 'Grid Bot', desc: 'Market making grid in range', icon: 'fa-table-cells', color: 'text-emerald-400' },
  ];

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#0f111a] flex flex-col text-white overflow-hidden">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-[#2d324a]/30 bg-[#1a1d2e]/50 backdrop-blur-md">
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <i className="fa-solid fa-arrow-left text-xl"></i>
        </button>
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-yellow-500">
          {editBot ? 'Modify Signal Bot' : 'Signal Engine Setup'}
        </h2>
        <div className="w-5"></div>
      </div>

      {/* Progress */}
      <div className="px-8 py-6 flex items-center justify-between bg-[#0f111a]">
        {steps.map((s, idx) => (
          <React.Fragment key={s.num}>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-500 ${step >= s.num ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'bg-[#1a1d2e] text-gray-600'}`}>
                {step > s.num ? <i className="fa-solid fa-check"></i> : s.num}
              </div>
              <span className={`text-[9px] mt-2 font-black uppercase tracking-widest ${step >= s.num ? 'text-white' : 'text-gray-600'}`}>{s.label}</span>
            </div>
            {idx < steps.length - 1 && <div className={`flex-1 h-[2px] mx-4 -mt-6 transition-all duration-500 ${step > s.num ? 'bg-yellow-500' : 'bg-[#1a1d2e]'}`}></div>}
          </React.Fragment>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h3 className="text-2xl font-black">Bot Strategy</h3>
              <p className="text-gray-500 text-xs mt-1">Signal Bots use Market Orders for immediate entry</p>
            </div>
            <div className="space-y-4">
              {strategies.map(s => (
                <button key={s.id} onClick={() => { setBotData({...botData, type: s.id as BotType}); nextStep(); }}
                  className={`w-full bg-[#1a1d2e] border-2 text-left p-6 rounded-[2rem] flex items-center space-x-5 transition-all active:scale-[0.98] ${botData.type === s.id ? 'border-yellow-500 shadow-2xl shadow-yellow-500/5' : 'border-[#2d324a]'}`}>
                  <div className={`w-16 h-16 rounded-[1.25rem] bg-[#0f111a] flex items-center justify-center text-3xl ${s.color}`}>
                    <i className={`fa-solid ${s.icon}`}></i>
                  </div>
                  <div>
                    <h4 className="font-black text-lg">{s.title}</h4>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed">{s.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
             <div>
              <h3 className="text-2xl font-black">Exchange & Pair</h3>
              <p className="text-gray-500 text-xs mt-1">Select the execution venue for signals</p>
            </div>
            <div className="space-y-5">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Select Exchange</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['BINANCE', 'HYPERLIQUID', 'OKX', 'BYBIT'] as Exchange[]).map(ex => (
                    <button key={ex} onClick={() => setBotData({...botData, exchange: ex, pair: EXCHANGE_SYMBOLS[ex][0]})}
                      className={`py-4 rounded-2xl font-black text-[11px] border-2 transition-all ${botData.exchange === ex ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-[#1a1d2e] border-[#2d324a] text-gray-500'}`}>{ex}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Trading Pair</label>
                <div className="grid grid-cols-1 gap-2">
                  {availableSymbols.map(sym => (
                    <button key={sym} onClick={() => setBotData({...botData, pair: sym})}
                      className={`p-4 rounded-2xl text-left font-bold text-sm border-2 transition-all flex justify-between items-center ${botData.pair === sym ? 'border-yellow-500 bg-yellow-500/5' : 'border-[#2d324a] bg-[#1a1d2e]'}`}>
                      <span>{sym}</span>
                      {botData.pair === sym && <i className="fa-solid fa-circle-check text-yellow-500"></i>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={nextStep} className="w-full bg-yellow-500 text-black py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl">Configure Execution</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h3 className="text-2xl font-black">Signal Parameters</h3>
              <p className="text-gray-500 text-xs mt-1">Real-time TP/SL Monitoring (@aggTrade)</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase">Capital (USDT)</label>
                <input type="number" value={botData.capital} onChange={(e) => setBotData({...botData, capital: parseInt(e.target.value)})}
                  className="w-full bg-[#1a1d2e] border-2 border-[#2d324a] rounded-2xl p-4 font-black outline-none focus:border-yellow-500" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase">Leverage</label>
                <select value={botData.leverage} onChange={(e) => setBotData({...botData, leverage: parseInt(e.target.value)})}
                  className="w-full bg-[#1a1d2e] border-2 border-[#2d324a] rounded-2xl p-4 font-black outline-none">
                  {[1, 5, 10, 20, 50, 100].map(v => <option key={v} value={v}>{v}x</option>)}
                </select>
              </div>
            </div>

            {botData.type === 'SIGNAL' && (
              <div className="bg-[#1a1d2e] p-5 rounded-3xl border-2 border-[#2d324a] space-y-4">
                <div className="flex items-center justify-between">
                   <h4 className="font-black text-[11px] uppercase text-yellow-500">Webhook Config</h4>
                   <span className="text-[9px] font-bold text-gray-500 bg-gray-500/10 px-2 py-0.5 rounded">MAX 1 POS</span>
                </div>
                <div className="space-y-2">
                  <div className="p-3 bg-[#0f111a] rounded-xl flex items-center justify-between border border-[#2d324a]">
                    <span className="text-[9px] font-mono text-gray-500 truncate w-4/5">{botData.webhookUrl}</span>
                    <button onClick={() => copyToClipboard(botData.webhookUrl)} className="text-yellow-500"><i className="fa-solid fa-copy"></i></button>
                  </div>
                  <div className="p-3 bg-[#0f111a] rounded-xl border border-[#2d324a]">
                    <textarea readOnly rows={4} value={botData.payloadTemplate} className="w-full bg-transparent text-[9px] font-mono text-gray-500 outline-none resize-none" />
                    <button onClick={() => copyToClipboard(botData.payloadTemplate)} className="mt-2 text-yellow-500 text-[10px] font-bold uppercase"><i className="fa-solid fa-copy mr-1"></i> Copy Payload</button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-emerald-500 uppercase">Real-Time TP (%)</label>
                  <input type="number" step="0.1" value={botData.tp} onChange={(e) => setBotData({...botData, tp: parseFloat(e.target.value)})}
                    className="w-full bg-[#1a1d2e] border-2 border-emerald-500/20 rounded-2xl p-4 font-black" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-rose-500 uppercase">Real-Time SL (%)</label>
                  <input type="number" step="0.1" value={botData.sl} onChange={(e) => setBotData({...botData, sl: parseFloat(e.target.value)})}
                    className="w-full bg-[#1a1d2e] border-2 border-rose-500/20 rounded-2xl p-4 font-black" />
                </div>
              </div>

              <div className="bg-[#1a1d2e] p-5 rounded-3xl border-2 border-[#2d324a]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-black">Trailing Stop Execution</h4>
                    <p className="text-[10px] text-gray-500">Tick-based monitoring via @bookTicker</p>
                  </div>
                  <button onClick={() => setBotData({...botData, trailingEnabled: !botData.trailingEnabled})}
                    className={`w-14 h-8 rounded-full relative transition-all duration-300 ${botData.trailingEnabled ? 'bg-emerald-500' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full transition-all ${botData.trailingEnabled ? 'left-8' : 'left-1.5'}`}></div>
                  </button>
                </div>
                {botData.trailingEnabled && (
                   <div className="flex items-center space-x-4 animate-fade-in">
                     <span className="text-[10px] font-bold text-gray-400 uppercase">Deviance (%)</span>
                     <input type="range" min="0.1" max="2.0" step="0.1" value={botData.trailingCallback} onChange={(e) => setBotData({...botData, trailingCallback: parseFloat(e.target.value)})} className="flex-1 accent-emerald-500" />
                     <span className="text-xs font-black w-8">{botData.trailingCallback}%</span>
                   </div>
                )}
              </div>
            </div>

            <button onClick={nextStep} className="w-full bg-yellow-500 text-black py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest">Verify Strategy</button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-emerald-500/10 border-2 border-emerald-500/20 rounded-3xl p-5">
              <h3 className="text-lg font-black text-emerald-400"><i className="fa-solid fa-shield-check mr-2"></i>Engine Validation</h3>
              <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">
                Platform is monitoring <b>@aggTrade</b> and <b>@bookTicker</b> streams for millisecond-level precision. 
                Any signals received while a position is open will be automatically <b>REJECTED</b> (Max 1 position constraint).
              </p>
            </div>

            <div className="bg-[#1a1d2e] rounded-[2rem] border-2 border-[#2d324a] overflow-hidden">
               <div className="p-6 space-y-4">
                 <div className="flex justify-between items-center py-2 border-b border-[#2d324a]/50">
                   <span className="text-[10px] font-black text-gray-500 uppercase">Order Type</span>
                   <span className="text-xs font-black text-emerald-400 uppercase">Market (Immediate)</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-b border-[#2d324a]/50">
                   <span className="text-[10px] font-black text-gray-500 uppercase">Exchange / Pair</span>
                   <span className="text-xs font-black uppercase">{botData.exchange}: {botData.pair}</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-b border-[#2d324a]/50">
                   <span className="text-[10px] font-black text-gray-500 uppercase">Allocation</span>
                   <span className="text-xs font-black">${botData.capital} ({botData.leverage}x)</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-b border-[#2d324a]/50">
                   <span className="text-[10px] font-black text-gray-500 uppercase">Monitoring</span>
                   <span className="text-xs font-black text-yellow-500">Tick-Based (Candle Independent)</span>
                 </div>
                 <div className="flex justify-between items-center py-2">
                   <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Exit Levels</span>
                   <span className="text-xs font-black text-rose-400">TP {botData.tp}% / SL {botData.sl}%</span>
                 </div>
               </div>
            </div>

            <button onClick={() => { alert('Signal Engine Active. Waiting for Webhooks...'); onClose(); }} 
              className="w-full bg-yellow-500 text-black py-6 rounded-[1.5rem] font-black text-lg uppercase tracking-widest shadow-2xl active:scale-95 transition-transform">
              Activate Signal Bot
            </button>
            <button onClick={prevStep} className="w-full text-gray-600 font-black text-[10px] uppercase tracking-widest py-2">Edit Params</button>
          </div>
        )}
      </div>

      {step > 1 && step < 4 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#0f111a] border-t border-[#2d324a]/50 flex space-x-4">
           <button onClick={prevStep} className="flex-1 bg-[#1a1d2e] border-2 border-[#2d324a] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest">Back</button>
        </div>
      )}
    </div>
  );
};

export default BotBuilder;
