Jenkins Pipeline for Simple Banking System

This document explains how to use the `Jenkinsfile` in this repository to build the frontend and backend, create Docker images, and optionally push and deploy.

Overview
- The pipeline performs:
  1. Checkout
  2. Frontend build (uses `node:18-alpine` to run `npm ci` and `npm run build`)
  3. Backend dependencies install
  4. Build Docker images (frontend and backend)
  5. Optional: push images to a registry
  6. Optional: deploy with `docker compose up -d --build`

Prerequisites for Jenkins
- Jenkins agent(s) with Docker installed when running the `docker.build` steps and compose deploy.
  - Option A (recommended): Use Linux-based agents with Docker Engine available and running.
  - Option B: Use the Docker Pipeline plugin and an agent that can run Docker (DinD). Ensure agent has access to Docker daemon.
- If you want to push images to a registry:
  - Create a Jenkins credential (username/password) with ID `docker-registry-creds` (or change the ID in the `Jenkinsfile`).
  - Provide the `REGISTRY` parameter when running the job (e.g. `myregistry.io/myorg`).

How to create a Pipeline job
1. In Jenkins, create a new Pipeline item.
2. In the pipeline configuration, select "Pipeline script from SCM" and point to this repository.
3. Ensure the branch and credentials for SCM are configured.
4. Save and run.

Pipeline parameters
- `REGISTRY` — (string) Optional registry prefix (e.g. `myregistry.io/myorg`). If set, image names will be prefixed and pushing is possible.
- `PUSH_IMAGES` — (boolean) If true, pipeline will push built images to the registry.
- `DEPLOY_WITH_COMPOSE` — (boolean) If true, pipeline will run `docker compose up -d --build` on the agent after building images. Agent must have `docker` and `docker compose`.

Notes about agents and Windows
- The `Jenkinsfile` uses `sh` steps (Linux shell). If your Jenkins agent runs Windows, convert the `sh` commands to `bat` or run them inside a Docker container as in the build stages.
- The Docker image build steps use the pipeline DSL `docker.build()` which requires Docker on the agent and that the Jenkins user can access the Docker socket.

Improving reliability
- Add a retry loop to backend DB connect logic (recommended). If the backend starts before Mongo is ready, the app may fail.
- Add Docker image tags and push to a registry for promoting builds between environments.
- Add unit and integration tests and include a `stage('Test')` to run them.

Example run (manual via Jenkins UI)
- Run the pipeline with parameters:
  - `REGISTRY`: `myregistry.io/myorg` (optional)
  - `PUSH_IMAGES`: checked if you want to push
  - `DEPLOY_WITH_COMPOSE`: checked to deploy on the agent (be careful — agent must have Docker)

Security
- Do not commit secrets; use Jenkins credentials and environment variables.

Need help?
- If you want, I can:
  - Add a `docker-compose.ci.yml` that references the built images (useful for deploying in CI)
  - Add a `dev` pipeline variant that runs the frontend with Vite for hot reload
  - Add health checks for the `mongo` service and entrypoint retry script for the backend

