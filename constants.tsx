
import React from 'react';

export const THEME = {
  bg: 'bg-[#0d1117]',
  card: 'bg-[#161b22]',
  border: 'border-[#30363d]',
  accent: 'text-sky-400',
  accentBg: 'bg-sky-400',
  success: 'text-emerald-400',
  danger: 'text-rose-400',
};

export const NAVIGATION = [
  { id: 'dashboard', label: 'Dashboard', icon: <i className="fas fa-th-large"></i> },
  { id: 'bots', label: 'My Bots', icon: <i className="fas fa-robot"></i> },
  { id: 'signals', label: 'Signal Center', icon: <i className="fas fa-broadcast-tower"></i> },
  { id: 'exchanges', label: 'Exchanges', icon: <i className="fas fa-exchange-alt"></i> },
  { id: 'referrals', label: 'Referrals', icon: <i className="fas fa-users"></i> },
  { id: 'admin', label: 'Admin Panel', icon: <i className="fas fa-user-shield"></i>, adminOnly: true },
];
