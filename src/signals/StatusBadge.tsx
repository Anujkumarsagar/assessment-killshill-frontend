import type { SignalStatus } from "@/lib/types";

const MAP: Record<SignalStatus, { label: string; cls: string }> = {
  OPEN:         { label: "OPEN",         cls: "border-primary/40 text-primary bg-primary/5" },
  TARGET_HIT:   { label: "TARGET_HIT",   cls: "border-border text-foreground bg-surface-container" },
  STOPLOSS_HIT: { label: "STOPLOSS_HIT", cls: "border-danger/40 text-danger bg-danger/5" },
  EXPIRED:      { label: "EXPIRED",      cls: "border-warning/40 text-warning bg-warning/5" },
};

export function StatusBadge({ status }: { status: SignalStatus }) {
  const m = MAP[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-mono text-[10px] tracking-wider border rounded ${m.cls}`}>
      {m.label}
    </span>
  );
}
