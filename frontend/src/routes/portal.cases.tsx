import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/app/AppShell";
import { CheckCircle2, Circle, Loader2, Filter, Search } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

export const Route = createFileRoute("/portal/cases")({
  head: () => ({
    meta: [
      { title: "Case Tracking — Aegis Client Portal" },
      { name: "description", content: "Real-time phase tracking, activity log and case team details for every open matter." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Cases,
});

type Status = "on-track" | "priority" | "complete";

const cases = [
  { r: "AGS-482910", t: "Crypto fraud · Binance USDT", a: 342500, opened: "42 days ago", phase: 3, status: "on-track" as Status, active: true },
  { r: "AGS-471102", t: "Forex broker · offshore", a: 88000, opened: "6 months ago", phase: 5, status: "complete" as Status },
  { r: "AGS-459844", t: "Wire fraud · payment gateway", a: 14200, opened: "9 months ago", phase: 5, status: "complete" as Status },
];

const phases = [
  { n: "Intake", s: "done", d: "Case accepted 42 days ago" },
  { n: "Evidence", s: "done", d: "Tracing complete, report delivered" },
  { n: "Strategy", s: "active", d: "Chargeback + exchange freeze in motion" },
  { n: "Recovery", s: "pending", d: "Escrow settlement" },
  { n: "Return of funds", s: "pending", d: "Final report & disbursement" },
];

const activity = [
  { d: "Today · 09:12", who: "Sofia Marchetti", t: "Freeze request accepted by exchange" },
  { d: "Yesterday · 15:04", who: "Julian Osei", t: "Second wallet cluster identified — added to dossier" },
  { d: "3 days ago", who: "Marcus Rhee", t: "Chargeback strategy filed with issuer" },
  { d: "20 days ago", who: "Julian Osei", t: "Forensic tracing complete — report uploaded" },
  { d: "42 days ago", who: "Sofia Marchetti", t: "Case accepted — engagement countersigned" },
];

function Cases() {
  const [selected, setSelected] = useState(cases[0].r);
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [q, setQ] = useState("");

  const list = cases
    .filter((c) => filter === "all" || c.status === filter)
    .filter((c) => !q || c.r.toLowerCase().includes(q.toLowerCase()) || c.t.toLowerCase().includes(q.toLowerCase()));
  const active = cases.find((c) => c.r === selected) ?? cases[0];

  return (
    <AppShell title="My Cases" subtitle="Track every phase in real time.">
      <div className="grid lg:grid-cols-[340px_1fr] gap-6">
        {/* Case list */}
        <aside className="space-y-4">
          <div className="rounded-sm border border-hairline bg-card p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Search cases"
                className="w-full rounded-sm border border-hairline pl-9 pr-3 py-2 text-sm focus:border-navy focus:outline-none"
              />
            </div>
            <div className="flex gap-1">
              {(["all", "on-track", "priority", "complete"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-[11px] px-2.5 py-1 rounded-sm border ${filter === f ? "bg-navy text-bone border-navy" : "border-hairline text-navy"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <motion.div variants={stagger(0, 0.06)} initial="hidden" animate="show" className="space-y-2">
            <AnimatePresence mode="popLayout">
              {list.map((c) => {
                const on = c.r === selected;
                return (
                  <motion.button
                    layout
                    key={c.r}
                    variants={fadeUp}
                    exit={{ opacity: 0, scale: 0.98 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelected(c.r)}
                    className={`w-full text-left rounded-sm border p-4 transition-colors ${
                      on ? "border-navy bg-card shadow-soft" : "border-hairline bg-card hover:border-navy/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-mono text-navy/60">{c.r}</div>
                      <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm ${
                        c.status === "complete" ? "bg-secondary text-navy" :
                        c.status === "priority" ? "bg-destructive/10 text-destructive" :
                        "bg-gold/10 text-gold"
                      }`}>{c.status}</span>
                    </div>
                    <div className="mt-2 text-sm text-navy">{c.t}</div>
                    <div className="mt-1 text-xs text-muted-foreground">${c.a.toLocaleString()} · {c.opened}</div>
                    <div className="mt-3 h-1 bg-hairline rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(c.phase / 5) * 100}%` }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gold"
                      />
                    </div>
                  </motion.button>
                );
              })}
              {list.length === 0 && (
                <div className="rounded-sm border border-dashed border-hairline p-8 text-center text-sm text-muted-foreground">
                  No cases match your filters.
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </aside>

        {/* Case detail */}
        <div className="space-y-6">
          <div className="rounded-sm bg-card border border-hairline p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-gold">{active.r}</div>
                <div className="mt-2 font-serif text-2xl text-navy">{active.t} · ${active.a.toLocaleString()}</div>
              </div>
              <div className="rounded-sm bg-gold/10 text-navy px-4 py-2 text-sm">
                Phase {active.phase} of 5 · {active.status}
              </div>
            </div>

            <div className="mt-10 hidden md:grid grid-cols-5 gap-2">
              {phases.map((p, i) => (
                <div key={p.n} className="text-center">
                  <div className={`h-1 rounded-full ${i < active.phase - 1 ? "bg-gold" : i === active.phase - 1 ? "bg-gold/50" : "bg-hairline"}`} />
                  <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{p.n}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-5">
              {phases.map((p, i) => {
                const Icon = p.s === "done" ? CheckCircle2 : p.s === "active" ? Loader2 : Circle;
                return (
                  <div key={p.n} className="flex items-start gap-5 hairline-b pb-5 last:border-b-0">
                    <Icon className={`h-6 w-6 mt-0.5 ${p.s === "done" ? "text-gold" : p.s === "active" ? "text-navy animate-spin" : "text-muted-foreground/40"}`} />
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Phase 0{i + 1}</div>
                      <div className="font-serif text-xl text-navy mt-1">{p.n}</div>
                      <div className="text-sm text-muted-foreground mt-1">{p.d}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-sm bg-card border border-hairline p-6">
              <div className="text-xs uppercase tracking-widest text-gold">Fees</div>
              <div className="mt-3 text-sm text-muted-foreground">Contingency (20%)</div>
              <div className="font-serif text-3xl text-navy">${Math.round(active.a * 0.2).toLocaleString()}</div>
              <div className="mt-4 text-xs text-muted-foreground">Charged only upon successful recovery.</div>
            </div>
            <div className="rounded-sm bg-card border border-hairline p-6">
              <div className="text-xs uppercase tracking-widest text-gold">Case team</div>
              <div className="mt-3 space-y-2 text-sm text-navy">
                <div>Sofia Marchetti — Client lead</div>
                <div>Julian Osei — Lead investigator</div>
                <div>Marcus Rhee — Legal counsel</div>
              </div>
            </div>
            <div className="rounded-sm bg-navy text-bone p-6">
              <div className="text-xs uppercase tracking-widest text-gold">Next milestone</div>
              <div className="mt-3 font-serif text-2xl">Exchange freeze</div>
              <div className="mt-2 text-sm text-bone/70">Expected within 48 hours.</div>
              <div className="mt-4 h-1 bg-bone/10 rounded-full overflow-hidden">
                <div className="h-full bg-gold" style={{ width: "78%" }} />
              </div>
            </div>
          </div>

          <div className="rounded-sm bg-card border border-hairline">
            <div className="px-6 py-4 hairline-b border-b flex items-center justify-between">
              <div className="font-serif text-xl text-navy">Activity log</div>
              <button className="text-xs text-navy hover:text-gold inline-flex items-center gap-1">
                <Filter className="h-3 w-3" /> Filter
              </button>
            </div>
            <ul>
              {activity.map((a, i) => (
                <li key={i} className="px-6 py-4 hairline-b border-b last:border-b-0 flex items-start gap-4">
                  <div className="h-2 w-2 mt-2 rounded-full bg-gold" />
                  <div className="flex-1">
                    <div className="text-sm text-navy">{a.t}</div>
                    <div className="text-xs text-muted-foreground mt-1">{a.who} · {a.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
