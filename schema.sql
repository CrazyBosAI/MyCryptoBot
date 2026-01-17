
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USER MANAGEMENT
CREATE TYPE user_role AS ENUM ('USER', 'ADMIN', 'SUPERADMIN');
CREATE TYPE sub_status AS ENUM ('FREE', 'PRO', 'ENTERPRISE');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role user_role DEFAULT 'USER',
    subscription sub_status DEFAULT 'FREE',
    referral_code VARCHAR(20) UNIQUE NOT NULL,
    referred_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE
);

-- 2. EXCHANGE CONFIGURATION
CREATE TYPE exchange_provider AS ENUM ('BINANCE', 'HYPERLIQUID', 'BYBIT', 'OKX');

CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    exchange exchange_provider NOT NULL,
    label VARCHAR(100),
    api_key_encrypted TEXT NOT NULL,
    api_secret_encrypted TEXT NOT NULL,
    passphrase_encrypted TEXT, -- Required for OKX
    is_active BOOLEAN DEFAULT true,
    last_verified TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. PORTFOLIO GROUPING
CREATE TABLE portfolios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. BOT CONFIGURATION
CREATE TYPE bot_type AS ENUM ('SIGNAL', 'GRID', 'DCA');
CREATE TYPE bot_status AS ENUM ('ACTIVE', 'PAUSED', 'FAILED', 'INACTIVE');

CREATE TABLE bots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    portfolio_id UUID REFERENCES portfolios(id) ON DELETE SET NULL,
    api_key_id UUID REFERENCES api_keys(id),
    name VARCHAR(100) NOT NULL,
    type bot_type NOT NULL,
    status bot_status DEFAULT 'INACTIVE',
    pair VARCHAR(20) NOT NULL, -- e.g., BTC/USDT
    leverage INTEGER DEFAULT 1,
    capital_allocation NUMERIC(18, 8) NOT NULL,
    
    -- Execution Parameters
    tp_percent NUMERIC(5, 2),
    sl_percent NUMERIC(5, 2),
    trailing_stop_enabled BOOLEAN DEFAULT false,
    trailing_callback NUMERIC(5, 2),
    
    -- Constraint Settings
    max_open_positions INTEGER DEFAULT 1,
    
    -- Metadata
    webhook_secret UUID DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. SIGNAL ENGINE LOGS
CREATE TYPE signal_status AS ENUM ('EXECUTED', 'REJECTED', 'IGNORED', 'ERROR');

CREATE TABLE signal_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bot_id UUID REFERENCES bots(id) ON DELETE CASCADE,
    payload JSONB NOT NULL,
    action VARCHAR(20), -- LONG, SHORT, CLOSE
    status signal_status NOT NULL,
    rejection_reason TEXT,
    latency_ms INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. TRADE HISTORY (Normalized)
CREATE TYPE trade_side AS ENUM ('BUY', 'SELL');

CREATE TABLE trades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bot_id UUID REFERENCES bots(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    exchange_order_id VARCHAR(255),
    pair VARCHAR(20) NOT NULL,
    side trade_side NOT NULL,
    price NUMERIC(18, 8) NOT NULL,
    quantity NUMERIC(18, 8) NOT NULL,
    fee NUMERIC(18, 8),
    fee_asset VARCHAR(10),
    pnl NUMERIC(18, 8), -- Realized PNL for closing trades
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. DIARY ENTRIES
CREATE TABLE trader_diary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    mood_icon VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX idx_bots_user ON bots(user_id);
CREATE INDEX idx_signal_logs_bot ON signal_logs(bot_id);
CREATE INDEX idx_trades_bot ON trades(bot_id);
CREATE INDEX idx_api_keys_user ON api_keys(user_id);
