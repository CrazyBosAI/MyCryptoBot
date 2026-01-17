
export type BotType = 'SIGNAL' | 'GRID' | 'DCA';
export type Exchange = 'BINANCE' | 'HYPERLIQUID' | 'BYBIT' | 'OKX';
export type BotStatus = 'ACTIVE' | 'INACTIVE' | 'PAUSED';

export interface Bot {
  id: string;
  name: string;
  type: BotType;
  pair: string;
  exchange: Exchange;
  status: BotStatus;
  profit: number;
  mdd: number;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  role: 'USER' | 'ADMIN';
  referralCode: string;
  subscriptionStatus: 'FREE' | 'PRO' | 'ENTERPRISE';
}

export interface ApiKey {
  id: string;
  label: string;
  exchange: Exchange;
  maskedKey: string;
  createdAt: string;
}

export interface TradeLog {
  id: string;
  botId: string;
  botName: string;
  pair: string;
  side: 'BUY' | 'SELL';
  price: number;
  amount: number;
  timestamp: string;
  status: 'FILLED' | 'PENDING' | 'CANCELLED';
}
