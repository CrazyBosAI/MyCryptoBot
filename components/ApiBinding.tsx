
import React, { useState, useEffect } from 'react';
import { Exchange, ApiKey } from '../types';
import { mockApiKeys } from '../services/mockData';

const ApiBinding: React.FC = () => {
  const [keys, setKeys] = useState<ApiKey[]>(mockApiKeys);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedExchange, setSelectedExchange] = useState<Exchange | ''>('');
  const [testStatus, setTestStatus] = useState<'IDLE' | 'TESTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [errorMessage, setErrorMessage] = useState('');

  const exchanges: { id: Exchange; name: string; icon: string; color: string; desc: string }[] = [
    { id: 'BINANCE', name: 'Binance', icon: 'fa-brands fa-bitcoin', color: 'text-yellow-500', desc: 'Support Spot & Futures' },
    { id: 'HYPERLIQUID', icon: 'fa-solid fa-droplet', name: 'Hyperliquid', color: 'text-sky-400', desc: 'DEX L1 Perp Trading' },
    { id: 'OKX', icon: 'fa-solid fa-cube', name: 'OKX', color: 'text-white', desc: 'Global Derivatives' },
    { id: 'BYBIT', icon: 'fa-solid fa-bolt-lightning', name: 'Bybit', color: 'text-orange-400', desc: 'Fast Execution Engine' },
  ];

  const handleTestConnection = async () => {
    setTestStatus('TESTING');
    await new Promise(resolve => setTimeout(resolve, 1500));
    const success = Math.random() > 0.2;
    if (success) {
      setTestStatus('SUCCESS');
    } else {
      setTestStatus('ERROR');
      setErrorMessage('Invalid credentials or IP restricted.');
    }
  };

  const platformIPs = "18.234.12.55, 3.88.192.11, 54.162.2.19";

  return (
    <div className="p-4 space-y-4 animate-fade-in pb-24">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">API Connect</h2>
          <p className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">Manage your exchange keys</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-yellow-500 text-black w-10 h-10 rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-[#1a1d2e] p-3 rounded-2xl border border-[#2d324a] flex items-center space-x-3">
          <div className="w-7 h-7 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <i className="fa-solid fa-circle-check text-[10px]"></i>
          </div>
          <div>
            <p className="text-base font-black text-white">{keys.length}</p>
            <p className="text-[7px] text-gray-500 font-bold uppercase">Keys</p>
          </div>
        </div>
        <div className="bg-[#1a1d2e] p-3 rounded-2xl border border-[#2d324a] flex items-center space-x-3">
          <div className="w-7 h-7 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
            <i className="fa-solid fa-shield-halved text-[10px]"></i>
          </div>
          <div>
            <p className="text-base font-black text-white">AES</p>
            <p className="text-[7px] text-gray-500 font-bold uppercase">Security</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {keys.map((key) => (
          <div key={key.id} className="bg-[#1a1d2e] border border-[#2d324a] rounded-2xl p-4 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#0f111a] border border-[#2d324a] flex items-center justify-center text-base">
                  <i className={exchanges.find(e => e.id === key.exchange)?.icon + ' ' + (exchanges.find(e => e.id === key.exchange)?.color || 'text-white')}></i>
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">{key.label}</h4>
                  <p className="text-[8px] text-gray-500 font-bold">{key.maskedKey}</p>
                </div>
              </div>
              <button className="text-gray-600 p-2"><i className="fa-solid fa-gear"></i></button>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-end animate-fade-in">
          <div className="w-full bg-[#1a1d2e] rounded-t-[2.5rem] px-6 pt-6 pb-10 border-t border-[#2d324a] max-h-[92vh] overflow-y-auto no-scrollbar">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-white uppercase tracking-tighter">Add API Key</h3>
              <button onClick={() => {setIsAdding(false); setSelectedExchange(''); setTestStatus('IDLE');}} className="w-8 h-8 rounded-full bg-[#0f111a] flex items-center justify-center text-gray-500 border border-[#2d324a]">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {!selectedExchange ? (
              <div className="grid grid-cols-1 gap-3 pb-4">
                {exchanges.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setSelectedExchange(ex.id)}
                    className="flex items-center p-4 bg-[#0f111a] border border-[#2d324a] rounded-2xl space-x-4 active:border-yellow-500"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#1a1d2e] flex items-center justify-center text-2xl">
                      <i className={`${ex.icon} ${ex.color}`}></i>
                    </div>
                    <div>
                      <span className="text-xs font-black text-white block uppercase tracking-wider">{ex.name}</span>
                      <span className="text-[9px] font-bold text-gray-500 uppercase">{ex.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-yellow-500/5 border border-yellow-500/20 p-3 rounded-xl">
                  <div className="flex items-center justify-between bg-[#0f111a] p-2 rounded-lg border border-[#2d324a]">
                    <span className="text-[8px] font-mono text-gray-500 overflow-x-auto whitespace-nowrap mr-2">{platformIPs}</span>
                    <button onClick={() => {navigator.clipboard.writeText(platformIPs); alert('Copied!')}} className="text-yellow-500 shrink-0">
                      <i className="fa-solid fa-copy text-xs"></i>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Label</label>
                    <input type="text" className="w-full bg-[#0f111a] border border-[#2d324a] rounded-xl p-3 text-white text-xs focus:border-yellow-500 outline-none" placeholder="e.g. Main Binance" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">API Key</label>
                    <input type="text" className="w-full bg-[#0f111a] border border-[#2d324a] rounded-xl p-3 text-white text-xs font-mono" placeholder="Paste API Key" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Secret Key</label>
                    <input type="password" className="w-full bg-[#0f111a] border border-[#2d324a] rounded-xl p-3 text-white text-xs font-mono" placeholder="Paste Secret Key" />
                  </div>

                  {testStatus === 'ERROR' && (
                    <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
                       <p className="text-rose-500 text-[9px] font-bold">{errorMessage}</p>
                    </div>
                  )}

                  {testStatus === 'SUCCESS' && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center space-x-2">
                       <i className="fa-solid fa-circle-check text-emerald-500 text-[10px]"></i>
                       <p className="text-emerald-500 text-[9px] font-black uppercase">Verified Successfully</p>
                    </div>
                  )}

                  <div className="flex space-x-2 pt-4">
                    <button 
                      onClick={handleTestConnection}
                      disabled={testStatus === 'TESTING' || testStatus === 'SUCCESS'}
                      className={`flex-1 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest border border-[#2d324a] transition-all ${
                        testStatus === 'TESTING' ? 'bg-[#1a1d2e] opacity-50' : 'bg-[#1a1d2e] text-white active:scale-95'
                      }`}
                    >
                      {testStatus === 'TESTING' ? 'Testing...' : 'Test API'}
                    </button>
                    
                    <button 
                      disabled={testStatus !== 'SUCCESS'}
                      onClick={() => { setIsAdding(false); setSelectedExchange(''); setTestStatus('IDLE'); }}
                      className={`flex-[1.5] py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                        testStatus === 'SUCCESS' ? 'bg-yellow-500 text-black active:scale-95 shadow-lg' : 'bg-gray-800 text-gray-500'
                      }`}
                    >
                      Save API Key
                    </button>
                  </div>
                  
                  <button onClick={() => setSelectedExchange('')} className="w-full text-center text-[9px] font-black text-gray-600 uppercase tracking-widest py-1">Change Exchange</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApiBinding;
