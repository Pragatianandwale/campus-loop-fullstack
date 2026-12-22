# Campus Loop - Demo Recording Script

## Preparation Checklist

- [ ] Clear browser cache
- [ ] Close unnecessary tabs
- [ ] Set browser zoom to 100%
- [ ] Check audio input (clear voice, no background noise)
- [ ] Test screen recording software (OBS, Loom, or QuickTime)
- [ ] Have all credentials ready
- [ ] Run through script once without recording

---

## Recording Setup

**Screen Recording Settings:**
- Resolution: 1920x1080 (Full HD)
- Frame rate: 30 fps
- Audio: Enable microphone
- Duration target: 2-3 minutes
- Format: MP4

**Browser Setup:**
- Use Chrome/Edge in normal window
- Full screen mode (F11) for clean recording
- Hide bookmarks bar
- Close dev tools

---

## Recording Script (2-3 minutes)

### **SCENE 1: Opening (15 seconds)**

**[Show Campus Loop homepage at http://localhost:5173]**

**Narration:**
> "This is Campus Loop - a Demand-to-Meal Contract Engine that converts student meal requests into economically feasible production commitments. Watch what makes it different from traditional group ordering."

**Actions:**
- Show login screen briefly
- Highlight the "CL" branding

---

### **SCENE 2: Student Requests - Success Path (30 seconds)**

**[Login as student1@campusloop.demo / Student123!]**

**Narration:**
> "Three students submit conditional meal requests - not immediate orders. They specify their maximum budget and preferred time window."

**Actions:**
1. Navigate to "Student app" tab
2. Show request form
3. Fill in:
   - Meal: **Poha**
   - Budget: **₹50**
   - Quantity: **1**
   - Window: **8:00–8:30 PM**
4. Click "Submit conditional request"
5. Show success notification

**[Sign out, login as student2@campusloop.demo]**

**Actions (fast):**
1. Submit same request (Poha, ₹52, 1, 8:00–8:30 PM)
2. Sign out

**[Login as student3@campusloop.demo]**

**Actions (fast):**
1. Submit same request (Poha, ₹48, 1, 8:00–8:30 PM)
2. Sign out

---

### **SCENE 3: Matching Engine - Success (45 seconds)**

**[Login as admin@campusloop.demo / Admin123!]**

**Narration:**
> "The operations team runs the constraint-based matching engine. It validates six conditions: request compatibility, minimum batch size, budget feasibility, available stock, kitchen capacity, and merchant economics."

**Actions:**
1. Navigate to "Matching engine" tab
2. Highlight the description: "Rejects infeasible batches"
3. Click "Run matching engine"
4. **Wait for processing**
5. Show "Last Matching Results" panel appearing
6. Highlight successful batch:
   - "✓ Batch Created"
   - Shows quantity and optimizer validation

**Narration:**
> "All constraints passed. A feasible batch offer is created with a guaranteed price of ₹45 per meal."

---

### **SCENE 4: Economics Dashboard (30 seconds)**

**[Stay as admin, navigate to "Economics" tab]**

**Narration:**
> "Here's why coordination creates value. Individual ordering generates ₹10 contribution per meal. Through coordinated batching with shared delivery, contribution increases to ₹23 per meal."

**Actions:**
1. Show the three comparison cards
2. Scroll to show the value breakdown
3. Highlight "₹13 improvement per meal"
4. Show the "How Campus Loop Creates Value" section

**Narration:**
> "That's ₹260 additional economic value for a 20-meal batch - shared among students through lower prices, restaurants through additional orders, and the platform through commissions."

---

### **SCENE 5: Rejection Scenario (40 seconds)**

**[Navigate to "Operations" → "Batch management" or back to "Matching engine"]**

**Narration:**
> "Now watch what happens when constraints aren't met. Let's update merchant inventory to simulate low stock."

**Actions:**
1. Sign out, login as **merchant1@campusloop.demo / Merchant123!**
2. Navigate to "Restaurant" tab
3. Show current Poha inventory
4. Click "Update" button
5. Change stock to **2** units
6. Change capacity to **2** units
7. Confirm changes

**[Sign out, login back as admin@campusloop.demo]**

**Actions:**
1. Navigate to "Matching engine"
2. Click "Run matching engine" again
3. Show rejection result:
   - "✗ Batch Rejected"
   - Reason: "Insufficient stock" or "Insufficient capacity"

**Narration:**
> "The engine rejects the batch because constraints aren't satisfied. No false offer is created. This proves Campus Loop validates feasibility, not just aggregates demand."

---

### **SCENE 6: Closing (15 seconds)**

**[Show overview page or Economics page]**

**Narration:**
> "Campus Loop isn't just group ordering or pre-booking. It's a constraint-based production commitment system that creates value through coordination - and rejects infeasible batches to maintain trust. Thank you."

**Actions:**
- Show the hero section with tagline
- Fade to contact information screen (if prepared)

---

## Post-Recording Checklist

- [ ] Trim any dead space at start/end
- [ ] Add title screen: "Campus Loop - Demand-to-Meal Contract Engine"
- [ ] Add closing screen with:
  - Tagline: "Constraint-based production commitment"
  - Contact: [Your email]
  - GitHub: [Your repo link]
- [ ] Check audio levels (no clipping, consistent volume)
- [ ] Export in MP4 format
- [ ] File size under submission limit
- [ ] Upload to YouTube/Drive with unlisted/public setting
- [ ] Test playback on different devices

---

## Alternative Quick Demo (90 seconds)

If time is very limited, focus on:

**30 sec:** Show 3 students submitting requests  
**30 sec:** Admin runs matching → successful batch created  
**15 sec:** Show economics comparison  
**15 sec:** Show rejection scenario  

---

## Narration Tips

✅ **Do:**
- Speak clearly and at moderate pace
- Pause briefly between sections
- Emphasize key phrases: "constraint-based," "rejects infeasible batches," "production commitment"
- Sound confident but not overly salesy

❌ **Don't:**
- Rush through explanations
- Use filler words (um, uh, like)
- Make unverified claims ("will revolutionize," "guaranteed success")
- Speak in monotone

---

## Key Phrases to Emphasize

1. **"Constraint-based production commitment"**
2. **"Rejects infeasible batches"**  
3. **"Not just group ordering"**
4. **"Conditional requests, not immediate orders"**
5. **"Value from coordination, not subsidies"**

---

## Backup Scenarios

### If matching takes too long:
- Pre-seed database with requests already in system
- Or cut recording and restart with pre-populated data

### If error occurs:
- Keep backup recording session ready
- Have clear browser cache option available
- Keep database reset script handy: `npm run db:seed`

### If video is too long:
- Cut detailed explanations
- Focus on showing rejection + economics comparison
- Speed up request submission sequences

### If video is too short:
- Add more context about the problem
- Show merchant dashboard in more detail
- Include student confirmation flow

---

## Technical Issues & Solutions

**Problem:** Page doesn't load  
**Solution:** Check terminal, restart frontend: `npm run dev`

**Problem:** Database error  
**Solution:** Restart backend, re-run seed: `npm run db:seed`

**Problem:** Matching returns no results  
**Solution:** Ensure students used same meal, zone, and window

**Problem:** Audio not recording  
**Solution:** Check mic permissions, restart recording software

---

## Final Quality Check

Before submitting video:

✅ Audio is clear and understandable  
✅ Screen text is readable  
✅ No personal information visible  
✅ Success scenario works correctly  
✅ Rejection scenario is demonstrated  
✅ Economics comparison is shown  
✅ Total duration is 2-3 minutes  
✅ File format is compatible with submission portal  
✅ Opening and closing are professional  

---

## Example Opening Text Overlay

```
╔══════════════════════════════════════════╗
║                                          ║
║         CAMPUS LOOP                      ║
║                                          ║
║   Demand-to-Meal Contract Engine         ║
║                                          ║
║   From scattered student needs           ║
║   to affordable, confirmed meals         ║
║                                          ║
╚══════════════════════════════════════════╝
```

## Example Closing Text Overlay

```
╔══════════════════════════════════════════╗
║                                          ║
║    Not group ordering.                   ║
║    Not pre-booking.                      ║
║                                          ║
║    Constraint-based production           ║
║    commitment for affordable meals.      ║
║                                          ║
║    Contact: [your email]                 ║
║    GitHub: [your repo]                   ║
║                                          ║
╚══════════════════════════════════════════╝
```

---

## Ready to Record?

**Final Check:**
- [ ] Application running smoothly
- [ ] All demo accounts work
- [ ] Recording software ready
- [ ] Audio input tested
- [ ] Browser prepared
- [ ] Script reviewed
- [ ] Backup plan ready

**Press Record! 🎬**
