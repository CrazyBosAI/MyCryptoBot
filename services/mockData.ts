
import { Bot, User, ApiKey, TradeLog } from '../types';

export const defaultAdmin: User = {
  id: 'A9218',
  email: 'admin@example.com',
  role: 'ADMIN',
  referralCode: 'BOSS2025',
  subscriptionStatus: 'ENTERPRISE'
};

export const defaultUser: User = {
  id: 'U7573',
  email: 'user@example.com',
  role: 'USER',
  referralCode: 'CRYPTO2025',
  subscriptionStatus: 'PRO'
};

// Global active user state simulation
export let mockUser: User = defaultUser;

export const setMockUser = (user: User) => {
  mockUser = user;
};

export const mockBots: Bot[] = [
  { id: 'b1', name: 'BTC Scalper', type: 'DCA', pair: 'BTC/USDT', exchange: 'BINANCE', status: 'ACTIVE', profit: 12.5, mdd: 2.1, createdAt: '2023-10-01' },
  { id: 'b2', name: 'ETH Grid King', type: 'GRID', pair: 'ETH/USDT', exchange: 'HYPERLIQUID', status: 'ACTIVE', profit: 8.2, mdd: 1.5, createdAt: '2023-11-15' },
  { id: 'b3', name: 'Solana Signal', type: 'SIGNAL', pair: 'SOL/USDT', exchange: 'BINANCE', status: 'INACTIVE', profit: -2.4, mdd: 5.0, createdAt: '2024-01-10' },
];

export const mockApiKeys: ApiKey[] = [
  { id: 'k1', label: 'Binance Main', exchange: 'BINANCE', maskedKey: 'AK...4x91', createdAt: '2023-12-01' },
  { id: 'k2', label: 'Hyperliquid Perp', exchange: 'HYPERLIQUID', maskedKey: '0x...8E21', createdAt: '2024-02-14' },
];

export const mockTradeLogs: TradeLog[] = [
  { id: 'l1', botId: 'b1', botName: 'BTC Scalper', pair: 'BTC/USDT', side: 'BUY', price: 64200.50, amount: 0.05, timestamp: '2024-03-15 10:20:11', status: 'FILLED' },
  { id: 'l2', botId: 'b1', botName: 'BTC Scalper', pair: 'BTC/USDT', side: 'SELL', price: 64550.20, amount: 0.05, timestamp: '2024-03-15 14:45:00', status: 'FILLED' },
  { id: 'l3', botId: 'b2', botName: 'ETH Grid King', pair: 'ETH/USDT', side: 'BUY', price: 3450.00, amount: 1.2, timestamp: '2024-03-15 16:30:22', status: 'FILLED' },
];
