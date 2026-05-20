export type Direction = "BUY" | "SELL";

export type SignalStatus =
  | "OPEN"
  | "TARGET_HIT"
  | "STOPLOSS_HIT"
  | "EXPIRED";

export interface Signal {
  id: string;
  symbol: string;            // e.g. BTCUSDT
  direction: Direction;
  entry_price: number;
  stop_loss: number;
  target_price: number;
  entry_time: string;        // ISO
  expiry_time: string;       // ISO
  source?: string;           // KOL / influencer handle
  status: SignalStatus;
  current_price?: number;
  roi_pct?: number;
  created_at: string;
}

export interface CreateSignalInput {
  symbol: string;
  direction: Direction;
  entry_price: number;
  stop_loss: number;
  target_price: number;
  entry_time: string;
  expiry_time: string;
  source?: string;
}

export interface SignalStatusResponse {
  id: string;
  current_price: number;
  status: SignalStatus;
  roi_pct: number;
  time_remaining_ms: number;
}
