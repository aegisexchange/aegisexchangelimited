import { useState, type ReactNode } from "react";
import { Plus, Minus } from "lucide-react";

export type FaqItem = { q: string; a: ReactNode };

export function Accordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-left group"
            >
              <span className="font-serif text-xl md:text-2xl text-navy group-hover:text-gold transition-colors">
                {it.q}
              </span>
              <span className="shrink-0 h-8 w-8 grid place-items-center rounded-full border border-hairline text-navy">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="text-muted-foreground leading-relaxed max-w-3xl">{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
