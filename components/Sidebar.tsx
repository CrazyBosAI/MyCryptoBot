
import React from 'react';
import { NAVIGATION, THEME } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isAdmin }) => {
  return (
    <div className={`w-64 h-full flex flex-col border-r ${THEME.border} ${THEME.card}`}>
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-sky-500 rounded flex items-center justify-center">
          <i className="fas fa-robot text-white text-lg"></i>
        </div>
        <span className="font-bold text-xl tracking-tight text-white">MyCryptoBot</span>
      </div>
      
      <nav className="flex-1 mt-4 overflow-y-auto custom-scrollbar">
        {NAVIGATION.map((item) => {
          if (item.adminOnly && !isAdmin) return null;
          
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-4 px-6 py-4 transition-colors ${
                isActive ? 'sidebar-item-active' : 'hover:bg-[#1c2128] text-gray-400'
              }`}
            >
              <span className={`text-lg ${isActive ? THEME.accent : ''}`}>{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className={`p-4 border-t ${THEME.border}`}>
        <div className="bg-[#21262d] rounded-lg p-3 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center">
            <i className="fas fa-user text-white"></i>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate text-white">trader@example.com</p>
            <p className="text-xs text-emerald-400">PRO Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
