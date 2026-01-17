
import React, { useState } from 'react';
import { mockUser } from '../services/mockData';

type AdminTab = 'users' | 'stats' | 'referrals' | 'subscriptions' | 'promo' | 'payments' | 'withdrawals';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('stats');
  
  if (mockUser.role !== 'ADMIN') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 animate-fade-in">
        <div className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mb-6 text-rose-500 border border-rose-500/20">
          <i className="fa-solid fa-shield-halved text-3xl"></i>
        </div>
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Access Denied</h2>
        <p className="text-gray-500 text-[10px] mt-2 max-w-xs uppercase font-black tracking-widest leading-relaxed">
          Admin UID {mockUser.id} Unauthorized
        </p>
      </div>
    );
  }

  const RenderStats = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue', val: '$142,500', icon: 'fa-dollar-sign', color: 'text-emerald-400' },
          { label: 'Active Bots', val: '3,450', icon: 'fa-robot', color: 'text-yellow-500' },
          { label: 'Pending WD', val: '12', icon: 'fa-clock', color: 'text-rose-400' },
          { label: 'Sys Load', val: '14%', icon: 'fa-microchip', color: 'text-purple-400' },
        ].map((s, i) => (
          <div key={i} className="bg-[#1a1d2e] p-5 rounded-3xl border border-[#2d324a] shadow-xl">
            <div className={`w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center mb-3 ${s.color}`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{s.label}</p>
            <p className="text-xl font-black text-white mt-1">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] p-6 shadow-2xl">
        <h3 className="text-xs font-black uppercase tracking-widest mb-6 flex justify-between">
          <span>Server Audit Log</span>
          <span className="text-[9px] text-emerald-400 font-black"><i className="fa-solid fa-circle text-[6px] mr-1"></i> LIVE MONITORING</span>
        </h3>
        <div className="space-y-3">
           {[
             { t: '14:20:01', u: 'A9218', a: 'IMPERSONATE', d: 'Admin entered U7573 session' },
             { t: '14:15:32', u: 'SYSTEM', a: 'PRICE_SYNC', d: 'Aggregator recalibrated binance_spot' },
             { t: '13:45:10', u: 'U892', a: 'DEP_SUCCESS', d: 'Received $500 manual USDT TRC20' },
             { t: '13:10:05', u: 'A9218', a: 'SECURITY', d: 'IP 192.168.1.5 blocked after 3 fails' },
           ].map((log, i) => (
             <div key={i} className="flex items-center space-x-4 text-[10px] border-b border-[#2d324a]/30 pb-3 last:border-0">
               <span className="text-gray-500 font-mono w-14">{log.t}</span>
               <span className="bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded font-black w-20 text-center">{log.a}</span>
               <span className="text-white flex-1">{log.d}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  const RenderUsers = () => (
    <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-[#2d324a]/50 flex justify-between items-center bg-[#1c2128]">
        <h3 className="font-black text-white text-xs uppercase tracking-widest">Global User Database</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="text-[9px] text-gray-500 uppercase font-black bg-[#0f111a]">
            <tr>
              <th className="px-6 py-4">User Identity</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Subscription</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2d324a]/30">
            {[
              { email: 'user@example.com', id: 'U7573', status: 'Active', plan: 'PRO' },
              { email: 'whale@vcap.io', id: 'U1102', status: 'Active', plan: 'ENTERPRISE' },
              { email: 'spam_bot@mail.ru', id: 'U6654', status: 'Banned', plan: 'FREE' },
            ].map((u, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-xs font-black text-white">{u.email}</p>
                  <p className="text-[9px] text-gray-500 font-bold uppercase">{u.id}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[9px] font-black uppercase ${u.status === 'Active' ? 'text-emerald-400' : 'text-rose-500'}`}>{u.status}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[8px] font-black px-2 py-1 rounded-lg ${u.plan === 'ENTERPRISE' ? 'bg-purple-500/10 text-purple-400' : 'bg-sky-500/10 text-sky-400'}`}>
                    {u.plan}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    <button title="Login as User" className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-500"><i className="fa-solid fa-user-secret text-[10px]"></i></button>
                    <button title="Edit" className="w-8 h-8 rounded-xl bg-yellow-500/10 text-yellow-500"><i className="fa-solid fa-pen text-[10px]"></i></button>
                    <button title="Restrict" className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-500"><i className="fa-solid fa-ban text-[10px]"></i></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const RenderReferrals = () => (
    <div className="space-y-6">
      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] p-8">
        <h3 className="text-xs font-black uppercase tracking-widest mb-6">Commission Tier Logic</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { l: 'Level 1', p: 15 },
            { l: 'Level 2', p: 5 },
            { l: 'Level 3', p: 2 },
          ].map((lvl, i) => (
            <div key={i} className="bg-[#0f111a] p-5 rounded-2xl border border-[#2d324a] flex flex-col items-center">
              <span className="text-[9px] font-black text-gray-500 uppercase mb-2">{lvl.l}</span>
              <div className="flex items-center space-x-2">
                <input type="number" defaultValue={lvl.p} className="w-16 bg-transparent text-center text-2xl font-black text-yellow-500 outline-none" />
                <span className="text-xl font-black text-gray-700">%</span>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-black text-[10px] uppercase mt-6 shadow-xl">Apply Commission Strategy</button>
      </div>
    </div>
  );

  const RenderSubscriptions = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        { n: 'BASIC', p: 0, c: 'text-gray-400' },
        { n: 'PRO', p: 49, c: 'text-sky-400' },
        { n: 'PREMIUM', p: 99, c: 'text-yellow-500' },
        { n: 'ENTERPRISE', p: 149, c: 'text-purple-400' },
      ].map((plan, i) => (
        <div key={i} className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2rem] p-6 text-center">
          <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${plan.c}`}>{plan.n}</h4>
          <div className="flex items-baseline justify-center space-x-1 mb-6">
            <span className="text-gray-600 text-[10px] font-black">$</span>
            <input type="number" defaultValue={plan.p} className="bg-transparent text-2xl font-black text-white w-16 text-center outline-none" />
          </div>
          <button className="w-full border border-white/10 text-white/40 py-2 rounded-xl text-[9px] font-black uppercase hover:bg-white hover:text-black transition-all">Update</button>
        </div>
      ))}
    </div>
  );

  const menuItems: { id: AdminTab; label: string; icon: string }[] = [
    { id: 'stats', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'users', label: 'Users', icon: 'fa-users-gear' },
    { id: 'referrals', label: 'Referrals', icon: 'fa-people-arrows' },
    { id: 'subscriptions', label: 'Pricing', icon: 'fa-gem' },
    { id: 'payments', label: 'Manual Pay', icon: 'fa-wallet' },
    { id: 'withdrawals', label: 'Payouts', icon: 'fa-money-bill-transfer' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 pb-32 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-white">System Controller</h1>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Admin Session Active: {mockUser.id}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-2xl">
          <span className="text-amber-500 text-[9px] font-black uppercase tracking-widest"><i className="fas fa-shield-halved mr-2"></i>ROOT ACCESS</span>
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto no-scrollbar py-2">
        {menuItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)}
            className={`px-6 py-4 rounded-2xl text-[10px] font-black transition-all flex items-center space-x-3 border ${
              activeTab === item.id ? 'bg-yellow-500 border-yellow-500 text-black shadow-xl scale-105' : 'bg-[#1a1d2e] border-[#2d324a] text-gray-500 hover:text-white'
            }`}>
            <i className={`fa-solid ${item.icon} text-base`}></i>
            <span className="uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'stats' && <RenderStats />}
        {activeTab === 'users' && <RenderUsers />}
        {activeTab === 'referrals' && <RenderReferrals />}
        {activeTab === 'subscriptions' && <RenderSubscriptions />}
        {['payments', 'withdrawals'].includes(activeTab) && (
          <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-[2.5rem] p-16 text-center">
             <i className="fa-solid fa-spinner fa-spin text-2xl text-yellow-500 mb-4"></i>
             <h4 className="text-sm font-black uppercase tracking-widest text-white">Connecting to Gateway...</h4>
             <p className="text-[10px] text-gray-500 font-bold uppercase mt-2">Initializing manual ledger synchronization</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
