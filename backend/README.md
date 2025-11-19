# Backend for Simple Banking System

This is a minimal Express + MongoDB backend for the Simple Banking System.

Quick start

1. Install dependencies

```powershell
Set-Location 'd:\Simple-Banking-System-with-Transaction-Management-React-Edition\backend'
npm install
```

2. Create `.env` from `.env.example` and set `MONGO_URI`.

3. Run the server in dev mode:

```powershell
npm run dev
```

API endpoints
- GET  /api/accounts
- POST /api/accounts { name, balance }
- GET  /api/transactions
- POST /api/transactions { fromAccountId, toAccountId, amount, type }

Notes
- For MongoDB transactions you need a replica set (or Atlas). On a standalone mongod some transaction features are not available.
