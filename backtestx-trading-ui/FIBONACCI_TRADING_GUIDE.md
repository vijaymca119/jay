# Multi-Timeframe Trading Chart - Usage Guide

## Quick Start

Once a user selects an instrument from the watchlist, they'll see the enhanced chart interface with:

### 1. Timeframe Selector
```
┌─────────────────┐
│  5MIN (dropdown)│  ← Click to switch timeframes
└─────────────────┘
```

**Available Timeframes:**
- `1MIN` - Ultra-high frequency, great for scalping
- `5MIN` - Default, good for day trading (your current default)
- `15MIN` - Mid-term trades within a day
- `30MIN` - Swing trades, 1-2 days holding
- `60MIN` - Full day perspective
- `DAILY` - Multi-day swing trades
- `WEEKLY` - Long-term position trading
- `MONTHLY` - Very long-term trend analysis

### 2. Fibonacci Toggle Button
```
┌──────────────────┐
│  Fib │ 💬 │ ✕  │  ← Click "Fib" to show/hide levels
└──────────────────┘
```

When enabled, shows 7 Fibonacci retracement levels:
- **0%** (High): Resistance point
- **23.6%**: Shallow retracement, weak support
- **38.2%**: First strong support level
- **50%**: Mid-point, psychological level
- **61.8%**: Major support/resistance (Golden Ratio)
- **78.6%**: Deep retracement, strong support
- **100%** (Low): Support point

**How traders use Fibonacci levels:**
- Price bounces off these levels frequently
- Use 61.8% for entry/stop-loss planning
- Combine with trend lines for confirmation
- More reliable in trending markets

### 3. AI Chat Assistant
```
┌─────────────────────────┐
│ Chart Analysis        💬  │  ← Click message icon to open
├─────────────────────────┤
│ Assistant: The price is  │
│ in an uptrend...        │
│                         │
│ You: What's the support?│
├─────────────────────────┤
│ [Ask about the chart...] │
│                 [Send]  │
└─────────────────────────┘
```

**Chat Features:**
- Ask questions about the current chart
- Get AI-powered technical analysis
- Supports Enter key for quick send
- Messages auto-scroll to latest
- Perfect for learning technical analysis

## Typical Trading Workflows

### Workflow 1: Scalping (1-5 minute trades)
1. Search and select a liquid stock (NIFTY, RELIANCE, etc.)
2. Keep timeframe at **1MIN** or **5MIN**
3. Enable Fibonacci to see micro support/resistance
4. Use AI chat to identify quick reversal points
5. Set tight stop-losses using Fibonacci 38.2%
6. Take profit at next Fibonacci level

### Workflow 2: Day Trading (1-4 hour holds)
1. Select your symbol
2. Switch to **15MIN** or **30MIN** chart
3. Enable Fibonacci on the 1H chart
4. Ask AI: "Where are key support/resistance levels?"
5. Plan entries at 61.8% Fibonacci level
6. Set stops below lower Fibonacci levels

### Workflow 3: Swing Trading (2-10 day holds)
1. Use **DAILY** chart for primary analysis
2. Check **4H** (60MIN) chart for entry confirmation
3. Enable Fibonacci on daily to find key levels
4. Chat: "Is this in a strong uptrend? Where's the target?"
5. Take profit at 161.8% Fibonacci extension (if trending)

### Workflow 4: Position Trading (weeks/months)
1. View **WEEKLY** or **MONTHLY** charts
2. Identify major Fibonacci levels as key targets
3. Use AI to confirm trend strength
4. Plan quarterly/semi-annual moves

## Pro Tips for Fibonacci Trading

### ✅ Do's:
- Use Fibonacci on **multiple timeframes** simultaneously
  - Support on 1H = resistance on 15M
  - Confluence = higher probability
- Combine with volume data
  - Big volume at Fibonacci level = strong level
- Use 61.8% for entry/stop planning (most common)
- Respect the context:
  - Fibonacci works better in **trending markets**
  - Less effective in **sideways/choppy markets**
- Always confirm with price action
  - Candle closes, not just touches

