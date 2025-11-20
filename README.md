# Simple Banking System — React + Express (With Transaction Management)

A lightweight demo banking application built with a React (Vite) frontend and an Express + MongoDB backend. It demonstrates basic account management, transaction logging, and simulated crash/recovery workflows — useful for learning about transaction handling and resiliency patterns.

---

## Contents

- Overview
- Tech stack
- Project structure
- Local development (PowerShell)
- Docker & Compose
- Environment variables
- API reference
- CI / Jenkins
- Presentation & extras
- Next steps & improvements

---

## Overview

This project is an educational sample that models a simple banking system. It includes:

- A React single-page application (SPA) with pages for Dashboard, Accounts, Transactions and a Simulate Crash page.
- An Express API server (backend) exposing REST endpoints to manage accounts and transactions, backed by MongoDB (Mongoose models).
- Transaction logging so transfers and operations are recorded for auditing and recovery.
- Containerization files (Dockerfiles, `docker-compose.yml`) and a Jenkins pipeline example (`Jenkinsfile`).

This repository is intended for learning and demonstration rather than production use.

---

## Tech stack

- Frontend: React 18, Vite, React Router, Tailwind CSS
- Backend: Node.js, Express, Mongoose (MongoDB)
- Dev tools: Vite, Nodemon, Docker, Docker Compose, Jenkins

---

## Project structure (important files)

- `package.json` — frontend dependencies & scripts (Vite)
- `Dockerfile` — frontend multi-stage build (build with Node, serve with nginx)
- `docker-compose.yml` — defines `mongo`, `backend` and `frontend` services
- `Jenkinsfile` — CI pipeline example
- `presentation/` — slides and presentation README
- `backend/` — Express server
  - `backend/package.json` — backend scripts
  - `backend/Dockerfile` — backend image recipe
  - `backend/src/index.js` — server entry
  - `backend/src/db.js` — MongoDB connection helper
  - `backend/src/models/` — Mongoose models (`Account.js`, `Transaction.js`)
  - `backend/src/routes/` — Express routes for accounts & transactions

Frontend:
- `src/main.jsx` — app entry
- `src/App.jsx` — routes and layout
- `src/components/` — UI components
- `src/pages/` — app pages (Dashboard, Accounts, Transactions, etc.)

---

## Local development (Windows PowerShell)

1. Install dependencies

```pwsh
# from repo root (frontend deps)
npm install

# backend dependencies
Set-Location backend
npm install
Set-Location ..
```

2. Start MongoDB (Docker) — Terminal 1

```pwsh
# run MongoDB container (or run mongod locally)
docker run --name simple-banking-mongo -p 27017:27017 -d mongo:6
# tail logs
docker logs -f simple-banking-mongo
```

3. Start backend — Terminal 2

```pwsh
Set-Location backend
# optionally set Mongo URI if using remote DB
#$Env:MONGO_URI = 'mongodb://localhost:27017/banking'
# start dev server (nodemon)
npm run dev
```

If port 4000 is already in use, set a different port before starting:

```pwsh
$Env:PORT = '4001'
npm run dev
```

4. Start frontend — Terminal 3

```pwsh
Set-Location ..  # repo root
npm run dev
# front-end will typically be available at http://localhost:5173
```

5. Verify

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000/api (or the port you set)
- Mongo: mongodb://localhost:27017/banking

---

## Docker / Docker Compose

To run the full stack with containers:

```pwsh
# build and start services (mongo, backend, frontend)
docker compose up --build

# start in detached mode
docker compose up -d --build

# stop and remove
docker compose down
```

Notes:
- The frontend Dockerfile is a multi-stage build that produces static files served by nginx.
- The backend Dockerfile produces a Node runtime image exposing port 4000.
- `docker-compose.yml` sets `MONGO_URI` for the backend to `mongodb://mongo:27017/banking` in the compose network.

---

## Environment variables

- `MONGO_URI` — MongoDB connection URI (default in code: `mongodb://localhost:27017/banking`).
- `PORT` — backend port (default `4000`).

Create `backend/.env` locally or export environment variables before starting the server.

Example `backend/.env`:

```
MONGO_URI=mongodb://localhost:27017/banking
PORT=4000
```

---

## API Reference (summary)

- `GET /api/accounts` — list accounts
- `POST /api/accounts` — create account (body: { name, balance })
- `GET /api/transactions` — list transactions
- `POST /api/transactions` — create/execute transaction (body: { fromAccountId, toAccountId, amount })

See `backend/src/routes/` for exact request/response shapes.

---

## Jenkins / CI

This repo includes `Jenkinsfile` as an example pipeline:

- Builds frontend inside a Node container
- Installs backend deps
- Builds Docker images for frontend & backend
- Optionally pushes images to a registry and runs `docker compose` to deploy

Refer to `pipeline/README.md` for step-by-step Jenkins + Docker Desktop guidance.

---

## Presentation & extras

- `presentation/slides.md` — slides describing the project and demo steps
- `presentation/README.md` — instructions to preview/export slides

---

## Next steps & improvements

Suggested enhancements:

- Use MongoDB multi-document transactions (or a different DB) for atomicity
- Add authentication/authorization
- Add input validation and better error handling
- Add unit and integration tests
- Add an `entrypoint.sh` to retry DB connection at startup (helps compose deployments)
- Use a CI registry for images and a separate deployment environment

---

## License

See the `LICENSE` file included in this repository for license details.

---

If you want, I can add a `CONTRIBUTING.md`, an admin CLI, or the DB retry `entrypoint.sh` next — tell me which and I will implement it.
