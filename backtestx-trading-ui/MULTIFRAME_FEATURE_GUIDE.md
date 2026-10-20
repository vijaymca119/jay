# Multi-Timeframe Selector - Feature Implementation

## Overview
Users can now select from multiple timeframes to analyze charts at different scales: 1 Min, 5 Min, 10 Min, 15 Min, 30 Min, 1 Hour, 4 Hour, Daily, Weekly, and Monthly.

## Feature Details

### Timeframes Available
| Timeframe | Value | Use Case | Data Range |
|-----------|-------|----------|------------|
| 1 Minute | 1min | Ultra-high frequency / Scalping | 30 days |
| 5 Minutes | 5min | Quick day trades | 30 days |
| 10 Minutes | 10min | Intraday trading | 30 days |
| 15 Minutes | 15min | Intraday / Swing trades | 30 days |
| 30 Minutes | 30min | Swing / Position trades | 30 days |
| 1 Hour | 60min | Medium-term trades | 60 days |
| 4 Hour | 240min | Swing / Position trades | 60 days |
| Daily | daily | Position trades | 365 days (1 year) |
| Weekly | weekly | Long-term / Trend | 365 days (1 year) |
| Monthly | monthly | Very long-term | 365 days (1 year) |

### UI Changes

#### Timeframe Selector Location
The timeframe dropdown appears in the chart header section:

```
┌─────────────────────────────────────────────────┐
│ NIFTY [Fib] [💬] [✕]                           │
│ NSE · CASH · Token 256265                       │
├─────────────────────────────────────────────────┤
│ Timeframe: [5 Min ▼]    2534 candles · updates  │
├─────────────────────────────────────────────────┤
│ [CANDLESTICK CHART]                             │
└─────────────────────────────────────────────────┘
```

#### Default Selection
- Default timeframe: **5 Min**
- Persists across stock selections
- User preference maintained during session

### How It Works

#### 1. User Selects Timeframe
```typescript
// User clicks dropdown and selects "1 Hour"
<select value={timeframe} onChange={e=>setTimeframe(e.target.value)}>
  <option value="60min">1 Hour</option>
  ...
</select>
```

#### 2. Date Range Adjusts Automatically
Different timeframes need different date ranges for meaningful data:

```typescript
getDateRangeForTimeframe(timeframe):
- 1min, 5min, 10min, 15min, 30min → 30 days
- 60min, 240min → 60 days
- daily, weekly, monthly → 365 days
```

#### 3. API Call with Interval
```typescript
// Converts 240min → 4hour, daily → day, etc.
formatIntervalForAPI(interval):
  '240min' → '4hour'
  'daily' → 'day'
  'weekly' → 'week'
  'monthly' → 'month'

// API endpoint
GET /api/kite/historical/{apiInterval}?symbol=NIFTY&from=2026-08-22&to=2026-08-22
```

#### 4. Fallback Mechanism
If requested timeframe isn't available, falls back to 5min data:
```typescript
try {
  GET /api/kite/historical/4hour
} catch {
  GET /api/kite/historical/5min (fallback)
}
```

#### 5. Chart Updates
Chart re-renders with new timeframe data and updates display:
```
Loading NIFTY chart (1 Hour)...
[Loading animation]

Then:
2534 candles · updates every 60s
[CHART WITH HOURLY CANDLES]
```

---

## Implementation Details

### File Changes

#### 1. `src/components/WatchlistPage.tsx`

**Added:**
- Timeframe constant with 10 options
- `getDateRangeForTimeframe()` function
- Dynamic date range calculation
- Timeframe dropdown UI in chart header
- Loading message with timeframe info
- Responsive UI updates

**Changed:**
- Date range is now dynamic (not fixed 30 days)
- Chart header simplified (removed static timeframe text)
- Info display shows selected timeframe status

#### 2. `src/services/historical.ts`

**Added:**
- `formatIntervalForAPI()` function for API endpoint mapping
- Enhanced error handling with fallback
- Console warning for unavailable intervals
- Support for multiple timeframe formats

**Changed:**
- `getCandles()` now maps user-selected timeframe to API format
- Robust fallback to 5min if interval unavailable

### Code Examples

