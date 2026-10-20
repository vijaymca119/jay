# API Integration Update - Dynamic Interval Query Parameter

## Summary
Updated the historical data service to use the new API endpoint format with **dynamic interval as a query parameter** instead of in the URL path.

---

## What Changed

### Before
```
GET /api/kite/historical/5min?symbol=NIFTY&from=2024-01-01&to=2024-01-31
GET /api/kite/historical/60min?symbol=NIFTY&from=2024-01-01&to=2024-01-31
GET /api/kite/historical/day?symbol=NIFTY&from=2024-01-01&to=2024-01-31
```
*(Interval hardcoded in URL path)*

### After
```
GET /api/kite/historical/data?symbol=NIFTY&interval=5minute&from=2024-01-01&to=2024-01-31
GET /api/kite/historical/data?symbol=NIFTY&interval=60minute&from=2024-01-01&to=2024-01-31
GET /api/kite/historical/data?symbol=NIFTY&interval=day&from=2024-01-01&to=2024-01-31
```
*(Interval passed as dynamic query parameter)*

---

## Interval Mapping

The frontend converts internal timeframe values to API format:

| Frontend | API Format |
|----------|-----------|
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

## Updated Functions

### 1. `get5MinCandles()`
**Before:**
```typescript
GET /api/kite/historical/5min?symbol=NIFTY&from=...&to=...
```

**After:**
```typescript
GET /api/kite/historical/data?symbol=NIFTY&interval=5minute&from=...&to=...
```

### 2. `getCandles()`
**Before:**
```typescript
GET /api/kite/historical/{apiInterval}?symbol=NIFTY&from=...&to=...
```

**After:**
```typescript
GET /api/kite/historical/data?symbol=NIFTY&interval={apiInterval}&from=...&to=...
```

---

## API Call Examples

### Example 1: 5-Minute Candles
```
GET /api/kite/historical/data?symbol=NIFTY&from=2024-01-01&to=2024-01-31&interval=5minute&exchange=NSE&instrumentType=INDEX
```

### Example 2: 1-Hour Candles
```
GET /api/kite/historical/data?symbol=RELIANCE&from=2024-01-01&to=2024-01-31&interval=60minute&exchange=NSE
```

### Example 3: Daily Candles
```
GET /api/kite/historical/data?symbol=INFY&from=2024-01-01&to=2024-12-31&interval=day&exchange=NSE
```

### Example 4: Weekly Data
```
GET /api/kite/historical/data?symbol=NIFTY&from=2024-01-01&to=2025-01-01&interval=week&exchange=NSE&instrumentType=INDEX
```

---

## Backend Implementation Reference

```java
@GetMapping("/data")
public ResponseEntity<?> getHistoricalData(
    @RequestParam(required = false) Long token,
    @RequestParam(required = false) String symbol,
    @RequestParam(required = false) String exchange,
    @RequestParam(required = false) String instrumentType,
    @RequestParam String interval,  // Dynamic interval parameter
    @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
    @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
) {
    try {
        long resolved = resolveToken(token, symbol, exchange, instrumentType);
        HistoricalData data = marketDataService.getHistoricalData(resolved, interval, from, to);
        // ... rest of implementation
    }
}
```

---

## Key Features

### ✅ Dynamic Interval
- No longer hardcoded in URL path
- Passes interval as query parameter
- More flexible for API design
- Easier to handle different interval formats

### ✅ Consistent Endpoint
- Single endpoint: `/api/kite/historical/data`
- All timeframes use same endpoint
- Cleaner API design
- Easier to document and maintain

### ✅ Automatic Format Conversion
```typescript
formatIntervalForAPI('5min')    → '5minute'
formatIntervalForAPI('60min')   → '60minute'
formatIntervalForAPI('240min')  → '4hour'
formatIntervalForAPI('daily')   → 'day'
```

### ✅ Fallback Mechanism
If interval fails, automatically falls back to '5minute':
```typescript
try {
    // Try requested interval
    GET /api/kite/historical/data?interval=4hour&...
} catch (error) {
    // Fallback to 5minute
    GET /api/kite/historical/data?interval=5minute&...
}
```

### ✅ Full Parameter Support
All optional parameters still supported:
```
?symbol=NIFTY           Required
&interval=5minute       Required (dynamic)
&from=2024-01-01        Required
&to=2024-01-31          Required
&exchange=NSE           Optional
&instrumentType=INDEX   Optional
&token=123456           Optional
```

---

## File Changes

### `/src/services/historical.ts`

**Functions Updated:**
1. `get5MinCandles()` - Now uses `/data` endpoint with interval parameter
2. `getCandles()` - Now uses `/data` endpoint with interval parameter
3. `formatIntervalForAPI()` - Interval mapping (already existed, no changes)

**Lines Changed:**
- Function signatures: Unchanged
- API endpoint: `/api/kite/historical/{interval}` → `/api/kite/historical/data`
- Query parameters: Now includes `interval` parameter
- Error handling: Same fallback mechanism

---

## Backward Compatibility

✅ **Fully backward compatible** with frontend:
- No changes to useHistoricalCandles hook
- No changes to WatchlistPage component
- No changes to state management
- All existing features work unchanged

