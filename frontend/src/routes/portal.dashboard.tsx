import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";
import { ArrowRight, TrendingUp, FileText, MessageSquare, Calendar, DollarSign, Plus, ChevronRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Counter } from "@/components/site/Counter";
import { fadeUp, stagger, hoverLift } from "@/lib/motion";

export const Route = createFileRoute("/portal/dashboard")({
  head: () => ({
    meta: [
      { title: "Case Overview — Aegis Client Portal" },
      { name: "description", content: "Your case at a glance: recovery progress, activity timeline, case team and pending actions." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Dashboard,
});

const chart = [22, 28, 35, 32, 44, 48, 55, 62, 68, 71, 74, 82];

function Dashboard() {
  const [range, setRange] = useState<"30d" | "90d" | "all">("all");

  return (
    <AppShell title="Good afternoon, Marcus." subtitle="Case AGS-482910 · Phase 03 · Recovery strategy">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-sm bg-navy text-bone p-6 md:p-8 mb-6 border border-navy-800"
      >
        <div className="absolute inset-0 bg-dot-grid-navy opacity-60" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-gold">
              <Sparkles className="h-3 w-3" /> Today's brief
            </div>
            <div className="mt-2 font-serif text-2xl md:text-3xl">Freeze acknowledged — funds pending release.</div>
            <div className="mt-1 text-sm text-bone/70">Sofia will call once the exchange confirms · est. 48h.</div>
          </div>
          <Link
            to="/portal/messages"
            className="inline-flex items-center gap-2 rounded-sm bg-gold text-navy px-4 py-2.5 text-sm hover:bg-gold-soft transition-colors"
          >
            Open thread <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      {/* KPI cards */}
      <motion.div
        variants={stagger(0, 0.08)}
        initial="hidden"
        animate="show"
        className="grid lg:grid-cols-3 gap-6"
      >
        {[
          { l: "Assets under recovery", to: 342500, prefix: "$", d: "Traced across 4 wallets", icon: DollarSign, spark: [12, 18, 22, 28, 30, 34, 38, 42] },
          { l: "Amount recovered", to: 118200, prefix: "$", d: "34.5% of loss", icon: TrendingUp, spark: [4, 6, 8, 12, 18, 24, 30, 34] },
          { l: "Days active", to: 42, d: "Est. completion in 60 days", icon: Calendar, spark: [2, 6, 10, 16, 22, 28, 34, 42] },
        ].map((c) => (
          <motion.div
            key={c.l}
            variants={fadeUp}
            {...hoverLift}
            className="group rounded-sm bg-card border border-hairline p-6 relative overflow-hidden hover:border-navy/40 hover:shadow-soft transition-all"
          >
            <c.icon className="absolute top-6 right-6 h-4 w-4 text-gold/60 group-hover:text-gold transition-colors" />
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.l}</div>
            <div className="mt-3 font-serif text-4xl text-navy">
              <Counter to={c.to} prefix={c.prefix ?? ""} />
            </div>
            <div className="mt-2 text-sm text-gold">{c.d}</div>
            <svg viewBox="0 0 100 24" className="mt-4 w-full h-6 opacity-70">
              <path
                d={`M 0 ${24 - c.spark[0]} ${c.spark
                  .map((v, i) => `L ${(i / (c.spark.length - 1)) * 100} ${24 - v}`)
                  .join(" ")}`}
                fill="none"
                stroke="oklch(0.78 0.13 78)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Chart + quick actions */}
      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-sm bg-card border border-hairline p-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="eyebrow">Recovery progress</div>
              <h2 className="mt-2 font-serif text-2xl text-navy">Cumulative returns</h2>
            </div>
            <div className="flex gap-1 text-xs">
              {(["30d", "90d", "all"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-3 py-1.5 rounded-sm border ${range === r ? "bg-navy text-bone border-navy" : "border-hairline text-navy"}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 400 140" className="mt-6 w-full h-40">
            <defs>
              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.78 0.13 78)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="oklch(0.78 0.13 78)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 35, 70, 105, 140].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="oklch(0.9 0.01 260)" strokeWidth="0.5" />
            ))}
            <path
              d={`M 0 ${140 - chart[0]} ${chart.map((v, i) => `L ${(i / (chart.length - 1)) * 400} ${140 - v}`).join(" ")} L 400 140 L 0 140 Z`}
              fill="url(#fill)"
            />
            <path
              d={`M 0 ${140 - chart[0]} ${chart.map((v, i) => `L ${(i / (chart.length - 1)) * 400} ${140 - v}`).join(" ")}`}
              fill="none" stroke="oklch(0.78 0.13 78)" strokeWidth="2"
            />
            {chart.map((v, i) => (
              <circle key={i} cx={(i / (chart.length - 1)) * 400} cy={140 - v} r="2.5" fill="oklch(0.22 0.045 262)" />
            ))}
          </svg>
          <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Wk 1</span><span>Wk 12</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-sm bg-navy text-bone p-6">
            <div className="text-xs tracking-widest uppercase text-gold">Quick actions</div>
            <div className="mt-4 space-y-2">
              {[
                { l: "Upload evidence", to: "/portal/vault" },
                { l: "Message analyst", to: "/portal/messages" },
                { l: "View timeline", to: "/portal/cases" },
                { l: "Download report", to: "/portal/vault" },
              ].map((a) => (
                <Link key={a.l} to={a.to} className="flex items-center justify-between py-2 hairline-b border-b border-bone/10 text-sm text-bone hover:text-gold">
                  {a.l} <ChevronRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-sm bg-card border border-hairline p-6">
            <FileText className="h-5 w-5 text-gold" />
            <div className="mt-3 font-serif text-xl text-navy">Awaiting from you</div>
            <ul className="mt-3 text-sm text-muted-foreground space-y-2">
              <li>· Signed engagement addendum</li>
              <li>· KYC — proof of address</li>
            </ul>
            <Link to="/portal/vault" className="mt-4 inline-flex text-sm text-navy hover:text-gold">
              Upload documents →
            </Link>
          </div>
        </div>
      </div>

      {/* Timeline + message */}
      <div className="mt-6 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-sm bg-card border border-hairline p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-navy">Case timeline</h2>
            <Link to="/portal/cases" className="text-sm text-navy hover:text-gold inline-flex items-center gap-1">
              Full view <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 space-y-6">
            {[
              { d: "Today", t: "Freeze request accepted by exchange", s: "active" },
              { d: "3 days ago", t: "Second wallet cluster identified", s: "done" },
              { d: "8 days ago", t: "Chargeback strategy filed with issuer", s: "done" },
              { d: "20 days ago", t: "Forensic tracing complete", s: "done" },
              { d: "42 days ago", t: "Case accepted", s: "done" },
            ].map((e) => (
              <div key={e.t} className="flex items-start gap-4">
                <div className={`mt-1.5 h-2.5 w-2.5 rounded-full ${e.s === "active" ? "bg-gold ring-4 ring-gold/20" : "bg-navy/30"}`} />
                <div className="flex-1 hairline-b border-b pb-6 last:border-0">
                  <div className="text-sm text-navy">{e.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{e.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-sm bg-card border border-hairline p-6">
            <MessageSquare className="h-5 w-5 text-gold" />
            <div className="mt-3 font-serif text-xl text-navy">Sofia Marchetti</div>
            <div className="text-xs text-muted-foreground">Client lead · 2 min ago</div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              "Freeze acknowledged. I'll call once the exchange confirms funds — likely within 48h."
            </p>
            <Link to="/portal/messages" className="mt-4 inline-flex text-sm text-navy hover:text-gold">
              Reply →
            </Link>
          </div>

          <div className="rounded-sm bg-card border border-hairline p-6">
            <div className="flex items-center justify-between">
              <div className="text-xs uppercase tracking-widest text-gold">Case team</div>
              <button className="text-navy hover:text-gold"><Plus className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { n: "Sofia Marchetti", r: "Client lead" },
                { n: "Julian Osei", r: "Investigator" },
                { n: "Marcus Rhee", r: "Legal" },
              ].map((m) => (
                <div key={m.n} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-navy text-gold grid place-items-center text-xs font-serif">
                    {m.n[0]}
                  </div>
                  <div>
                    <div className="text-sm text-navy">{m.n}</div>
                    <div className="text-[11px] text-muted-foreground">{m.r}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
