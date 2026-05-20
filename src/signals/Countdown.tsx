import { useEffect, useState } from "react";
import { fmtCountdown } from "@/lib/format";

export function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const ms = target - now;
  const expired = ms <= 0;
  return (
    <span className={"text-mono text-xs " + (expired ? "text-warning" : "text-foreground")}>
      {fmtCountdown(ms)}
    </span>
  );
}
