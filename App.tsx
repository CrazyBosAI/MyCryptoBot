
import React, { useState, useRef, useEffect } from 'react';
import ApiBinding from './components/ApiBinding';
import Auth from './components/Auth';
import BotBuilder from './components/BotBuilder';
import BotManager from './components/BotManager';
import Referrals from './components/Referrals';
import UserProfile from './components/UserProfile';
import Dashboard from './components/Dashboard';
import Positions from './components/Positions';
import Orders from './components/Orders';
import SignalLogs from './components/SignalLogs';
import Subscription from './components/Subscription';
import AdminPanel from './components/AdminPanel';
import { Bot, User } from './types';
import { mockUser, setMockUser } from './services/mockData';

interface Portfolio {
  id: string;
  name: string;
  value: number;
  growth: number;
  bots: number;
  icon: string;
  color: string;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCreatingBot, setIsCreatingBot] = useState(false);
  const [editingBot, setEditingBot] = useState<Bot | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(mockUser);
  
  const isAdmin = currentUser.role === 'ADMIN';
  
  // My Portfolios State
  const [portfolios, setPortfolios] = useState<Portfolio[]>([
    { id: 'p1', name: 'Stable Yield', value: 12400, growth: 5.2, bots: 3, icon: 'fa-vault', color: 'text-sky-400' },
    { id: 'p2', name: 'Aggressive Alt', value: 8200, growth: 18.4, bots: 5, icon: 'fa-fire', color: 'text-rose-400' },
    { id: 'p3', name: 'Long Term Hold', value: 24630, growth: 2.1, bots: 1, icon: 'fa-gem', color: 'text-purple-400' },
  ]);

  const [isAddingPortfolio, setIsAddingPortfolio] = useState(false);
  const [newPortfolioName, setNewPortfolioName] = useState('');
  
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [accentColor, setAccentColor] = useState('#f5b300');

  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-yellow', accentColor);
    if (theme === 'light') {
      document.documentElement.style.setProperty('--bg-primary', '#f8fafc');
      document.body.style.backgroundColor = '#f8fafc';
    } else {
      document.documentElement.style.setProperty('--bg-primary', '#0f111a');
      document.body.style.backgroundColor = '#0f111a';
    }
  }, [theme, accentColor]);

  const handleLogin = (user: User) => {
    setMockUser(user);
    setCurrentUser(user);
    setIsLoggedIn(true);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('home');
    setShowUserMenu(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa-home' },
    { id: 'markets', label: 'Markets', icon: 'fa-chart-line' },
    { id: 'trades', label: 'Trades', icon: 'fa-sync-alt' },
    { id: 'bot', label: 'Bot', icon: 'fa-robot' },
    { id: 'assets', label: 'Profile', icon: 'fa-user' },
  ];

  const gridMenu = [
    { label: 'Create Bot', icon: 'fa-plus', color: 'text-yellow-500', action: () => setIsCreatingBot(true) },
    { label: 'Subscription', icon: 'fa-gem', color: 'text-purple-400', action: () => setActiveTab('subscription') },
    { label: 'My Bot', icon: 'fa-robot', color: 'text-sky-400', action: () => setActiveTab('bot') },
    { label: 'Signal Logs', icon: 'fa-file-lines', color: 'text-yellow-500', action: () => setActiveTab('logs') },
    { label: 'Positions', icon: 'fa-arrow-right-arrow-left', color: 'text-emerald-400', action: () => setActiveTab('positions') },
    { label: 'Orders', icon: 'fa-clock-rotate-left', color: 'text-white', action: () => setActiveTab('orders') },
    { label: 'Analytics', icon: 'fa-chart-pie', color: 'text-rose-400', action: () => setActiveTab('analytics') },
    { label: 'API Connect', icon: 'fa-link', color: 'text-yellow-500', action: () => setActiveTab('api_connect') },
    ...(isAdmin ? [{ label: 'Admin Panel', icon: 'fa-shield-halved', color: 'text-amber-500', action: () => setActiveTab('admin') }] : []),
  ];

  if (!isLoggedIn) {
    return <Auth onLogin={handleLogin} />;
  }

  if (isCreatingBot) {
    return <BotBuilder onClose={() => { setIsCreatingBot(false); setEditingBot(null); }} editBot={editingBot} />;
  }

  return (
    <div className={`flex flex-col min-h-screen pb-20 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0f111a]' : 'bg-[#f8fafc]'}`}>
      <header className={`flex justify-between items-center p-4 sticky top-0 backdrop-blur-md z-[60] border-b ${theme === 'dark' ? 'bg-[#0f111a]/80 border-[#2d324a]/30' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center space-x-3">
          {activeTab !== 'home' ? (
            <button onClick={() => setActiveTab('home')} className={`text-xl w-10 h-10 flex items-center justify-center ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              <i className="fa-solid fa-chevron-left"></i>
            </button>
          ) : (
            <div className="flex items-center space-x-3" onClick={() => setShowUserMenu(!showUserMenu)}>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-black font-bold shadow-lg cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >{currentUser.email.charAt(0).toUpperCase()}</div>
              <div className="flex flex-col cursor-pointer">
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accentColor }}>{isAdmin ? 'Admin Console' : 'MyCryptoBot'}</span>
                <span className={`text-xs font-black uppercase truncate w-24 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{currentUser.id}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex space-x-4 items-center">
          <button onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')} className="text-lg text-gray-400"><i className={`fa-solid ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i></button>
          <button className="text-lg text-gray-400"><i className="fa-solid fa-bell"></i></button>
        </div>

        {showUserMenu && (
          <div ref={userMenuRef} className={`absolute top-16 left-4 w-72 border rounded-3xl shadow-2xl z-[100] overflow-hidden ${theme === 'dark' ? 'bg-[#1a1d2e] border-[#2d324a]' : 'bg-white border-slate-200'}`}>
            <div className={`p-5 border-b ${theme === 'dark' ? 'bg-[#2d324a]/30 border-[#2d324a]/50' : 'bg-slate-50 border-slate-100'}`}>
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-black font-black text-xl" style={{ backgroundColor: accentColor }}>{currentUser.email.charAt(0).toUpperCase()}</div>
                  <div>
                    <h4 className={`font-bold text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{currentUser.email}</h4>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">{currentUser.subscriptionStatus}</p>
                  </div>
               </div>
            </div>
            <div className="p-2 space-y-1">
              {isAdmin && (
                <button onClick={() => {setActiveTab('admin'); setShowUserMenu(false);}} className="w-full flex items-center space-x-4 p-3 rounded-2xl text-amber-500 hover:bg-amber-500/5">
                  <i className="fa-solid fa-shield-halved w-5"></i>
                  <span className="text-xs font-bold uppercase tracking-widest">Admin Dashboard</span>
                </button>
              )}
              <button onClick={() => {setActiveTab('assets'); setShowUserMenu(false);}} className={`w-full flex items-center space-x-4 p-3 rounded-2xl ${theme === 'dark' ? 'text-white hover:bg-white/5' : 'text-slate-700 hover:bg-slate-100'}`}>
                <i className="fa-solid fa-user-gear w-5"></i>
                <span className="text-xs font-bold uppercase tracking-widest">Profile Settings</span>
              </button>
              <button onClick={handleLogout} className="w-full flex items-center space-x-4 p-3 text-rose-500 hover:bg-rose-500/5 rounded-2xl mt-4">
                <i className="fa-solid fa-right-from-bracket w-5"></i>
                <span className="text-xs font-bold uppercase tracking-widest">Logout</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="px-4 animate-fade-in">
            <section className="mt-4">
              <div className="banner-gradient rounded-3xl p-6 relative overflow-hidden flex justify-between shadow-2xl">
                <div className="z-10">
                  <h3 className="text-xl font-black text-white leading-tight uppercase">Elite Trading Pass</h3>
                  <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mt-1">Full AI access activated</p>
                  <button onClick={() => setActiveTab('subscription')} className="bg-white text-black px-6 py-2 rounded-xl mt-4 font-black text-[10px] uppercase shadow-xl">Upgrade</button>
                </div>
                <i className="fa-solid fa-bolt-lightning absolute right-[-20px] bottom-[-20px] text-[150px] text-white/10 rotate-12"></i>
              </div>
            </section>

            <section className="grid grid-cols-4 gap-y-8 gap-x-2 py-8">
              {gridMenu.map((item, idx) => (
                <div key={idx} onClick={item.action} className="flex flex-col items-center text-center space-y-2 cursor-pointer group">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-xl shadow-lg transition-transform group-active:scale-90 ${theme === 'dark' ? 'bg-[#1a1d2e] border-[#2d324a]' : 'bg-white border-slate-200'} ${item.color}`}>
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>{item.label}</span>
                </div>
              ))}
            </section>

            <section className={`rounded-[2rem] p-6 border ${theme === 'dark' ? 'bg-[#1a1d2e] border-[#2d324a]' : 'bg-white border-slate-200 shadow-sm'}`}>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Total Balance</h4>
              <p className={`text-4xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>$45,230<span className="text-xl opacity-30">.00</span></p>
            </section>
          </div>
        )}

        {activeTab === 'admin' && <AdminPanel />}
        {activeTab === 'assets' && <UserProfile onLogout={handleLogout} currentTheme={theme} setGlobalTheme={setTheme} currentAccent={accentColor} setGlobalAccent={setAccentColor} />}
        {activeTab === 'bot' && <BotManager onEditBot={() => {}} />}
        {activeTab === 'analytics' && <Dashboard />}
        {activeTab === 'subscription' && <Subscription />}
        {activeTab === 'logs' && <SignalLogs />}
        {activeTab === 'positions' && <Positions />}
        {activeTab === 'orders' && <Orders />}
        {activeTab === 'referrals' && <Referrals />}
        {activeTab === 'api_connect' && <ApiBinding />}
      </main>

      <nav className={`fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around z-[100] border-t ${theme === 'dark' ? 'bg-[#1a1d2e] border-[#2d324a]/50' : 'bg-white border-slate-200'}`}>
        {navItems.map((item) => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center space-y-1 w-full py-2 transition-all ${activeTab === item.id ? 'scale-110 opacity-100' : 'opacity-40'}`} style={{ color: activeTab === item.id ? accentColor : '#9ca3af' }}>
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            <span className="text-[8px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
