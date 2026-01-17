
import React from 'react';
import { mockUser } from '../services/mockData';

interface UserProfileProps {
  onLogout: () => void;
  currentTheme: 'light' | 'dark';
  setGlobalTheme: (theme: 'light' | 'dark') => void;
  currentAccent: string;
  setGlobalAccent: (color: string) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onLogout, currentTheme, setGlobalTheme, currentAccent, setGlobalAccent }) => {
  const accentOptions = [
    { name: 'Yellow', color: '#f5b300' },
    { name: 'Emerald', color: '#10b981' },
    { name: 'Sky', color: '#0ea5e9' },
    { name: 'Rose', color: '#f43f5e' },
    { name: 'Purple', color: '#a855f7' },
  ];

  const isDark = currentTheme === 'dark';

  return (
    <div className="p-6 space-y-8 animate-fade-in pb-24">
      <div className="flex flex-col items-center py-6">
        <div 
          className="w-24 h-24 rounded-3xl flex items-center justify-center text-black text-4xl font-black mb-4 shadow-xl transition-all"
          style={{ backgroundColor: currentAccent, boxShadow: `0 20px 25px -5px ${currentAccent}33` }}
        >
          {mockUser.email.charAt(0).toUpperCase()}
        </div>
        <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{mockUser.email}</h2>
        <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase mt-2 border border-yellow-500/20">
          {mockUser.subscriptionStatus} Member
        </span>
      </div>

      {/* Theme Section */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Theme & Appearance</h3>
        <div className={`border rounded-3xl p-5 space-y-6 transition-colors ${isDark ? 'bg-[#1a1d2e] border-[#2d324a]' : 'bg-white border-slate-200 shadow-sm'}`}>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <i className={`fa-solid ${isDark ? 'fa-moon' : 'fa-sun'} text-gray-500 w-5`}></i>
              <span className={`font-medium text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Display Mode</span>
            </div>
            <div className={`flex p-1 rounded-xl border transition-colors ${isDark ? 'bg-[#0f111a] border-[#2d324a]' : 'bg-slate-100 border-slate-200'}`}>
              <button 
                onClick={() => setGlobalTheme('light')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${currentTheme === 'light' ? 'bg-white text-black shadow-sm' : 'text-gray-500'}`}
              >
                LIGHT
              </button>
              <button 
                onClick={() => setGlobalTheme('dark')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${currentTheme === 'dark' ? 'bg-white text-black shadow-sm' : 'text-gray-500'}`}
              >
                DARK
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <p className={`text-[11px] font-bold uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Accent Color</p>
            <div className="flex justify-between items-center">
              {accentOptions.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => setGlobalAccent(opt.color)}
                  className={`w-8 h-8 rounded-full border-2 transition-all transform active:scale-90 ${currentAccent === opt.color ? 'border-white scale-110 ring-2 ring-yellow-500/20' : 'border-transparent'}`}
                  style={{ backgroundColor: opt.color }}
                  title={opt.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">Account Security</h3>
        <div className={`border rounded-3xl divide-y transition-colors ${isDark ? 'bg-[#1a1d2e] border-[#2d324a] divide-[#2d324a]/50' : 'bg-white border-slate-200 divide-slate-100 shadow-sm'}`}>
          <button className="w-full flex items-center justify-between p-5 hover:bg-black/5 transition-colors">
            <div className="flex items-center space-x-4">
              <i className="fa-solid fa-lock text-gray-500 w-5"></i>
              <span className={`font-medium text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Change Password</span>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
          </button>
          <button className="w-full flex items-center justify-between p-5 hover:bg-black/5 transition-colors">
            <div className="flex items-center space-x-4">
              <i className="fa-solid fa-shield-halved text-gray-500 w-5"></i>
              <span className={`font-medium text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Two-Factor Auth</span>
            </div>
            <span className="text-rose-500 text-[10px] font-bold">OFF</span>
          </button>
        </div>
      </div>

      <div className="pt-4">
        <button 
          onClick={onLogout}
          className="w-full bg-rose-500/10 text-rose-500 border border-rose-500/20 py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 active:scale-95 transition-transform"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>Logout Session</span>
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
