export const fmtPrice = (n: number | undefined | null, dp = 2) =>
  n == null || Number.isNaN(n) ? "—" : n.toLocaleString(undefined, { minimumFractionDigits: dp, maximumFractionDigits: dp });

export const fmtPct = (n: number | undefined | null) => {
  if (n == null) return "—";
  const num = Number(n);
  if (!Number.isFinite(num)) return "—";
  const sign = num > 0 ? "+" : "";
  return `${sign}${num.toFixed(2)}%`;
};

export function fmtCountdown(ms: number) {
  if (ms <= 0) return "00:00:00";
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600).toString().padStart(2, "0");
  const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${h}:${m}:${sec}`;
}

export function calcRoi(entry: number, current: number, direction: "BUY" | "SELL") {
  if (!entry || !current) return 0;
  return direction === "BUY"
    ? ((current - entry) / entry) * 100
    : ((entry - current) / entry) * 100;
}
