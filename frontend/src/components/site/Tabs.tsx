import { useState, type ReactNode } from "react";

export type Tab = { id: string; label: string; content: ReactNode };

export function Tabs({ tabs, initial }: { tabs: Tab[]; initial?: string }) {
  const [active, setActive] = useState(initial ?? tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div>
      <div className="flex flex-wrap gap-1 border-b border-hairline">
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`relative px-5 py-3 text-sm transition-colors ${
                on ? "text-navy" : "text-muted-foreground hover:text-navy"
              }`}
            >
              {t.label}
              {on && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-gold" />}
            </button>
          );
        })}
      </div>
      <div className="pt-8">{current?.content}</div>
    </div>
  );
}
