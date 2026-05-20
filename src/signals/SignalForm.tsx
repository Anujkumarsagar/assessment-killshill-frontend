import { useState } from "react";
import { toast } from "sonner";
import type { CreateSignalInput, Direction } from "@/lib/types";

const BINANCE_PAIR = /^[A-Z0-9]{4,12}$/;

interface FormErrors {
  symbol?: string;
  entry_price?: string;
  stop_loss?: string;
  target_price?: string;
  entry_time?: string;
  expiry_time?: string;
  direction?: string;
}

function toIso(local: string) {
  return local ? new Date(local).toISOString() : "";
}

export function SignalForm({ onSubmit, isPending }: { onSubmit: (data: CreateSignalInput) => Promise<void>, isPending?: boolean }) {

  const [symbol, setSymbol] = useState("BTCUSDT");
  const [direction, setDirection] = useState<Direction>("BUY");
  const [entry, setEntry] = useState("");
  const [stop, setStop] = useState("");
  const [target, setTarget] = useState("");
  const [source, setSource] = useState("");
  const [entryTime, setEntryTime] = useState(() => new Date().toISOString().slice(0, 16));
  const [expiryTime, setExpiryTime] = useState(() => new Date(Date.now() + 24 * 3600_000).toISOString().slice(0, 16));
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!BINANCE_PAIR.test(symbol.trim().toUpperCase())) e.symbol = "Symbol must follow Binance nomenclature (e.g. BTCUSDT)";
    const eP = +entry, sP = +stop, tP = +target;
    if (!entry || eP <= 0) e.entry_price = "Entry price must be > 0";
    if (!stop || sP <= 0) e.stop_loss = "Stop loss must be > 0";
    if (!target || tP <= 0) e.target_price = "Target price must be > 0";

    if (eP && sP && tP) {
      if (direction === "BUY") {
        if (sP >= eP) e.stop_loss = "BUY: Stop loss must be below entry";
        if (tP <= eP) e.target_price = "BUY: Target must be above entry";
      } else {
        if (sP <= eP) e.stop_loss = "SELL: Stop loss must be above entry";
        if (tP >= eP) e.target_price = "SELL: Target must be below entry";
      }
    }

    const now = Date.now();
    const eT = new Date(entryTime).getTime();
    const xT = new Date(expiryTime).getTime();
    if (!entryTime || isNaN(eT)) e.entry_time = "Entry time required";
    else if (eT < now - 24 * 3600_000) e.entry_time = "Entry time can be at most 24h in the past";
    else if (eT > now + 60_000) e.entry_time = "Entry time cannot be in the future";

    if (!expiryTime || isNaN(xT)) e.expiry_time = "Expiry time required";
    else if (xT <= eT + 15 * 60_000) e.expiry_time = "Expiry must be at least 15 min after entry";

    return e;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const eMap = validate();
    setErrors(eMap);
    if (Object.keys(eMap).length) {
      toast.error("Validation failed", { description: "Fix the highlighted fields." });
      return;
    }

    const input: CreateSignalInput = {
      symbol: symbol.trim().toUpperCase(),
      direction,
      entry_price: +entry,
      stop_loss: +stop,
      target_price: +target,
      entry_time: toIso(entryTime),
      expiry_time: toIso(expiryTime),
      source: source.trim() || undefined,
    };

    try {
      await onSubmit(input);
      toast.success("Signal created", { description: `${input.symbol} ${input.direction} @ ${input.entry_price}` });
    } catch (err: any) {
      toast.error("Failed to create signal", { description: err?.message });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Section index="01" title="Signal Configuration">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Trading Pair" error={errors.symbol} hint="Must follow Binance pair nomenclature.">
            <input value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} placeholder="e.g. BTCUSDT" className={inputCls(!!errors.symbol)} />
          </Field>

          <Field label="Direction" error={errors.direction}>
            <div className="grid grid-cols-2 gap-2">
              <DirBtn active={direction === "BUY"} onClick={() => setDirection("BUY")} variant="buy" />
              <DirBtn active={direction === "SELL"} onClick={() => setDirection("SELL")} variant="sell" />
            </div>
          </Field>

          <Field label="Source (KOL handle)">
            <input value={source} onChange={(e) => setSource(e.target.value)} placeholder="@CryptoWhaleAI" className={inputCls(false)} />
          </Field>
        </div>
      </Section>

      <Section index="02" title="Technical Parameters">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Field label="Entry Price" error={errors.entry_price}>
            <PriceInput value={entry} onChange={setEntry} error={!!errors.entry_price} />
          </Field>
          <Field label="Stop Loss" error={errors.stop_loss}>
            <PriceInput value={stop} onChange={setStop} error={!!errors.stop_loss} />
          </Field>
          <Field label="Target Price" error={errors.target_price}>
            <PriceInput value={target} onChange={setTarget} error={!!errors.target_price} />
          </Field>
        </div>
      </Section>

      <Section index="03" title="Time Configuration">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Entry Date & Time" error={errors.entry_time}>
            <input type="datetime-local" value={entryTime} onChange={(e) => setEntryTime(e.target.value)} className={inputCls(!!errors.entry_time)} />
          </Field>
          <Field label="Expiry Date & Time" error={errors.expiry_time}>
            <input type="datetime-local" value={expiryTime} onChange={(e) => setExpiryTime(e.target.value)} className={inputCls(!!errors.expiry_time)} />
          </Field>
        </div>
      </Section>

      <div className="flex items-center justify-between border border-border rounded-md p-4 bg-surface-container">
        <div className="text-mono text-xs text-muted-foreground max-w-md">
          SYSTEM: All parameters will be validated against live Binance order books upon submission.
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-3 bg-primary text-primary-foreground text-mono text-xs font-bold tracking-wider rounded hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "SUBMITTING..." : "SUBMIT_SIGNAL.EXE"}
        </button>
      </div>
    </form>
  );
}

function Section({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border rounded-md p-6 bg-surface-container/40">
      <div className="flex items-center gap-3 mb-5">
        <span className="text-mono text-[10px] px-2 py-1 bg-surface-container border border-border rounded text-muted-foreground">{index}</span>
        <h2 className="text-display text-lg font-semibold text-primary">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-mono text-[10px] tracking-wider text-muted-foreground mb-2">{label.toUpperCase()}</label>
      {children}
      {error ? (
        <p className="mt-1.5 text-mono text-[10px] text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-mono text-[10px] text-muted-foreground italic">{hint}</p>
      ) : null}
    </div>
  );
}

function PriceInput({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: boolean }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-mono text-xs">$</span>
      <input
        type="number"
        step="any"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0.00"
        className={inputCls(!!error) + " pl-7"}
      />
    </div>
  );
}

function DirBtn({ active, onClick, variant }: { active: boolean; onClick: () => void; variant: "buy" | "sell" }) {
  const isBuy = variant === "buy";
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "py-2.5 rounded border text-mono text-xs tracking-wider transition-colors " +
        (active
          ? isBuy
            ? "bg-primary/10 border-primary text-primary"
            : "bg-danger/10 border-danger text-danger"
          : "border-border text-muted-foreground hover:text-foreground")
      }
    >
      <span className={"inline-block w-1.5 h-1.5 rounded-full mr-2 " + (isBuy ? "bg-primary" : "bg-danger")} />
      {isBuy ? "BUY" : "SELL"}
    </button>
  );
}

function inputCls(error: boolean) {
  return (
    "w-full bg-surface border rounded-md px-3 py-2.5 text-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 " +
    (error ? "border-danger/60" : "border-border")
  );
}
