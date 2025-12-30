# MONY TRACKER Backend

Personal finance tracking application backend using Node.js, Express, and SQLite.

## Prerequisites

- Node.js 18+

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   ```bash
   npm run init-db
   ```

## Running Locally

- Development mode:
  ```bash
  npm run dev
  ```
- Production mode:
  ```bash
  npm start
  ```

Server runs on `http://localhost:3000` by default.

## API Documentation

- `GET /health` - Health check
- `GET /api/accounts` - List accounts
- `POST /api/accounts` - Create account
- `GET /api/categories` - List categories
- `GET /api/transactions` - List transactions
- `GET /api/reports/summary` - Financial summary

## Docker

Build and run with Docker Compose:
```bash
docker-compose -f docker/docker-compose.yml up --build
```

## Render.com Deployment

This project is configured for Render.com.
1. Connect your repo to Render.
2. Use the `render.yaml` configuration or set Environment Variables manually:
   - `PORT`: 10000
   - `NODE_ENV`: production