### ❌ Don'ts:
- Don't trade every Fibonacci touch
  - Filter with volume, trend, context
- Don't ignore higher timeframe levels
  - Daily support > 1H resistance always
- Don't use alone without other indicators
  - Combine with moving averages, RSI, MACD
- Don't trade against the trend
  - Use Fibonacci for entries in trend direction
- Don't forget risk management
  - Always set stop-loss below nearest support

## AI Chat Use Cases

The AI chat panel helps with:

### Technical Analysis Questions:
```
User: "Is this in an uptrend?"
AI: Analyzes the candles and confirms trend direction

User: "Where should I place my stop-loss?"
AI: Suggests levels based on Fibonacci + support/resistance

User: "What's the breakout target?"
AI: Calculates based on Fibonacci extensions

User: "Is this a reversal or pullback?"
AI: Confirms pattern and next likely move
```

### Learning Questions:
```
User: "What does Fibonacci mean?"
AI: Explains the 61.8% golden ratio principle

User: "How do I use this in options?"
AI: Suggests delta-hedging at Fibonacci levels

User: "What timeframe should I use?"
AI: Recommends based on your holding period
```

### Market Context:
```
User: "Is today bullish?"
AI: Analyzes daily candles + volume

User: "Where's resistance?"
AI: Identifies key resistance from Fibonacci levels

User: "Should I buy or wait?"
AI: Gives entry/wait recommendation
```

## Integrating with Your Trading Strategy

### For Backtest Panel:
Once you backtest a strategy, verify it works with Fibonacci levels:
```
1. Run backtest on 15MIN chart
2. Switch to 5MIN for confirmation
3. Use Fibonacci to refine entry points
4. Re-run backtest with new levels
```

### For Live Tracking:
Monitor positions against Fibonacci:
```
1. Open a position on 15MIN chart
2. Enable Fibonacci to see profit targets
3. Use 61.8% as initial target
4. Trail stop at 38.2% Fibonacci level
5. Take profit at 161.8% (if extended)
```

### For Options Trading:
Use Fibonacci for strike selection:
```
1. Find call/put option chain
2. View underlying on 1H Fibonacci chart
3. Buy calls near 61.8% level (support→resistance)
4. Buy puts near 38.2% level (resistance→support)
5. Use Fibonacci for profit taking
```

## Performance Notes

- **Chart renders**: 400px height (optimized for visibility)
- **Timeframe switch**: Updates within 60 seconds (auto-refresh)
- **Fibonacci calculation**: Real-time (no lag)
- **Chat responses**: Mock responses (500ms delay simulated)
- **Data freshness**: Every 60 seconds from API

## Keyboard Shortcuts

- **Enter** (in chat): Send message
- **Tab**: Move to next control
- **Click timeframe**: Update chart instantly
- **Click Fib button**: Toggle Fibonacci levels
- **Click chat button**: Toggle chat panel
- **Close (X)**: Return to watchlist

## Future Features Roadmap

- [ ] Actual Fibonacci level visualization on chart
- [ ] Real AI integration (ChatGPT/Claude API)
- [ ] Additional indicators (RSI, MACD, BB)
- [ ] Fibonacci extension targets
- [ ] Support/resistance alerts
- [ ] Chart pattern recognition
- [ ] Volume profile indicator
- [ ] One-click order placement from chart
- [ ] Save chart layouts
- [ ] Compare multiple instruments

## Troubleshooting

### Chart not showing data?
- Wait 60 seconds for API refresh
- Check instrument token is valid
- Ensure timeframe is available for that security

### Fibonacci levels look wrong?
- Check date range includes recent data
- Ensure high/low calculation is correct
- Try different timeframe

### Chat not responding?
- Currently uses mock responses (demo mode)
- Integrate real API for production
- Check browser console for errors

## Next Steps

1. **Test the feature** with a liquid stock (NIFTY, RELIANCE, INFY)
2. **Try different timeframes** and see how levels change
3. **Ask AI questions** to learn technical analysis
4. **Combine with backtests** to verify strategy profitability
5. **Track live trades** using Fibonacci levels from this interface

Enjoy your enhanced trading analysis! 📊📈