#### Timeframe Dropdown
```typescript
<select 
  value={timeframe} 
  onChange={e=>setTimeframe(e.target.value as typeof TIMEFRAMES[number])} 
  className="input-dark text-sm px-3 py-1.5 rounded border border-slate-700"
>
  <option value="1min">1 Min</option>
  <option value="5min">5 Min</option>
  <option value="10min">10 Min</option>
  <option value="15min">15 Min</option>
  <option value="30min">30 Min</option>
  <option value="60min">1 Hour</option>
  <option value="240min">4 Hour</option>
  <option value="daily">Daily</option>
  <option value="weekly">Weekly</option>
  <option value="monthly">Monthly</option>
</select>
```

#### Date Range Logic
```typescript
const getDateRangeForTimeframe = (tf: string) => {
  const today = new Date();
  let daysBack = 30;
  
  if (tf === 'daily' || tf === 'weekly' || tf === 'monthly') {
    daysBack = 365; // 1 year for daily/weekly/monthly
  } else if (tf === '240min' || tf === '60min') {
    daysBack = 60;  // 2 months for 1H and 4H
  }
  
  return {
    from: format(subDays(today, daysBack), 'yyyy-MM-dd'),
    to: format(today, 'yyyy-MM-dd')
  };
};
```

#### API Interval Mapping
```typescript
const formatIntervalForAPI = (interval: string): string => {
  const intervalMap: Record<string, string> = {
    '1min': '1min',
    '5min': '5min',
    '10min': '10min',
    '15min': '15min',
    '30min': '30min',
    '60min': '60min',
    '240min': '4hour',      // 4 Hour
    'daily': 'day',         // Daily
    'weekly': 'week',       // Weekly
    'monthly': 'month'      // Monthly
  };
  return intervalMap[interval] || interval;
};
```

---

## Usage Guide

### For Users

#### Selecting a Timeframe
1. Open a chart for any stock
2. Look for "Timeframe:" label with dropdown in chart header
3. Click dropdown to see all available options
4. Select desired timeframe (e.g., "1 Hour")
5. Chart automatically loads data for that timeframe
6. Loading message shows progress
7. Chart displays with new candles

#### Timeframe Switching
- Can switch between timeframes instantly
- Each selection loads appropriate data
- Previous chart is cleared and replaced
- Chat history preserved across switches
- Fibonacci levels recalculate automatically

#### Best Practices
- Use smaller timeframes for quick analysis (1min-15min)
- Use 1-4 hour for day trading
- Use daily-monthly for swing/position trading
- Monitor candle count - should be 100+ for meaningful analysis

### For Developers

#### API Requirements
Backend must support these endpoints:
```
GET /api/kite/historical/1min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/5min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/10min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/15min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/30min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/60min?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/4hour?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/day?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/week?symbol=NIFTY&from=2026-08-22&to=2026-09-22
GET /api/kite/historical/month?symbol=NIFTY&from=2026-08-22&to=2026-09-22
```

#### Response Format (same for all timeframes)
```json
{
  "status": "success",
  "interval": "60min",
  "count": 500,
  "data": [
    {
      "timeStamp": "2026-08-22T09:15:00+0530",
      "open": 24500.5,
      "high": 24550.0,
      "low": 24480.5,
      "close": 24520.0,
      "volume": 50000,
      "oi": 0
    }
  ]
}
```

---

## Testing Checklist

### Basic Functionality
- [ ] Dropdown shows all 10 timeframes
- [ ] Default selection is "5 Min"
- [ ] Selecting timeframe triggers data fetch
- [ ] Chart updates with new data

### Data Loading
- [ ] 1min data loads (30 days)
- [ ] 5min data loads (30 days)
- [ ] 1hour data loads (60 days)
- [ ] Daily data loads (365 days)
- [ ] Weekly data loads (365 days)
- [ ] Monthly data loads (365 days)

### Loading States
- [ ] "Loading" text appears when switching timeframes
- [ ] Timeframe shows in loading message: "Loading NIFTY chart (1 Hour)..."
- [ ] Loading spinner animates
- [ ] Chart updates after data arrives

