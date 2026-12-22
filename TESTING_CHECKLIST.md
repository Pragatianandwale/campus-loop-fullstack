# Campus Loop V2 - Testing Checklist
## Verify Before Recording Demo Video

---

## 🔧 PRE-FLIGHT CHECK

### File Verification
- [ ] `campus-loop-v2.html` exists in `frontend/` folder
- [ ] File opens in default browser without errors
- [ ] No console errors (F12 → Console tab should be clean)
- [ ] All 7 navigation tabs are visible

### Browser Setup
- [ ] Close all other tabs (clean recording)
- [ ] Clear any previous demo data (refresh page)
- [ ] Browser window is full screen or maximized
- [ ] Zoom level is 100% (not zoomed in/out)

---

## 📋 FUNCTIONAL TESTING

### Screen 1: Overview ✅
**Expected:**
- [ ] Title shows "Campus Loop v2 - Demand-to-Meal Contract Engine with Flex Reward"
- [ ] "Innovation: Flex Reward Mechanism" card visible
- [ ] "How Flex Reward Works" section with 4 steps visible
- [ ] 4 stat cards show zeros initially (Requests: 0, Batches: 0, Rewards: ₹0, Flex Students: 0)
- [ ] Purple gradient header background visible

**Test Actions:**
- Navigate to other screens and back - stats should persist

---

### Screen 2: Request ✅
**Expected:**
- [ ] Form has fields: Name, Dish checkboxes (4), Budget slider, Collection window dropdown
- [ ] "Select 2+ for Flex Reward" highlight visible
- [ ] Submit button says "Submit Conditional Request (No Payment Yet)"

**Test Actions:**
1. Fill name: "Test Student 1"
2. Select 1 dish (Poha) → Submit
   - [ ] Alert says "Single dish request"
   
3. Fill name: "Test Student 2"
4. Select 2 dishes (Poha + Upma) → Submit
   - [ ] Alert says "Eligible for Flex Reward if batch has surplus!"
   
5. Submit 10+ requests total (mix of single and multi-dish)
   - [ ] Overview stats update (go back to Overview to verify)

---

### Screen 3: PrepGraph ✅
**Expected:**
- [ ] Canvas shows visual graph with dishes (circles) and steps (rectangles)
- [ ] "Shared Resource Examples" section with 3 cards visible
- [ ] Each card shows dish pairs + savings amount (₹8, ₹12, ₹5)
- [ ] "Run Feasibility Check" button visible

**Test Actions:**
1. With < 3 requests submitted:
   - [ ] Click "Run Feasibility Check"
   - [ ] Alert shows "⚠️ Insufficient Demand - Need at least 3 requests"

2. With 10+ requests submitted:
   - [ ] Click "Run Feasibility Check"
   - [ ] Success alert shows:
     - [ ] Dish name, quantity, price
     - [ ] Cost breakdown (Revenue, Prep, Labor, Delivery, Savings)
     - [ ] Net Surplus calculated
     - [ ] Flexible students count shown
   - [ ] Auto-navigates to Offer screen after 1 second

---

### Screen 4: Offer ✅
**Expected:**
- [ ] "Conditional Batch Offer" card with info alert
- [ ] Offer details showing dish, price, quantity, surplus
- [ ] Participant list with names, FLEX badges, choices, budget
- [ ] "Interactive Scenarios" section with 2 cards (green "All Confirm", orange "10 Drop Out")
- [ ] Warning alert about conditional commitment

**Test Actions:**

**Scenario 1: All Confirm**
1. Click "Run 'All Confirm'" button
   - [ ] Participant list updates with reward amounts
   - [ ] Flex-badged students show "+₹X reward" and reduced final price
   - [ ] Regular students show original price
   - [ ] Log tab should show new entry (check Log screen)

**Scenario 2: 10 Drop Out**
2. Click "Run '10 Drop Out'" button
   - [ ] Last 10 participants marked with strikethrough (dropout)
   - [ ] Participant list updates showing only active students
   - [ ] Flex rewards recalculated (amounts may change)
   - [ ] Warning alert about dropout handling visible
   - [ ] Log tab shows new entry about recalculation

