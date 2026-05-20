import type { Direction } from "@/lib/types";

export function DirectionBadge({ direction }: { direction: Direction }) {
  const isBuy = direction === "BUY";
  return (
    <span
      className={
        "inline-flex items-center px-2 py-0.5 text-mono text-[10px] tracking-wider border rounded " +
        (isBuy
          ? "border-primary/40 text-primary bg-primary/5"
          : "border-danger/40 text-danger bg-danger/5")
      }
    >
      {isBuy ? "LONG" : "SHORT"}
    </span>
  );
}