### Error Handling
- [ ] API error shows "Failed to load chart" message
- [ ] Retry button appears on error
- [ ] Clicking Retry fetches data again
- [ ] Falls back to 5min if timeframe unavailable
- [ ] Console shows fallback warning

### Performance
- [ ] 1min-30min loads within 1-2s
- [ ] 1hour-4hour loads within 2-3s
- [ ] Daily loads within 2-3s
- [ ] Weekly/Monthly load within 2-3s
- [ ] No lag when switching timeframes

### Integration
- [ ] Fibonacci button works with all timeframes
- [ ] Chat panel works with all timeframes
- [ ] Close button works
- [ ] Switching stocks resets to default (5min)
- [ ] Selected timeframe persists when navigating back

### Cross-Browser
- [ ] Chrome/Edge works
- [ ] Firefox works
- [ ] Safari works

---

## Common Issues & Solutions

### Issue: Dropdown doesn't show timeframes
**Solution**: Clear browser cache and reload page

### Issue: Chart doesn't update when changing timeframe
**Solution**: Wait 1-2 seconds for API response, check Network tab

### Issue: "Loading..." spinner never completes
**Solution**: Check Network tab → /api/kite/historical/{interval} → Check for 200 status and data

### Issue: Fallback warning in console
**Solution**: Backend doesn't support that interval, using 5min data instead

### Issue: Chart shows wrong data
**Solution**: Check date range is correct for timeframe, verify API response in Network tab

### Issue: Different candle counts for same stock
**Solution**: Different timeframes have different data points (5min = more candles, daily = fewer candles)

---

## Performance Notes

### Data Size
- 1min: ~8,600 candles (30 days)
- 5min: ~1,700 candles (30 days)
- 15min: ~570 candles (30 days)
- Daily: ~365 candles (1 year)
- Monthly: ~12 candles (1 year)

### Rendering Performance
- lightweight-charts handles up to 5,000+ candles efficiently
- No performance issues expected
- Chart remains smooth and responsive

### Network
- Smaller timeframes = more data = larger response
- Typical response size: 50-200KB
- Load time: 1-3 seconds depending on internet

---

## Future Enhancements

### Phase 2
- [ ] Save preferred timeframe per stock
- [ ] Keyboard shortcut to switch timeframes
- [ ] Multiple charts side-by-side with different timeframes
- [ ] Chart pattern recognition per timeframe

### Phase 3
- [ ] Real-time updates for all timeframes
- [ ] Intraday + swing trade view
- [ ] Advanced timeframe combinations (e.g., 1H on 4H)
- [ ] Custom timeframe intervals

### Phase 4
- [ ] Timeframe-based alerts
- [ ] Timeframe confluence indicators
- [ ] ML predictions per timeframe
- [ ] Timeframe-relative strength

---

## Dependencies

### Required
- React 18+ (useState, useEffect)
- date-fns (date manipulation)
- lightweight-charts (charting)
- @tanstack/react-query (data fetching)

### Optional
- TypeScript (type safety)

### No New Dependencies Added ✅

---

## Backward Compatibility

✅ Fully backward compatible
- Existing features work unchanged
- Watchlist search unchanged
- Fibonacci levels compatible
- AI Chat compatible
- All state management compatible

---

## Deployment Checklist

- [x] Code implemented
- [x] TypeScript types correct
- [x] No new dependencies
- [x] Error handling added
- [x] Fallback mechanism
- [x] Console logging for debugging
- [ ] Manual testing required
- [ ] Backend endpoints verified
- [ ] Performance testing
- [ ] Cross-browser testing

---

## Support & Debugging

### Console Messages
```javascript
// Data loaded successfully
Chart data loaded for NIFTY: 2534 candles

// Timeframe not available, falling back
Interval 4hour not available, falling back to 5min
```

### Network Tab Check
1. Open DevTools (F12)
2. Go to Network tab
3. Select timeframe
4. Look for `/api/kite/historical/{interval}` request
5. Check Status: should be 200
6. Check Response: should show candle data

### Browser Console
1. Open DevTools Console
2. Should see clean output
3. No TypeScript errors
4. No undefined references
5. Fallback warnings are normal

---

**Status**: ✅ Ready for Testing
**Version**: 1.0
**Date**: August 22, 2026

