# Quick Test Guide - Chart Loading Fix

## How to Test the Fix

### Step 1: Search for a Stock
1. Go to Watchlist page
2. Type in search box: `NIFTY` or `RELIANCE` or `INFY`
3. Wait ~350ms for debounce
4. See search results appear

### Step 2: Select a Stock
1. Click on any result in the list
2. You should see:
   - **Loading state**: "Loading {SYMBOL} chart..." with skeleton animation
   - **Then**: Chart appears with candle data
3. Chart shows at the bottom of the page

### Step 3: Use Features
- **Fibonacci Button**: Click "Fib" to toggle Fibonacci levels (active = blue highlight)
- **Chat Button**: Click message icon to open chat panel (slides out from right)
- **Close**: Click X to deselect and hide chart

### Step 4: Test Error Handling
1. Search for invalid symbol (e.g., "XXXYYY")
2. Click on result
3. Should show error message with "Retry" button
4. Click Retry to re-fetch

## What You Should See (After Fix)

### ✅ Success Scenario
```
Search Results:
┌─────────────────────┐
│ NIFTY 50 (NSE)      │ ← Click this
└─────────────────────┘

[Loading animation...]

Then:
┌──────────────────────────────────┐
│ NIFTY       [Fib] [💬] [✕]      │
│ NSE · CASH · Token 256265        │
│                                  │
│ 2,500 candles · updates every 60s│
│ [CANDLESTICK CHART]              │
└──────────────────────────────────┘
```

### ✅ Chat Feature
```
Click [💬] button:
┌──────────────────────────────────────┐
│ [Chart]  │ Chart Analysis           │
│          │ ┌──────────────────────┐ │
│          │ │ AI: The price is in  │ │
│          │ │ an uptrend...        │ │
│          │ └──────────────────────┘ │
│          │ ┌──────────────────────┐ │
│          │ │ You: Support levels? │ │
│          │ └──────────────────────┘ │
│          │ [Ask about chart...]  [✓]│
└──────────────────────────────────────┘
```

### ✅ Fibonacci Feature
```
Click [Fib] button:
- Button turns blue: bg-blue-500/20 text-blue-400
- Fibonacci levels calculated from chart data
- Shows support/resistance zones
```

## Troubleshooting

### Chart Still Not Loading?

**Check 1**: Is the API response arriving?
- Open Browser DevTools (F12)
- Go to Network tab
- Search for `/api/kite/historical/5min`
- Should see status 200 (success)

**Check 2**: Is there an error message?
- Look for red error banner
- Read the error message
- Click Retry button

**Check 3**: Is JavaScript working?
- Check Console tab (F12 → Console)
- Look for any red error messages
- Report any TypeScript compilation errors

### Performance Issues?

**Chart takes >3 seconds to load:**
- Network speed issue (check Network tab)
- Backend API is slow
- Browser/device is low on resources

**Solution:**
- Wait for network to improve
- Try a different stock
- Reload page and try again

### Chat Not Responding?

**Expected behavior:**
- Shows mock responses (demo mode)
- Response appears after 500ms delay
- Messages stay in chat history

**Troubleshooting:**
- Make sure message box isn't empty
- Press Enter or click Send button
- Check browser console for errors

## Test Cases

### Test Case 1: Basic Chart Loading
```
Precondition: On Watchlist page, search results visible
Steps:
1. Search for "RELIANCE"
2. Click on RELIANCE result
3. Wait for chart to load
Expected: Chart appears with data
Status: PASS/FAIL
```

### Test Case 2: Feature Toggle
```
Precondition: Chart is loaded
Steps:
1. Click Fibonacci button
2. Verify button highlight changes
3. Click Chat button
4. Verify chat panel opens
5. Close both features
Expected: All buttons toggle correctly
Status: PASS/FAIL
```

### Test Case 3: Error Recovery
```
Precondition: On search page
Steps:
1. Search for invalid symbol
2. Click result
3. Wait for error
4. Click Retry button
Expected: Chart either loads or shows error again
Status: PASS/FAIL
```

### Test Case 4: Chat Interaction
```
Precondition: Chart loaded, chat open
Steps:
1. Type "What's the trend?"
2. Press Enter
3. Wait for response
4. Type another question
Expected: Messages appear in order, AI responds
Status: PASS/FAIL
```

## Success Criteria

The fix is working correctly if:

- ✅ Chart loads within 2-3 seconds of selecting a stock
- ✅ Loading state shows before data appears
- ✅ Error state shows helpful message with retry option
- ✅ Fibonacci button toggles without errors
- ✅ Chat panel opens/closes smoothly
- ✅ Chat messages send and receive responses
- ✅ No errors in browser console
- ✅ Page is responsive and doesn't lag
- ✅ Can search and select multiple stocks without issues

## Known Limitations

1. **Timeframe Selector Hidden**: Currently all data is 5min (backend limitation)
   - Will be re-enabled when backend supports multiple timeframes

2. **Fibonacci Levels Not Drawn**: Calculated but not visualized on chart
   - Need to integrate with lightweight-charts priceLine API

3. **AI Chat is Mock**: Uses sample responses, not real AI
   - Needs integration with ChatGPT/Claude API for production

4. **Data Refresh**: Manual selection required
   - Chart auto-refreshes every 60s but doesn't scroll

## Files Modified

```
src/
├── services/
│   └── historical.ts          ← Updated getCandles() function
├── components/
│   └── WatchlistPage.tsx       ← Improved error handling, removed timeframe selector
└── hooks/
    └── useTradingData.ts       ← Added useHistoricalCandles hook
```

## Rollback Plan

If issues occur, revert changes:
```bash
# View all changes
git diff

# Revert specific file
git checkout -- src/services/historical.ts

# Revert all
git checkout -- .
```

---

**Last Updated**: August 22, 2026
**Status**: ✅ Ready for Testing
**Tester**: [Your Name]

