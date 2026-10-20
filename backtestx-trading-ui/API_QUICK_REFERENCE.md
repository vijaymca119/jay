# API Update - Quick Reference

## Core Change
✅ Updated to use dynamic `interval` query parameter instead of hardcoded in URL path

---

## Before vs After

### Before
```javascript
// Interval in URL path
/api/kite/historical/5min?symbol=NIFTY&from=2024-01-01&to=2024-01-31
/api/kite/historical/60min?symbol=NIFTY&from=2024-01-01&to=2024-01-31
/api/kite/historical/day?symbol=NIFTY&from=2024-01-01&to=2024-01-31
```

### After
```javascript
// Interval as query parameter
/api/kite/historical/data?symbol=NIFTY&interval=5minute&from=2024-01-01&to=2024-01-31
/api/kite/historical/data?symbol=NIFTY&interval=60minute&from=2024-01-01&to=2024-01-31
/api/kite/historical/data?symbol=NIFTY&interval=day&from=2024-01-01&to=2024-01-31
```

---

## Interval Format Mapping

| Used in Frontend | Sent to Backend |
|------------------|-----------------|
| 1min | 1minute |
| 5min | 5minute |
| 10min | 10minute |
| 15min | 15minute |
| 30min | 30minute |
| 60min | 60minute |
| 240min | 4hour |
| daily | day |
| weekly | week |
| monthly | month |

---

## API Endpoint Details

### Single Flexible Endpoint
```
GET /api/kite/historical/data
```

### Required Parameters
```
?symbol=NIFTY              // Stock symbol
&interval=5minute          // Candle interval (DYNAMIC)
&from=2024-01-01           // Start date
&to=2024-01-31             // End date
```

### Optional Parameters
```
&exchange=NSE              // Stock exchange
&instrumentType=EQUITY     // Instrument type
&token=123456              // Token ID (alternative to symbol)
```

### Complete Example
```
GET /api/kite/historical/data?symbol=RELIANCE&interval=60minute&from=2024-01-01&to=2024-01-31&exchange=NSE
```

---

## Code Implementation

### Updated Functions in `/src/services/historical.ts`

```typescript
// Function 1: 5-minute candles
export const get5MinCandles = async (
    symbol: string,
    from: string,
    to: string,
    opts?: { exchange?: string; instrumentType?: string }
): Promise<Candle[]> => {
    const sp = new URLSearchParams({ 
        symbol, from, to, 
        interval: '5minute'  // ← Dynamic parameter
    });
    // Call: /api/kite/historical/data?symbol=...&from=...&to=...&interval=5minute
}

// Function 2: Any interval
export const getCandles = async (
    symbol: string,
    interval: string,      // ← User selects this
    from: string,
    to: string,
    opts?: { exchange?: string; instrumentType?: string }
): Promise<Candle[]> => {
    const sp = new URLSearchParams({ 
        symbol, from, to,
        interval: formatIntervalForAPI(interval)  // ← Converted format
    });
    // Call: /api/kite/historical/data?symbol=...&from=...&to=...&interval=60minute
}

// Function 3: Convert interval format
const formatIntervalForAPI = (interval: string): string => {
    const map = {
        '1min': '1minute',
        '5min': '5minute',
        '10min': '10minute',
        '15min': '15minute',
        '30min': '30minute',
        '60min': '60minute',
        '240min': '4hour',
        'daily': 'day',
        'weekly': 'week',
        'monthly': 'month'
    };
    return map[interval] || interval;
}
```

---

## Testing Examples

### Test 1: 5-Minute Data
```
Timeframe Selected: 5 Min
User Sees: Loading NIFTY chart (5min)...

API Call: 
GET /api/kite/historical/data?symbol=NIFTY&interval=5minute&from=2026-07-22&to=2026-08-22

Expected: ~1,700 5-minute candles (30 days)
```

### Test 2: 1-Hour Data
```
Timeframe Selected: 1 Hour
User Sees: Loading NIFTY chart (60min)...

API Call:
GET /api/kite/historical/data?symbol=NIFTY&interval=60minute&from=2026-06-22&to=2026-08-22

Expected: ~720 hourly candles (60 days)
```

### Test 3: Daily Data
```
Timeframe Selected: Daily
User Sees: Loading NIFTY chart (daily)...

API Call:
GET /api/kite/historical/data?symbol=NIFTY&interval=day&from=2025-08-22&to=2026-08-22

Expected: ~365 daily candles (1 year)
```

---

## Network Tab Verification

### What to Look For
1. Open DevTools (F12)
2. Go to Network tab
3. Select a timeframe in chart
4. Look for request to `/api/kite/historical/data`

### Expected Request
```
URL: http://localhost/api/kite/historical/data?symbol=NIFTY&interval=5minute&from=2026-07-22&to=2026-08-22
Method: GET
Status: 200 (OK)
```

### Expected Response Structure
```json
{
  "status": "success",
  "interval": "5minute",
  "count": 1700,
  "data": [
    {
      "timeStamp": "2026-07-22T09:15:00+05:30",
      "open": 24500.50,
      "high": 24550.00,
      "low": 24480.25,
      "close": 24510.75,
      "volume": 125000,
      "oi": 0
    },
    // ... more candles
  ]
}
```

---

## Key Points

✅ **Single Endpoint**
- All timeframes use same `/data` endpoint
- Interval passed as query parameter

✅ **Format Conversion**
- Frontend: 5min → Backend: 5minute
- Frontend: 240min → Backend: 4hour
- Frontend: daily → Backend: day

✅ **Dynamic Parameter**
- Interval value changes based on user selection
- No hardcoded paths
- Flexible for future intervals

✅ **Fallback Mechanism**
- If interval fails → falls back to 5minute
- Chart still displays
- Warning logged to console

✅ **Full Parameter Support**
- symbol (required)
- interval (required, dynamic)
- from (required)
- to (required)
- exchange (optional)
- instrumentType (optional)
- token (optional)

---

## Files Changed

| File | Type | Change |
|------|------|--------|
| `/src/services/historical.ts` | Updated | API endpoint format |
| No other files | - | No changes needed |

---

## Compatibility

✅ **Backward Compatible with UI**
- No component changes needed
- No hook changes needed
- No state management changes
- Plug-and-play replacement

⚠️ **Requires Backend Update**
- Backend must implement `/api/kite/historical/data` endpoint
- Must accept `interval` query parameter
- Must handle all interval formats

---

## Deployment Status

| Component | Status |
|-----------|--------|
| Frontend Code | ✅ Updated |
| TypeScript Types | ✅ Compatible |
| React Components | ✅ No changes |
| Hooks | ✅ No changes |
| State Management | ✅ No changes |
| Backend Endpoint | ⏳ Needs implementation |
| Testing | 🔄 Ready to test |

---

## Quick Test Checklist

- [ ] Open DevTools Network tab
- [ ] Select different timeframes in chart
- [ ] Verify API calls to `/data` endpoint
- [ ] Check query parameter includes `interval`
- [ ] Verify response status is 200
- [ ] Check response has candle data
- [ ] Chart displays correctly
- [ ] No console errors

---

**Status**: ✅ Ready for Testing
**Date**: August 22, 2026

