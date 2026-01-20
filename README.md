# CatalogX

A modern, high-performance product catalog application with a glassmorphism blue theme. Built with React, Node.js, PostgreSQL, and Redis.

## Project Structure

- `frontend/`: React + Vite + TypeScript application.
- `backend/`: Node.js + Express + TypeScript API.
- `docker-compose.yml`: Root orchestration for all services.

## Quick Start (Docker)

To run the entire stack:

```bash
docker-compose up --build
```

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **pgAdmin**: http://localhost:5050 (Credentials: admin@catalogx.com / admin)

## Manual Setup

### 1. Backend
See [backend/README.md](./backend/README.md) for detailed instructions.

### 2. Frontend
See [frontend/README.md](./frontend/README.md) for detailed instructions.