⚠️ **Requires backend update** to support new endpoint:
- Backend must implement `/api/kite/historical/data` endpoint
- Must accept `interval` as query parameter
- Must support all interval formats

---

## Testing Checklist

### API Calls
- [ ] 5minute interval works
- [ ] 1minute interval works
- [ ] 10minute interval works
- [ ] 15minute interval works
- [ ] 30minute interval works
- [ ] 60minute interval works
- [ ] 4hour interval works
- [ ] day interval works
- [ ] week interval works
- [ ] month interval works

### Error Handling
- [ ] Invalid interval returns error
- [ ] Fallback to 5minute works
- [ ] Console warning shows for fallback
- [ ] Chart still displays on fallback

### Integration
- [ ] Timeframe dropdown works
- [ ] Chart updates on selection
- [ ] Fibonacci feature works
- [ ] Chat feature works
- [ ] Multiple stocks tested

### Performance
- [ ] Response times acceptable
- [ ] No network errors
- [ ] Proper data mapping
- [ ] Chart renders correctly

---

## Query Parameter Format

### Complete Query String Example
```
/api/kite/historical/data?
    symbol=HDFCBANK&
    interval=5minute&
    from=2024-01-01&
    to=2024-01-31&
    exchange=NSE&
    instrumentType=EQUITY
```

### URL Encoded Version
```
/api/kite/historical/data?symbol=HDFCBANK&interval=5minute&from=2024-01-01&to=2024-01-31&exchange=NSE&instrumentType=EQUITY
```

---

## Response Format (Unchanged)

```json
{
  "status": "success",
  "interval": "5minute",
  "count": 250,
  "data": [
    {
      "timeStamp": "2024-01-01T09:15:00+05:30",
      "open": 4500.50,
      "high": 4525.00,
      "low": 4480.25,
      "close": 4510.75,
      "volume": 125000,
      "oi": 0
    }
  ]
}
```

---

## Error Scenarios

### Scenario 1: Interval Not Found
```
Request: /api/kite/historical/data?symbol=NIFTY&interval=5m&...
Response: Error
Fallback: /api/kite/historical/data?symbol=NIFTY&interval=5minute&...
Result: Chart displays with 5minute data
Console: "Interval 5m not available, falling back to 5minute"
```

### Scenario 2: Network Timeout
```
Request: /api/kite/historical/data?symbol=NIFTY&interval=60minute&...
Response: Timeout
Fallback: /api/kite/historical/data?symbol=NIFTY&interval=5minute&...
Result: Shows error message with retry button
```

### Scenario 3: Invalid Interval
```
Request: /api/kite/historical/data?symbol=NIFTY&interval=invalid&...
Response: 400 Bad Request
Fallback: /api/kite/historical/data?symbol=NIFTY&interval=5minute&...
Result: Chart displays with 5minute data
```

---

## Benefits

### For Frontend
- ✅ Cleaner API integration
- ✅ Easier to understand
- ✅ Dynamic interval handling
- ✅ Consistent API pattern
- ✅ Better error handling

### For Backend
- ✅ Single endpoint for all intervals
- ✅ Dynamic parameter handling
- ✅ Easier to add new intervals
- ✅ Cleaner code
- ✅ Better API design

### For Users
- ✅ No visible change
- ✅ Same functionality
- ✅ Better stability (fallback mechanism)
- ✅ Potential for new interval types

---

## Documentation

### API Documentation Update
**Endpoint:** `GET /api/kite/historical/data`

**Parameters:**
- `symbol` (String, Required) - Trading symbol
- `interval` (String, Required) - Candle interval (5minute, 60minute, day, etc.)
- `from` (Date, Required) - From date (YYYY-MM-DD)
- `to` (Date, Required) - To date (YYYY-MM-DD)
- `exchange` (String, Optional) - Exchange (NSE, BSE, etc.)
- `instrumentType` (String, Optional) - Instrument type (EQUITY, INDEX, etc.)
- `token` (Long, Optional) - Instrument token

**Example Request:**
```
GET /api/kite/historical/data?symbol=NIFTY&interval=5minute&from=2024-01-01&to=2024-01-31
```

**Example Response:**
```json
{
  "status": "success",
  "interval": "5minute",
  "count": 250,
  "data": [ ... candles ... ]
}
```

---

## Implementation Status

| Task | Status |
|------|--------|
| Update get5MinCandles() | ✅ Complete |
| Update getCandles() | ✅ Complete |
| Interval mapping | ✅ Complete |
| Error handling | ✅ Complete |
| Fallback mechanism | ✅ Complete |
| Documentation | ✅ Complete |
| Testing | 🔄 Requires user testing |
| Deployment | ⏳ Pending backend update |

---

## Deployment Notes

1. **Backend must support** the new `/api/kite/historical/data` endpoint
2. **Interval parameter** must be accepted and processed
3. **Fallback mechanism** in frontend handles missing intervals gracefully
4. **No breaking changes** on frontend - works with existing implementation
5. **API should validate** interval parameter for security

---

**Status**: ✅ Frontend Updated & Ready
**Backend Status**: ⏳ Awaiting /data endpoint implementation
**Testing Status**: 🔄 Ready for integration testing
**Date Updated**: August 22, 2026

