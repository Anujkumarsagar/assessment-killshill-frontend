# Killshill Assessment App

A React + Vite single-page app for monitoring real-time trading signals. The frontend is built with modern React and can run in mock mode using browser localStorage. It also supports an optional backend API via `VITE_API_BASE_URL`.

## Quick start

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open the app in your browser at the terminal URL (usually `http://localhost:5173`)

4. Build for production

```bash
npm run build
```

5. Preview the production build

```bash
npm run preview
```

## Prerequisites

- Node.js 18+ or later
- npm 10+ or compatible package manager

## Environment configuration

Create a `.env` file in the project root to override defaults.

Example `.env`:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

If `VITE_API_BASE_URL` is not defined, the app falls back to the browser mock store in `src/lib/mock-store.ts`.

## Database setup

### Default frontend mode

This project does not require a backend database to run locally. In mock mode, signals are persisted in `localStorage` under the key `quantcore.signals.v1`.

### Real backend guidance

To connect this frontend to a real backend, use a relational database table such as `signals`.

Example SQL schema:

```sql
CREATE TABLE signals (
  id TEXT PRIMARY KEY,
  symbol TEXT NOT NULL,
  direction TEXT NOT NULL,
  entry_price REAL NOT NULL,
  stop_loss REAL NOT NULL,
  target_price REAL NOT NULL,
  entry_time TEXT NOT NULL,
  expiry_time TEXT NOT NULL,
  source TEXT,
  status TEXT NOT NULL,
  current_price REAL,
  roi_pct REAL,
  created_at TEXT NOT NULL
);
```

- `status` should align with `OPEN`, `TARGET_HIT`, `STOPLOSS_HIT`, or `EXPIRED`.
- Use ISO timestamps for `entry_time`, `expiry_time`, and `created_at`.
- Compute `roi_pct` server-side or persist it on update.

## API documentation

The frontend service layer is implemented in `src/services/api.js`.

### Endpoints

- `GET /signals`
  - Returns an array of signals.

- `POST /signals`
  - Creates a new signal.
  - Payload:
    - `symbol`: string
    - `direction`: `BUY` or `SELL`
    - `entry_price`: number
    - `stop_loss`: number
    - `target_price`: number
    - `entry_time`: ISO string
    - `expiry_time`: ISO string
    - `source`: optional string

- `GET /signals/:id`
  - Returns a single signal by ID.

- `GET /signals/:id/status`
  - Returns live signal status.
  - Response:
    - `id`: string
    - `current_price`: number
    - `status`: string
    - `roi_pct`: number
    - `time_remaining_ms`: number

- `DELETE /signals/:id`
  - Deletes an existing signal.

- `PUT /signals/:id`
  - Optional update endpoint supported by the API service client.

### Data shape

The app expects signal objects with the following fields:

- `id`
- `symbol`
- `direction`
- `entry_price`
- `stop_loss`
- `target_price`
- `entry_time`
- `expiry_time`
- `status`
- `current_price`
- `roi_pct`
- `source` (optional)
- `created_at`

### Mock API fallback

When no API base URL is configured, `src/lib/mock-store.ts` provides the same data structure and a persistent browser-backed store.

## Project structure

- `src/App.tsx` – main app shell and navigation
- `src/main.jsx` – application entry point
- `src/layout/` – app layout components and page shell
- `src/signals/` – signal-related UI components and pages
- `src/services/api.js` – remote API client
- `src/lib/` – types, utilities, formatting, and mock persistence
- `src/hooks/` – reusable hooks like polling and auto-refresh

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for a one-page architecture explanation covering layers, data flow, and extension guidance.
