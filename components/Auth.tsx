
import React, { useState } from 'react';
import { defaultAdmin, defaultUser } from '../services/mockData';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Admin Login Check
    if (email === 'admin@example.com' && password === '123456') {
      onLogin(defaultAdmin);
      return;
    }

    // User Login Check
    if (email === 'user@example.com' && password === 'user') {
      onLogin(defaultUser);
      return;
    }

    setError('Access Denied. Check credentials.');
  };

  return (
    <div className="min-h-screen bg-[#0f111a] flex flex-col p-8 animate-fade-in">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="mb-12 text-center">
          <div className="w-20 h-20 bg-yellow-500 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-yellow-500/20">
            <i className="fa-solid fa-robot text-black text-4xl"></i>
          </div>
          <h1 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">Terminal Access</h1>
          <p className="text-gray-500 text-xs font-black uppercase tracking-widest">Secure Trading Infrastructure</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Identity (Email)</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#1a1d2e] border border-[#2d324a] rounded-2xl p-4 text-white focus:border-yellow-500 outline-none transition-all font-bold"
              placeholder="admin@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Access Token (Password)</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#1a1d2e] border border-[#2d324a] rounded-2xl p-4 text-white focus:border-yellow-500 outline-none transition-all font-bold"
              placeholder="••••••••" />
          </div>
          
          {error && <p className="text-rose-500 text-[10px] font-black uppercase text-center mt-2">{error}</p>}

          <button type="submit" className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-black text-sm uppercase tracking-widest mt-6 shadow-xl active:scale-95 transition-all">
            Initialize Session
          </button>
        </form>

        <div className="mt-12 p-6 bg-white/5 rounded-[2rem] border border-white/10">
          <p className="text-[10px] text-gray-500 font-black uppercase mb-4 tracking-widest border-b border-white/10 pb-2">Pre-configured Gateways</p>
          <div className="space-y-3">
             <div className="flex justify-between items-center">
               <span className="text-[10px] text-amber-500 font-black">ADMIN ACCESS</span>
               <span className="text-[9px] text-white/40 font-mono">admin@example.com / 123456</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="text-[10px] text-sky-400 font-black">USER ACCESS</span>
               <span className="text-[9px] text-white/40 font-mono">user@example.com / user</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
