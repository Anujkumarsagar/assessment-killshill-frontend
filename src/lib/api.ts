/**
 * Thin API client. If VITE_API_URL is set, it hits the real backend.
 * Otherwise it falls back to an in-browser mock store so the UI is
 * fully functional out of the box.
 *
 * Endpoints (see BACKEND.md):
 *   POST   /api/signals
 *   GET    /api/signals
 *   GET    /api/signals/:id
 *   DELETE /api/signals/:id
 *   GET    /api/signals/:id/status
 */
import type { CreateSignalInput, Signal, SignalStatusResponse } from "./types";
import { mockApi } from "./mock-store";

const BASE = (import.meta as any).env?.VITE_API_URL as string | undefined;

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${body || res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const signalsApi = {
  list: (): Promise<Signal[]> =>
    BASE ? http("/api/signals") : mockApi.list(),

  get: (id: string): Promise<Signal | null> =>
    BASE ? http(`/api/signals/${id}`) : mockApi.get(id),

  create: (input: CreateSignalInput): Promise<Signal> =>
    BASE
      ? http("/api/signals", { method: "POST", body: JSON.stringify(input) })
      : mockApi.create(input),

  remove: (id: string): Promise<void> =>
    BASE
      ? http(`/api/signals/${id}`, { method: "DELETE" }).then(() => undefined)
      : mockApi.remove(id),

  status: (id: string): Promise<SignalStatusResponse | null> =>
    BASE ? http(`/api/signals/${id}/status`) : mockApi.status(id),
};
