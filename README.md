# Campus Loop — Full-stack MVP

A three-sided campus food coordination application: student requests, restaurant inventory/capacity management, and operations-led demand matching.

## Architecture

- **Frontend:** React 19 + Vite + JavaScript + CSS + Lucide icons
- **API:** Node.js + Express + Prisma
- **Database:** PostgreSQL 16
- **Optimisation microservice:** Python 3.11 + FastAPI + OR-Tools CP-SAT
- **Live updates:** Socket.IO
- **Cache/job infrastructure:** Redis included in Docker Compose for the next iteration
- **Security baseline:** bcrypt password hashing, JWT role checks, Helmet, CORS allowlist, request rate limiting, Zod validation

## Prerequisites

- Node.js 20 or newer
- npm
- Docker Desktop (for PostgreSQL and Redis)
- Python 3.11 or newer (if running the optimisation service locally)

## 1. Start infrastructure

From this project folder:

```bash
docker compose up -d
```

PostgreSQL is available on `localhost:5432`; Redis on `localhost:6379`.

## 2. Configure and start the API

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

API: `http://localhost:4000/api/health`

If your shell does not support `cp`, copy `.env.example` to `.env` manually.

## 3. Start the Python optimiser

In a second terminal:

```bash
cd optimizer
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

macOS/Linux:

```bash
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Optimiser health: `http://localhost:8000/health`

The API calls this service during matching. If it is unavailable, the API falls back to its deterministic budget/stock/capacity checks.

## 4. Start the frontend

In a third terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | student1@campusloop.demo | Student123! |
| Restaurant | merchant1@campusloop.demo | Merchant123! |
| Operations admin | admin@campusloop.demo | Admin123! |

The seed creates four demo students, four demo merchants/menu items, one campus and three zones. Demo data is fictional.

## Suggested end-to-end demo

1. Sign in as `student1@campusloop.demo` and create a request for Poha. Repeat using student2 and student3 (change the email by signing out and signing in with the other seeded student accounts). Ensure the same meal, campus zone and collection window are selected and each budget is at least ₹45.
2. Sign in as `admin@campusloop.demo`, open Matching engine and run matching. The system groups compatible requests, calls OR-Tools to select budget-compatible requests and checks merchant stock/capacity. It reserves inventory in a database transaction and creates a batch offer.
3. Sign in as each participating student and confirm their own request from the Student app. The batch is marked confirmed after all included requests are confirmed.
4. Sign in as `merchant1@campusloop.demo` to inspect and update available stock/capacity.
5. Sign in as admin and inspect Operations metrics and batch status.

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/menu`
- `POST /api/requests`, `GET /api/requests/mine`
- `GET /api/merchant/items`, `PATCH /api/merchant/items/:id`
- `POST /api/ops/match`, `GET /api/ops/summary`, `GET /api/ops/batches`
- `POST /api/batches/:id/confirm`

All endpoints except `/api/health` and authentication require a bearer token. Role checks are enforced by the API.

## Important prototype boundaries

This is a functional development MVP, not a production food-commerce system. It does not connect to Swiggy, Swiggy MCP, a real payment gateway, live delivery partners, verified restaurant stock, or real campus data. The seeded accounts and merchants are fictional. The optimiser is a constraint-based allocation service, not a trained AI model. The demo intentionally does not collect card/bank details or process money.

Before a real pilot, add: verified merchant onboarding; campus identity verification; consent and privacy notices; payment gateway and refund state machine; food-safety/quality controls; robust inventory reservation expiry and rollback; idempotency keys; audit trail; database concurrency tests; monitoring; secrets management; HTTPS; backups; and authorised Swiggy integrations. Redis/BullMQ are included in the architecture dependencies but background jobs are not yet wired into the MVP.

Do not claim simulated data, savings, merchant participation or platform integration as real-world results in the competition submission. Collect primary campus evidence and use Swiggy MCP capabilities only where the competition provides access and authorises the use.