---

### Screen 5: Kitchen ✅
**Expected:**
- [ ] "Kitchen Production Ticket" in dashed border box
- [ ] Shows: Order number, dish name, quantity, collection window
- [ ] Cooking order steps (4 steps for the matched dish)
- [ ] "GUARANTEED DEMAND" section at bottom
- [ ] "NO SPECULATIVE PREP" message visible

**Test Actions:**
- [ ] Verify quantity matches active participants from Offer screen
- [ ] Verify cooking steps match the dish type (e.g., Poha has boil/spice/mix/serve)

---

### Screen 6: Impact ✅
**Expected:**
- [ ] 4 stat cards at top (Meals Fulfilled, Total Revenue, Flex Students Rewarded, Flex Rewards Paid)
- [ ] "Transparent Economics Breakdown" table with:
  - [ ] Revenue row (green)
  - [ ] Ingredient Cost row (red)
  - [ ] Labor Cost row (red)
  - [ ] Delivery Cost row (red)
  - [ ] ✨ Shared Prep Savings row (green, only if multi-dish)
  - [ ] Net Surplus row (blue)
  - [ ] Flex Rewards row (orange)
  - [ ] Platform Margin row (blue)
- [ ] "Who Wins?" section with 3 colored cards (Students, Merchant, Platform)
- [ ] Success alert "The Flex Reward Difference"
- [ ] If dropout scenario was run: warning alert about dropout handling

**Test Actions:**
1. After "All Confirm" scenario:
   - [ ] Verify math: Revenue - Costs + Savings = Surplus
   - [ ] Verify: Flex Rewards ≤ (Surplus / 2)
   - [ ] Verify: Flex Rewards ≤ (Flex Students × ₹10)
   - [ ] Verify: Platform Margin = Surplus - Flex Rewards

2. After "10 Drop Out" scenario:
   - [ ] Verify all numbers recalculated correctly
   - [ ] Verify quantity decreased
   - [ ] Verify new surplus shown

---

### Screen 7: Log ✅
**Expected:**
- [ ] List of timestamped log entries
- [ ] Shows all major events: requests submitted, matching results, flex reward calculations, dropout scenarios
- [ ] Each entry numbered sequentially
- [ ] Latest entries at bottom

**Test Actions:**
- [ ] Verify at least these log types exist:
  - [ ] Request submissions with "✨ FLEX" or "regular" indicator
  - [ ] Batch matching with surplus amount
  - [ ] "ALL PAY scenario" or "DROPOUT scenario" entries
  - [ ] Flex reward distribution calculations

---

## 🎯 INTEGRATION TESTING

### Complete User Flow
1. **Start Fresh**
   - [ ] Refresh page (F5)
   - [ ] Verify all stats are zero

2. **Submit 15 Requests**
   - [ ] 10 requests with single dish (e.g., all Poha)
   - [ ] 5 requests with 2+ dishes (e.g., Poha + Upma)
   - [ ] Verify Overview stats update (15 requests, 5 flex students)

3. **Run Matching**
   - [ ] Navigate to PrepGraph
   - [ ] Click "Run Feasibility Check"
   - [ ] Verify success message with real numbers
   - [ ] Verify auto-navigation to Offer

4. **Test All Confirm**
   - [ ] Click "Run 'All Confirm'"
   - [ ] Verify flex students get rewards
   - [ ] Navigate to Kitchen - verify quantity
   - [ ] Navigate to Impact - verify all numbers
   - [ ] Navigate to Log - verify entries

5. **Test Dropout**
   - [ ] Navigate back to Offer
   - [ ] Click "Run '10 Drop Out'"
   - [ ] Verify participant list updates
   - [ ] Navigate to Impact - verify recalculation
   - [ ] Navigate to Log - verify new entries

---

## 🐛 KNOWN ISSUES TO CHECK

### Visual Issues
- [ ] No overlapping text in participant cards
- [ ] All buttons are clickable (not hidden)
- [ ] Tables render properly (not broken layout)
- [ ] Flex badges display correctly (not cut off)
- [ ] Alert boxes have proper colors (green/yellow/blue)

