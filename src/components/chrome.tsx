import { Link } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Readiness } from "@/data/catalog";
import { niches } from "@/data/niches";
import { copyText } from "@/lib/files";

export function Wordmark({ niche }: { niche: string }) {
  return (
    <Link to="/" search={{ niche }} className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-sm bg-ink font-serif text-lg text-paper">R</span>
      <span className="leading-tight">
        <span className="block font-serif text-xl tracking-tight">Ready Desk</span>
        <span className="block text-xs text-muted">Digital product studio</span>
      </span>
    </Link>
  );
}

export function NicheSwitch({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Who the product is written for">
      {niches.map((item) => {
        const on = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(item.id)}
            className={
              on
                ? "min-h-11 rounded-md bg-ink px-3 text-sm font-semibold text-paper"
                : "min-h-11 rounded-md border border-line bg-sheet px-3 text-sm font-medium text-ink hover:border-ink"
            }
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function StatusPill({ readiness }: { readiness: Readiness }) {
  const today = readiness === "today";
  return (
    <span
      className={
        today
          ? "inline-flex items-center rounded-sm bg-forest-soft px-2 py-1 text-xs font-semibold tracking-wide text-forest uppercase"
          : "inline-flex items-center rounded-sm bg-brick-soft px-2 py-1 text-xs font-semibold tracking-wide text-brick uppercase"
      }
    >
      {today ? "Sell today" : "Needs an account"}
    </span>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-sheet px-3 text-sm font-semibold text-ink hover:border-ink"
      onClick={() => {
        void copyText(text).then(() => {
          setDone(true);
          window.setTimeout(() => setDone(false), 1400);
        });
      }}
    >
      {done ? <Check className="size-4 text-forest" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      {done ? "Copied" : label}
    </button>
  );
}

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-forest px-4 text-sm font-semibold text-paper hover:bg-ink";
export const btnGhost =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line bg-sheet px-4 text-sm font-semibold text-ink hover:border-ink";
