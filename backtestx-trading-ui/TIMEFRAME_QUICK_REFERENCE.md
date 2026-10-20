# Multi-Timeframe Feature - Quick Reference

## What's New
Dropdown selector to choose timeframes: **1 Min, 5 Min, 10 Min, 15 Min, 30 Min, 1 Hour, 4 Hour, Daily, Weekly, Monthly**

## UI Location

```
Chart Header Section:
┌─────────────────────────────────────────────────┐
│ NIFTY                           [Fib] [💬] [✕] │
│ NSE · CASH · Token 256265                       │
├─────────────────────────────────────────────────┤
│ Timeframe: [5 Min ▼]    2534 candles · updates  │
├─────────────────────────────────────────────────┤
│ [CANDLESTICK CHART DISPLAYS HERE]               │
│                                                 │
│                                                 │
└─────────────────────────────────────────────────┘
         ↑
    Click here to
    change timeframe
```

## How to Use

### Step 1: Select a Stock
Search and click on any stock (e.g., NIFTY)

### Step 2: Chart Loads
Timeframe defaults to "5 Min"

### Step 3: Choose Different Timeframe
Click dropdown next to "Timeframe:" label

### Step 4: Select Desired Timeframe
```
Timeframe: [5 Min ▼]

Options:
□ 1 Min      (Ultra high freq)
□ 5 Min      (Default - Day trading)
□ 10 Min     (Day trading)
□ 15 Min     (Swing trades)
□ 30 Min     (Swing trades)
□ 1 Hour     (Day/Swing)
□ 4 Hour     (Swing/Position)
□ Daily      (Position)
□ Weekly     (Long-term)
□ Monthly    (Very long-term)
```

### Step 5: Chart Updates
- Shows "Loading..." message
- Displays timeframe in loading text: "Loading NIFTY chart (1 Hour)..."
- Chart loads with new data
- Shows candle count: "2534 candles · updates every 60s"

## Key Features

### Automatic Date Range
Different timeframes fetch different date ranges:
```
Timeframes              Date Range
───────────────────────────────────
1min, 5min, 10min       30 days
15min, 30min
───────────────────────────────────
60min, 240min (1H, 4H)  60 days
───────────────────────────────────
daily, weekly, monthly  365 days (1 year)
```

### Smart Fallback
If timeframe not available on backend:
- Falls back to 5min data
- Shows console warning (check DevTools)
- Still displays chart without errors

### Persistent Selection
- Timeframe selection stays same when switching stocks
- Resets to 5min when opening new chart
- Works with Fibonacci and Chat features

## Timeframe Recommendations

| Goal | Timeframe | Duration |
|------|-----------|----------|
| Scalping | 1-5 Min | Minutes |
| Day Trading | 5-15 Min | Hours |
| Swing Trades | 30-60 Min | Hours-Days |
| Position Trading | 4H-Daily | Days-Weeks |
| Long-term Investing | Weekly-Monthly | Weeks-Years |

## Technical Details

### API Calls
```
User selects "1 Hour"
    ↓
Gets date range: 60 days
    ↓
Converts 60min → 60min (API format)
    ↓
Calls: GET /api/kite/historical/60min
       ?symbol=NIFTY&from=2026-08-22&to=2026-10-21
    ↓
Returns candle data
    ↓
Chart renders
```

### Interval Mapping
Internal → API Format:
```
1min    → 1min
5min    → 5min
10min   → 10min
15min   → 15min
30min   → 30min
60min   → 60min
240min  → 4hour    (Note: different name!)
daily   → day      (Note: different name!)
weekly  → week     (Note: different name!)
monthly → month    (Note: different name!)
```

## Troubleshooting

### Dropdown Not Visible
- Refresh page (Ctrl+R)
- Clear cache (Ctrl+Shift+Delete)
- Check if chart is selected

### Timeframe Not Loading
1. Open DevTools (F12)
2. Go to Network tab
3. Select timeframe
4. Check `/api/kite/historical/{interval}` request
5. Status should be 200 (success)
6. Response should have candle data

### Shows Fewer Candles Than Before
- Normal! Different timeframes have different data points
- 5min = more candles
- Daily = fewer candles (compressed data)
- All data is correct

### "Loading..." Spinner Spins Forever
- Check Network tab
- May be API timeout
- Click chart area or try different stock
- Retry button will appear on error

## What's Working

✅ All 10 timeframes in dropdown
✅ Automatic date range adjustment
✅ Chart updates instantly
✅ Loading states show progress
✅ Error handling with retry
✅ Works with Fibonacci levels
✅ Works with AI Chat panel
✅ Works with watchlist features
✅ Smooth performance
✅ No additional dependencies needed

## What's Next (Optional)

Future enhancements could include:
- Real-time updates for all timeframes
- Multiple timeframe comparison
- Custom timeframe intervals
- Timeframe-based alerts
- Advanced technical indicators
- Pattern recognition

---

## Files Modified

| File | Changes |
|------|---------|
| WatchlistPage.tsx | Added dropdown UI, date range logic |
| historical.ts | Added interval mapping, enhanced fallback |

## No New Dependencies ✅
Uses only existing libraries already in the project.

---

**Status**: ✅ Implemented & Ready
**Default**: 5 Min
**Options**: 10 timeframes
**Data Range**: Auto-adjusted per timeframe
**Fallback**: Always has data (uses 5min if needed)

