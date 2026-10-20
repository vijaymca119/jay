# Chart Display Debugging Guide

## Problem: API Response Arrives But Chart Doesn't Display

If you see the data is loading but the chart isn't appearing, follow this guide.

## Key Fix Applied

The chart container now has explicit height: `h-96 bg-terminal-900`
- **Height**: 384px (h-96 in Tailwind)
- **Background**: Dark terminal color for visibility

## Debugging Steps

### Step 1: Check Browser Console
Open DevTools (F12) → Console tab and look for:

**Success Log** (You should see this):
```
Chart data loaded for RELIANCE: 2534 candles
```

If you see this, the API is working fine.

**Error Log** (Look for these):
```
Chart creation failed: Error: ...
Chart data update failed: Error: ...
```

These would indicate chart initialization problems.

### Step 2: Check Network Tab
DevTools (F12) → Network tab
1. Search for `/api/kite/historical/5min`
2. Click the request
3. Check:
   - **Status**: Should be 200 (success)
   - **Response**: Should show array of candle data
   - **Size**: Should be > 100KB for 30 days of data

Example response structure:
```json
{
  "status": "success",
  "data": [
    {
      "timeStamp": "2026-08-21T09:15:00+0530",
      "open": 24500.5,
      "high": 24550.0,
      "low": 24480.5,
      "close": 24520.0,
      "volume": 50000,
      "oi": 0
    },
    ...
  ]
}
```

### Step 3: Visual Inspection
After clicking a stock:

**You should see (in order):**
1. Chart header: `NIFTY · NSE · CASH · Token 256265 — 5 min candles, last 30 days`
2. Chart info: `2534 candles · updates every 60s`
3. Chart area: Dark background with candlesticks

**If you only see steps 1-2 but not 3:**
- Chart container is rendering but chart library isn't drawing
- Check console for errors

**If you don't see any of these:**
- Data query might be failing silently
- Check API response in Network tab

### Step 4: Check Component State
In browser DevTools, use React Dev Tools (install extension):

1. Find `WatchlistPage` component
2. Check props: `hist.data` should show array of candles
3. If `hist.data` is `undefined`:
   - Query hasn't resolved yet
   - Wait and try again
4. If `hist.data` is `null`:
   - Query failed
   - Check error message in Network tab

### Step 5: Common Issues & Fixes

#### Issue: Chart shows but is blank (no candles)
**Cause**: Chart created but data not set
**Fix**: 
1. Check console for "Chart data update failed" error
2. Verify candle data format (must have: time, open, high, low, close)
3. Reload page and try again

#### Issue: Only see loading spinner, never finishes
**Cause**: Query stuck in pending state
**Fix**:
1. Check Network tab - is request sending?
2. Is backend API endpoint accessible?
3. Try different stock symbol
4. Reload page

#### Issue: See "Failed to load chart" error
**Cause**: API returned error
**Fix**:
1. Click "Retry" button
2. Check Network tab for full error message
3. Verify symbol exists in exchange
4. Try more liquid stock (NIFTY, RELIANCE)

#### Issue: Chart appears but no candles visible
**Cause**: Chart height too small or color issue
**Fix**:
1. Try scrolling in chart area
2. Try zooming in (Ctrl + mouse wheel)
3. Check browser zoom level (should be 100%)
4. Clear browser cache and reload

## Manual Testing Checklist

Create this checklist and run through it:

```
[ ] Open browser DevTools (F12)
[ ] Go to Watchlist page
[ ] Type "NIFTY" in search
[ ] Wait for results
[ ] Click on NIFTY in results
[ ] Check Console for logs:
    [ ] "Chart data loaded for NIFTY: xxxx candles"
    [ ] No error messages
[ ] Check Network tab:
    [ ] /api/kite/historical/5min request = Status 200
    [ ] Response shows candle data
[ ] Visual check:
    [ ] Chart header appears
    [ ] "xxxx candles · updates every 60s" text appears
    [ ] Dark chart area visible with candlesticks
    [ ] No red error banners
[ ] Test features:
    [ ] Click "Fib" button → button highlights blue
    [ ] Click "💬" button → chat panel opens
    [ ] Type message in chat → get response
    [ ] Click "X" → chart closes
```

