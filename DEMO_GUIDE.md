# Campus Loop Demo Guide

## What Makes This Different

**Campus Loop is not just group ordering or meal pre-booking.**

It's a **Demand-to-Meal Contract Engine** that:
1. Collects conditional student meal requests (not immediate orders)
2. Validates economic and operational feasibility against real constraints
3. **Rejects infeasible batches** rather than creating unrealistic offers
4. Creates production commitments only when all constraints are satisfied

## Demo Scenarios

### Scenario 1: Successful Batch Creation

**Demonstrates:** Coordinated demand creating economically viable meals

1. Sign in as `student1@campusloop.demo` / `Student123!`
2. Submit a request for **Poha** with budget ₹50, quantity 1, window "8:00–8:30 PM"
3. Sign out and repeat with `student2@campusloop.demo` and `student3@campusloop.demo`
4. Sign in as `admin@campusloop.demo` / `Admin123!`
5. Go to **Matching Engine** tab
6. Click "Run matching engine"
7. **Result:** System creates a feasible batch offer because:
   - Compatible requests (same meal, zone, window)
   - Meets minimum batch size (3+ units)
   - Merchant has sufficient stock (30 units available)
   - Merchant has sufficient capacity (25 units)
   - Student budgets support merchant minimum price (₹45)

### Scenario 2: Rejection Due to Insufficient Demand

**Demonstrates:** System rejecting infeasible batches

1. Submit only 1-2 student requests for a meal
2. Run matching engine
3. **Result:** "Minimum batch is 3 units" - batch rejected
4. No false offers created

### Scenario 3: Rejection Due to Capacity Constraints

**Demonstrates:** Merchant constraint validation

1. Sign in as `merchant1@campusloop.demo` / `Merchant123!`
2. Go to **Restaurant** tab
3. Update Poha stock to 2 units
4. Submit 5 student requests for Poha
5. Run matching as admin
6. **Result:** "Insufficient stock" - batch rejected
7. Demonstrates real-time inventory checking

### Scenario 4: Economics Comparison

**Demonstrates:** Value of coordination

1. Sign in as admin
2. Go to **Economics** tab
3. Review comparison between:
   - Individual ordering: ₹10 contribution per meal
   - Coordinated batch: ₹23 contribution per meal
   - Additional value: ₹13 per meal × 20 meals = ₹260 total
4. This value is shared among students (lower prices), merchants (more orders), and platform (commission)

## Key Features to Highlight

### 1. Constraint-Based Feasibility
- Budget validation
- Inventory checking
- Capacity verification
- Minimum batch enforcement
- **Rejection when constraints aren't met**

### 2. Transparent Economics
- Students see exact final price before confirming
- Merchants see contribution margin
- Platform shows economic improvement vs. individual ordering

### 3. Production Commitment
- Not pre-booking (which assumes availability)
- Not group buying (which aggregates but doesn't validate economics)
- **Conditional commitment** that becomes production ticket only when feasible

### 4. Real-Time Matching Results
- Shows successful batch creation
- Shows rejection reasons (insufficient demand, stock, capacity, budget)
- Demonstrates optimizer validation

## Technical Architecture Highlights

**Frontend:** React + Vite (single-page app with role-based views)

**Backend:** Node.js + Express (RESTful API with real-time WebSocket updates)

**Database:** SQLite (dev) / PostgreSQL (production)

**Optimization:** Python + FastAPI + OR-Tools CP-SAT solver
- Constraint satisfaction
- Budget allocation
- Batch feasibility calculation
- Falls back to deterministic checks if optimizer unavailable

## Business Model

**Not permanent discounts** - creates value through:
1. Demand aggregation before production
2. Shared fulfilment economics
3. Unused capacity recovery
4. Transaction-based commission on incremental orders

## Competition Differentiation

| Existing Solutions | Campus Loop |
|-------------------|-------------|
| Group ordering (combine customers) | Feasibility-validated production commitments |
| Meal subscriptions (fixed plans) | Flexible conditional requests |
| Pre-booking (assumes availability) | Real-time constraint validation |
| Inventory management (restaurant-only) | Student demand + merchant constraints |
| Discount apps (subsidy-dependent) | Economic coordination creates value |

## Important Notes for Submission

1. **This is a prototype demonstrating technical feasibility**
2. Economics shown are illustrative, not verified market data
3. Requires campus validation and restaurant partner research
4. Patent/novelty claims require prior art search
5. Pilot would need Swiggy partnership and regulatory compliance

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | student1@campusloop.demo | Student123! |
| Restaurant | merchant1@campusloop.demo | Merchant123! |
| Operations | admin@campusloop.demo | Admin123! |

## Submission URLs

- **Application:** http://localhost:5173
- **API:** http://localhost:4000/api/health
- **Optimizer:** http://localhost:8000/health (if running)
