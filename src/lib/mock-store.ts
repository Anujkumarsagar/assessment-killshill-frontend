/**
 * In-browser mock store used when no backend (VITE_API_URL) is configured.
 * Persists signals in localStorage and simulates live prices via a random
 * walk seeded from the symbol. Replace with real API once backend is wired.
 */
import type { CreateSignalInput, Signal, SignalStatus, SignalStatusResponse } from "./types";
import { calcRoi } from "./format";

const KEY = "quantcore.signals.v1";

function load(): Signal[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Signal[]) : seed();
  } catch {
    return [];
  }
}

function save(list: Signal[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

function uid() {
  return "sig_" + Math.random().toString(36).slice(2, 10);
}

function seed(): Signal[] {
  const now = Date.now();
  const list: Signal[] = [
    mkSeed("BTCUSDT", "BUY", 62400, 61000, 64500, "@CryptoWhaleAI", now - 3600_000, now + 4 * 3600_000),
    mkSeed("ETHUSDT", "SELL", 3450, 3520, 3300, "@AlphaSeeker", now - 1800_000, now + 2 * 3600_000),
    mkSeed("SOLUSDT", "BUY", 142.1, 138, 165, "@SolanaSage", now - 600_000, now + 12 * 3600_000),
    mkSeed("LINKUSDT", "BUY", 18.2, 17.5, 19.5, "@OracleInsiders", now - 120_000, now + 23 * 3600_000),
  ];
  save(list);
  return list;
}

function mkSeed(symbol: string, direction: "BUY" | "SELL", entry: number, stop: number, target: number, source: string, entry_time_ms: number, expiry_ms: number): Signal {
  return {
    id: uid(),
    symbol,
    direction,
    entry_price: entry,
    stop_loss: stop,
    target_price: target,
    source,
    entry_time: new Date(entry_time_ms).toISOString(),
    expiry_time: new Date(expiry_ms).toISOString(),
    status: "OPEN",
    created_at: new Date(entry_time_ms).toISOString(),
  };
}

// Deterministic-ish live price: random walk anchored to entry price
function livePrice(s: Signal): number {
  const elapsed = (Date.now() - new Date(s.entry_time).getTime()) / 1000;
  const seed = s.symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const wave = Math.sin(elapsed / 30 + seed) * 0.012 + Math.cos(elapsed / 11 + seed) * 0.006;
  return +(s.entry_price * (1 + wave)).toFixed(s.entry_price < 10 ? 4 : 2);
}

function evaluate(s: Signal): Signal {
  if (s.status !== "OPEN") {
    return { ...s, current_price: s.current_price ?? s.entry_price, roi_pct: calcRoi(s.entry_price, s.current_price ?? s.entry_price, s.direction) };
  }
  const current = livePrice(s);
  let status: SignalStatus = "OPEN";
  if (s.direction === "BUY") {
    if (current >= s.target_price) status = "TARGET_HIT";
    else if (current <= s.stop_loss) status = "STOPLOSS_HIT";
  } else {
    if (current <= s.target_price) status = "TARGET_HIT";
    else if (current >= s.stop_loss) status = "STOPLOSS_HIT";
  }
  if (status === "OPEN" && Date.now() > new Date(s.expiry_time).getTime()) status = "EXPIRED";
  return { ...s, current_price: current, status, roi_pct: calcRoi(s.entry_price, current, s.direction) };
}

export const mockApi = {
  async list(): Promise<Signal[]> {
    return load().map(evaluate);
  },
  async get(id: string): Promise<Signal | null> {
    const s = load().find((x) => x.id === id);
    return s ? evaluate(s) : null;
  },
  async create(input: CreateSignalInput): Promise<Signal> {
    const s: Signal = {
      id: uid(),
      ...input,
      status: "OPEN",
      created_at: new Date().toISOString(),
    };
    const list = load();
    list.unshift(s);
    save(list);
    return evaluate(s);
  },
  async remove(id: string): Promise<void> {
    save(load().filter((x) => x.id !== id));
  },
  async status(id: string): Promise<SignalStatusResponse | null> {
    const s = await this.get(id);
    if (!s) return null;
    return {
      id: s.id,
      current_price: s.current_price ?? s.entry_price,
      status: s.status,
      roi_pct: s.roi_pct ?? 0,
      time_remaining_ms: Math.max(0, new Date(s.expiry_time).getTime() - Date.now()),
    };
  },
};