## Advanced Debugging

### Enable Extra Logging
Add this to WatchlistPage component (temporarily):

```typescript
useEffect(() => {
  console.log('Selected:', selected);
  console.log('Hist state:', {
    isPending: hist.isPending,
    data: hist.data?.length,
    error: hist.error,
    dataValue: hist.data
  });
}, [selected, hist]);
```

### Check Chart Dimensions
In browser console, run:
```javascript
// Find chart container
const chartDiv = document.querySelector('[class*="h-96"]');
console.log('Chart div:', chartDiv);
console.log('Dimensions:', {
  width: chartDiv?.clientWidth,
  height: chartDiv?.clientHeight,
  display: window.getComputedStyle(chartDiv).display
});
```

### Verify Chart Library
```javascript
// Check if lightweight-charts loaded
console.log('Chart library:', typeof createChart);
// Should output: function

// Check colors
const style = getComputedStyle(document.documentElement);
console.log('Terminal bg:', style.getPropertyValue('--t850'));
console.log('Profit color:', style.getPropertyValue('--profit'));
console.log('Loss color:', style.getPropertyValue('--loss'));
```

## Data Flow Diagram

```
┌─────────────┐
│ User clicks │
│   NIFTY     │
└──────┬──────┘
       │
       ▼
┌─────────────────────────┐
│ setSelected(NIFTY)      │
│ Triggers hook fetch     │
└──────┬──────────────────┘
       │
       ▼
┌─────────────────────────────┐
│ GET /api/kite/historical/5min
│ useHistoricalCandles hook   │
└──────┬──────────────────────┘
       │
       ▼
┌──────────────────────────┐
│ API Response Arrives     │
│ hist.data populated      │
│ hist.isPending = false   │
└──────┬───────────────────┘
       │
       ▼
┌───────────────────────────────────────┐
│ Condition Check:                      │
│ hist.data && hist.data.length > 0 ?   │
│ YES → Render CandlesChart             │
└──────┬────────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ CandlesChart Component:              │
│ 1. Ref created                       │
│ 2. Chart instance created            │
│ 3. Series added                      │
│ 4. Data set to series                │
│ 5. Chart rendered in DOM             │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────┐
│ ✅ Chart Visible!    │
│ Candlesticks drawn   │
└──────────────────────┘
```

## If Problem Persists

1. **Collect Information**:
   - Screenshot of console logs
   - Network tab screenshot showing API response
   - Browser version
   - Stock symbol tried

2. **Check Files Modified**:
   - `src/services/historical.ts` - API call
   - `src/components/WatchlistPage.tsx` - UI rendering
   - `src/hooks/useTradingData.ts` - Data fetching

3. **Potential Issues**:
   - [ ] API endpoint changed
   - [ ] Response format changed
   - [ ] Browser incompatibility
   - [ ] CSS classes not loaded
   - [ ] JavaScript error in page

## Recovery Steps

If chart display is completely broken:

1. **Clear Cache**:
   ```bash
   # Clear browser cache
   Ctrl+Shift+Delete (DevTools)
   ```

2. **Reload Page**:
   ```javascript
   // In console
   window.location.reload(true);
   ```

3. **Revert Changes**:
   ```bash
   git checkout -- src/components/WatchlistPage.tsx
   ```

4. **Check Dependencies**:
   ```bash
   npm list lightweight-charts
   npm list react
   # Should be at expected versions
   ```

## Success Indicators

✅ You know it's working when you see:
- Loading spinner for 1-2 seconds
- Chart header with symbol info
- Candle count showing (e.g., "2,534 candles")
- Candlestick chart with green/red bars
- No red error messages
- Smooth interaction with buttons

✅ Test completion:
- Search multiple stocks
- Chart displays for each
- Fibonacci button works
- Chat panel opens/closes
- No console errors

---

**Last Updated**: August 22, 2026
**Status**: Ready for Debugging
**Time to Debug**: 5-10 minutes

