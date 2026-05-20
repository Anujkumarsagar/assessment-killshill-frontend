# Architecture Overview

## Purpose

This app is designed to monitor trading signals in a simple, component-based React UI. It separates presentation, data access, formatting, and mock data persistence so the frontend can run on its own or connect to a backend API.

## Core layers

1. UI layer
   - `src/App.tsx` and `src/layout/` provide the shell, navigation, and page layout.
   - `src/signals/` contains the signal-specific presentation components: table, form, countdown, status badges, and direction badges.
   - `src/components/` contains reusable UI building blocks shared across the app.

2. Service layer
   - `src/services/api.js` is the HTTP client for real API integration.
   - It exposes signal endpoints such as `getAllSignals`, `getSignalById`, `getSignalStatus`, `createSignal`, and `deleteSignal`.

3. Data / persistence layer
   - `src/lib/mock-store.ts` provides an in-browser fallback store when no backend URL is configured.
   - This module persists signals in `localStorage` and computes live price values and ROI to mimic a backend.
   - `src/lib/types.ts` defines the data contracts used across components and services.

4. Utility layer
   - `src/lib/format.ts` handles number formatting, percentages, countdown timers, and ROI calculation.
   - `src/lib/utils.ts` contains shared helpers used by the app.

## Data flow

- The app starts in `src/main.jsx`, rendering `App` inside `React.StrictMode`.
- `App` selects the current page and passes data into the layout.
- Signal pages and components fetch data using the service layer or in-browser mock store.
- UI components are responsible for display and user interactions, while hooks manage polling and refresh behavior.

## State management

- The app uses React state and component props rather than a centralized external state manager.
- Hooks such as `useSignals` and `useAutoRefresh` keep code reusable while isolating UI from data polling.
- The local mock store is the default source of truth for signal persistence, with the API layer available for remote integration.

## Extensibility

- Add a backend by implementing the same signal API contract and setting `VITE_API_BASE_URL`.
- Add new signal attributes by extending `src/lib/types.ts` and updating the API payload shape.
- Add authenticated routes or advanced user flows without changing the core component architecture.

## Deployment notes

- Build with `npm run build`.
- For production, ensure the backend provides the same REST endpoints and preserves the signal shapes expected by `src/services/api.js`.
