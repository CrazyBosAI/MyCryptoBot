
# Redis Architecture Specification

## 1. Pub/Sub Channels
- `signals:incoming`: Raw webhooks from external sources (TradingView).
- `execution:status`: Updates from workers back to the UI/Database.
- `system:alerts`: Critical system-wide notifications.

## 2. Key-Value Storage (Caching)
| Key Pattern | Description | TTL |
|-------------|-------------|-----|
| `bot:{uuid}:config` | Cached JSON of bot settings for execution workers. | 1 Hour |
| `user:{uuid}:limits` | Current API rate-limit usage count. | 1 Minute |
| `price:{pair}:latest` | Latest price from exchange WebSocket streams. | 5 Seconds |

## 3. Worker Logic (Pseudocode)
```javascript
// Worker listening to signals:incoming
redis.subscribe('signals:incoming', async (message) => {
    const signal = JSON.parse(message);
    const bot = await getCachedBot(signal.bot_id);
    
    // Check constraint: Max 1 Position
    const openPos = await redis.get(`bot:${bot.id}:active_position`);
    if (openPos && signal.action !== 'CLOSE') {
        return rejectSignal(bot.id, 'Max 1 Position Active');
    }
    
    // Proceed to exchange execution...
});
```
