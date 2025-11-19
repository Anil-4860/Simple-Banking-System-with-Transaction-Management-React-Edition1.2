# Simple Banking System — Presentation

---

# Simple Banking System

**A lightweight React + Express banking demo with transaction management**

- Repo: Simple-Banking-System-with-Transaction-Management-React-Edition
- Author: JV-Vigneesh

Notes:
- Quick intro slide. Mention this is a demo project for learning transaction handling and resiliency.

---

# Goals & Summary

- Demonstrate a simple banking UI (React + Vite)
- Backend REST API (Express + MongoDB)
- Transaction logging and simulated crash handling
- Focus on correctness and observable transactions

Notes:
- Emphasize educational intent: not production-ready but useful patterns.

---

# Tech Stack

- Frontend: React 18, React Router, Vite, Tailwind CSS
- Backend: Node.js, Express, Mongoose (MongoDB)
- Dev tools: Nodemon, Vite (dev server)

Notes:
- Mention that MongoDB runs locally by default at `mongodb://localhost:27017/banking` unless `MONGO_URI` set.

---

# Project Structure (high level)

- `/src` — React app (components, pages, context)
- `/backend/src` — Express server, routes, models, DB
- `package.json` (root) — frontend scripts (Vite)
- `backend/package.json` — backend scripts (start, dev)

Notes:
- Point to `src/main.jsx`, `backend/src/index.js`, and `backend/src/db.js` for entry points.

---

# Frontend Highlights

- Routing: `react-router-dom` with pages: Dashboard, Accounts, Transactions, Transaction Logs
- Global state: `BankingContext` (React context for accounts/transactions)
- UI: Sidebar + Header, responsive layout

Notes:
- Show quick demo of navigation and account CRUD if available.

---

# Backend Highlights

- Routes:
  - `GET/POST /api/accounts`
  - `GET/POST /api/transactions`
- Models: `Account` and `Transaction` (Mongoose)
- DB connection: `backend/src/db.js` (defaults to local MongoDB)

Notes:
- Explain transaction logging: each transfer creates a `Transaction` document and updates `Account` balances.

---

# Running Locally — Quick Start

1. Install deps (root and backend):

```pwsh
npm install
Set-Location backend\; npm install
```

2. Start backend (dev):

```pwsh
Set-Location backend\; npm run dev
```

3. Start frontend (root):

```pwsh
npm run dev
```

4. Open frontend: `http://localhost:5173` (Vite default)
   Backend API: `http://localhost:4000`

Notes:
- If MongoDB isn't running locally, set `MONGO_URI` in `backend/.env` to point to your MongoDB instance.

---

# API Endpoints (summary)

- `GET /api/accounts` — list accounts
- `POST /api/accounts` — create account
- `GET /api/transactions` — list transactions
- `POST /api/transactions` — create/execute transaction

Notes:
- Suggest using Postman or curl for API testing.

---

# Data Models (summary)

- Account: { name, balance, createdAt }
- Transaction: { fromAccountId, toAccountId, amount, status, createdAt }

Notes:
- Explain `status` may indicate success/failure; transaction logs used for reconciliation.

---

# Crash Simulation & Fault Handling

- App includes a `SimulateCrash` page to test crash consistency
- Best practices demonstrated:
  - Idempotent operations (where possible)
  - Transaction logging
  - Clear separation between write (balances) and audit (transactions)

Notes:
- This slide is for demonstrating resilience testing during demo.

---

# Known Limitations & Next Improvements

- No real DB transactions (MongoDB multi-document transactions are not used)
- No authentication/authorization
- Input validation and concurrency controls could be improved
- Add end-to-end tests and CI integration

Notes:
- Suggest concrete next steps for the project if the audience wants to continue development.

---

# Demo Plan (suggested)

1. Start backend & frontend
2. Create two accounts via UI
3. Make a transfer and show transaction log
4. Use `SimulateCrash` to show handling and recovery

Notes:
- Timebox demo steps to 8–12 minutes.

---

# Deployment Notes

- For production: build frontend (`npm run build`) and serve from a static server or from backend (express static)
- Use environment variables for `MONGO_URI`, `PORT`, and any secrets
- Use a managed MongoDB and enable backups

Notes:
- Mention containerization (Docker) as an easy next step.

---

# Questions

- Want a PPTX export?
- Want me to add screenshots and speaker notes?

Notes:
- Offer to convert the slides to PPTX with `pandoc` or `reveal-md` export if desired.
