import { Link } from "react-router-dom";
import type { Signal } from "@/lib/types";
import { fmtPct, fmtPrice } from "@/lib/format";
import { DirectionBadge } from "./DirectionBadge";
import { StatusBadge } from "./StatusBadge";
import { Countdown } from "./Countdown";
import { Trash2 } from "lucide-react";
export function SignalTable({ signals, onDelete }: { signals: Signal[], onDelete: (id: string) => void }) {

  if (signals.length === 0) {
    return (
      <div className="border border-border rounded-md p-12 text-center text-mono text-xs text-muted-foreground">
        NO_SIGNALS_FOUND — create a signal to begin monitoring.
      </div>
    );
  }

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="text-mono text-[10px] tracking-wider text-muted-foreground bg-surface-elevated">
            <th className="text-left px-4 py-3">SYMBOL</th>
            <th className="text-left px-4 py-3">SOURCE</th>
            <th className="text-left px-4 py-3">DIR</th>
            <th className="text-right px-4 py-3">ENTRY</th>
            <th className="text-right px-4 py-3">LIVE</th>
            <th className="text-right px-4 py-3">ROI</th>
            <th className="text-left px-4 py-3">STATUS</th>
            <th className="text-right px-4 py-3">EXPIRY</th>
            <th className="w-12"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {signals.map((s) => {
            const roi = s.roi_pct ?? 0;
            const roiCls = roi > 0 ? "text-primary" : roi < 0 ? "text-danger" : "text-muted-foreground";
            return (
              <tr key={s.id} className="hover:bg-surface-container/50 transition-colors">
                <td className="px-4 py-3">
                  <Link to={`/signals/${s.id}`} className="text-display text-sm font-semibold hover:text-primary">
                    {s.symbol}
                  </Link>
                </td>
                <td className="px-4 py-3 text-mono text-xs text-muted-foreground">{s.source ?? "—"}</td>
                <td className="px-4 py-3"><DirectionBadge direction={s.direction} /></td>
                <td className="px-4 py-3 text-right text-mono text-xs">{fmtPrice(s.entry_price)}</td>
                <td className="px-4 py-3 text-right text-mono text-xs">{fmtPrice(s.current_price)}</td>
                <td className={`px-4 py-3 text-right text-mono text-xs font-semibold ${roiCls}`}>{fmtPct(roi)}</td>
                <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                <td className="px-4 py-3 text-right"><Countdown to={s.expiry_time} /></td>
                <td className="px-2 py-3">
                  <button
                    onClick={() => confirm(`Delete signal ${s.symbol}?`) && onDelete(s.id)}
                    className="text-muted-foreground hover:text-danger p-1"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
