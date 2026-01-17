
import React from 'react';
import { mockUser } from '../services/mockData';

const Referrals: React.FC = () => {
  const isAdmin = mockUser.role === 'ADMIN';

  // Mock referred users data
  const referredUsers = [
    { email: 'user1@example.com', joined: '2024-01-15', reward: '$12.50' },
    { email: 'traderX@test.com', joined: '2024-02-10', reward: '$8.20' },
    { email: 'crypto_king@web.com', joined: '2024-03-01', reward: '$45.00' },
  ];

  return (
    <div className="p-6 space-y-6 animate-fade-in pb-24">
      <div className="flex justify-between items-center px-2">
        <div>
          <h1 className="text-2xl font-black text-white">Referral Program</h1>
          <p className="text-gray-500 text-xs">Invite friends and earn trading commission rewards</p>
        </div>
      </div>

      {/* Referral Code Card */}
      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Your Invitation Code</p>
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-[#0f111a] border border-[#2d324a] rounded-2xl px-5 py-3 text-xl font-black text-yellow-500 flex-1 flex justify-between items-center">
              <span>{mockUser.referralCode}</span>
              <button onClick={() => { navigator.clipboard.writeText(mockUser.referralCode); alert('Copied!'); }} className="text-gray-500 hover:text-white transition-colors">
                <i className="fa-regular fa-copy"></i>
              </button>
            </div>
            <button className="bg-yellow-500 text-black w-12 h-12 rounded-2xl flex items-center justify-center active:scale-95 transition-transform">
              <i className="fa-solid fa-share-nodes"></i>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0f111a]/50 p-4 rounded-2xl">
              <p className="text-[9px] text-gray-500 uppercase font-bold">Total Earned</p>
              <p className="text-lg font-black text-emerald-400">$65.70</p>
            </div>
            <div className="bg-[#0f111a]/50 p-4 rounded-2xl">
              <p className="text-[9px] text-gray-500 uppercase font-bold">Friends Invited</p>
              <p className="text-lg font-black text-white">12</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-5 text-white">
          <i className="fa-solid fa-users text-9xl"></i>
        </div>
      </div>

      {/* Admin Analytics Section */}
      {isAdmin && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 px-2">
            <i className="fa-solid fa-chart-pie text-yellow-500"></i>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Platform Analytics</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
             <div className="bg-[#1a1d2e] p-4 rounded-2xl border border-[#2d324a]">
                <p className="text-[8px] text-gray-500 uppercase font-bold">Conv. Rate</p>
                <p className="text-sm font-bold text-white">8.4%</p>
             </div>
             <div className="bg-[#1a1d2e] p-4 rounded-2xl border border-[#2d324a]">
                <p className="text-[8px] text-gray-500 uppercase font-bold">Active Ref.</p>
                <p className="text-sm font-bold text-white">452</p>
             </div>
             <div className="bg-[#1a1d2e] p-4 rounded-2xl border border-[#2d324a]">
                <p className="text-[8px] text-gray-500 uppercase font-bold">Top Earn</p>
                <p className="text-sm font-bold text-white">$2.4k</p>
             </div>
          </div>
        </div>
      )}

      {/* Referred Users List */}
      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-3xl overflow-hidden">
        <div className="p-5 border-b border-[#2d324a]/50">
          <h3 className="font-bold text-white text-sm">Recent Referrals</h3>
        </div>
        <div className="divide-y divide-[#2d324a]/50">
          {referredUsers.map((user, idx) => (
            <div key={idx} className="p-4 flex justify-between items-center hover:bg-[#0f111a]/20 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-[#0f111a] flex items-center justify-center text-[10px] font-bold text-yellow-500 border border-[#2d324a]">
                  {user.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{user.email}</p>
                  <p className="text-[9px] text-gray-500">Joined: {user.joined}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-emerald-400">+{user.reward}</p>
                <p className="text-[8px] text-gray-500 uppercase font-bold">Commission</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Referrals;