### Calculation Issues
- [ ] Surplus is never negative (if it is, check cost formula)
- [ ] Flex rewards never exceed ₹10 per student
- [ ] Flex rewards never exceed 50% of surplus
- [ ] Platform margin is always positive or zero
- [ ] Quantity matches active participant count

### Navigation Issues
- [ ] All 7 tabs are clickable
- [ ] Active tab shows blue underline
- [ ] Screen content changes when switching tabs
- [ ] No JavaScript errors in console (F12)

---

## 📸 SCREENSHOT VERIFICATION

Before recording, capture screenshots of:
- [ ] Overview screen (clean, all stats visible)
- [ ] Request form (filled out, before submit)
- [ ] PrepGraph with successful match message
- [ ] Offer screen showing "All Confirm" result with flex rewards
- [ ] Kitchen ticket (complete production details)
- [ ] Impact screen showing full economics breakdown
- [ ] Log screen showing multiple entries

**Purpose:** If video recording fails, you have backup images.

---

## 🎬 PRE-RECORDING CHECKLIST

### Environment
- [ ] Close email, Slack, notifications (no interruptions)
- [ ] Clean desktop background (professional)
- [ ] Screen recording software tested and working
- [ ] Audio input tested (clear voice, no echo)
- [ ] Lighting good for webcam (if showing face)

### Browser Setup
- [ ] campus-loop-v2.html open in full screen
- [ ] No other tabs visible
- [ ] Bookmarks bar hidden (clean look)
- [ ] Extensions hidden or disabled
- [ ] Zoom at 100%

### Demo Data Ready
- [ ] 15-20 student names written down (for quick entry)
- [ ] VIDEO_DEMO_SCRIPT.md open in second monitor or printed
- [ ] Timer ready (target 3-5 minutes)

### Practice Run
- [ ] Do one complete run-through without recording
- [ ] Verify timing (should be under 5 minutes)
- [ ] Check transitions between screens are smooth
- [ ] Confirm all numbers make sense
- [ ] Script feels natural (not reading robotically)

---

## ✅ FINAL GO/NO-GO

**All items below must be ✅ before recording:**

- [ ] All 7 screens load without errors
- [ ] Request submission creates entries
- [ ] Matching engine produces results
- [ ] Both scenarios (All Confirm, Dropout) work
- [ ] Economics breakdown shows all rows
- [ ] Calculations are mathematically correct
- [ ] Log captures all events
- [ ] No console errors visible (F12)
- [ ] Demo script memorized or easily accessible
- [ ] Recording environment is quiet and professional

---

## 🚨 IF SOMETHING BREAKS

### Quick Fixes:

**Issue: "Surplus is negative"**
- Adjust basePrice higher (line ~630 in HTML)
- Or reduce basePrepCost/baseLaborCost (lines ~635-636)

**Issue: "Flex rewards are ₹0"**
- Need larger batch (12+ students)
- Or increase surplus by reducing costs
- Verify flexCount > 0 (need students with 2+ dishes)

**Issue: "Matching fails even with enough requests"**
- Check: Need 3+ students requesting THE SAME dish
- Not just 3+ total requests

**Issue: "Dropdown scenario buttons don't work"**
- Refresh page (F5)
- Resubmit requests
- Run matching again
- Then try scenarios

**Issue: "Graph doesn't show"**
- Canvas rendering issue - check browser compatibility
- Try Chrome or Edge (best compatibility)

---

## 📞 EMERGENCY FALLBACK

If campus-loop-v2.html completely fails:

**Option A:** Use main app at http://localhost:5173
- Full-stack version still running
- Less polished but functional
- Record from frontend React app

**Option B:** Use screenshots + voiceover
- Record voice explaining the innovation
- Use screenshots captured earlier
- Less dynamic but still demonstrates concept

**Option C:** Presentation-only submission
- Use 5_SLIDE_DECK.md
- Create slides in PowerPoint/Google Slides
- Submit presentation + documentation

---

**🎬 When all checkboxes are ✅, you're ready to record! Good luck! 🚀**
