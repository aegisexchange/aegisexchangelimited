import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/site/Accordion";
import { TestimonialCarousel } from "@/components/site/TestimonialCarousel";
import {
  ArrowRight, Check, ShieldCheck, Search, Scale, Wallet,
  FileText, Radar, Gavel, Vault, Clock, Sparkles, Phone, CalendarClock,
} from "lucide-react";


export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — The Aegis Recovery Journey" },
      { name: "description", content: "Our four-phase asset recovery process, from confidential intake through evidence gathering, strategy, and return of funds via escrow." },
      { property: "og:title", content: "How It Works — The Aegis Recovery Journey" },
      { property: "og:description", content: "The Aegis recovery process, phase by phase — intake, evidence, strategy, return of funds." },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

type Phase = {
  n: string;
  t: string;
  duration: string;
  d: string;
  bullets: string[];
  output: string;
  icon: typeof ShieldCheck;
  accent: string;
  metrics: { k: string; v: string }[];
};

const phases: Phase[] = [
  {
    n: "01",
    t: "Confidential intake",
    duration: "1–2 days",
    d: "You submit case details through our secure portal. A senior analyst reviews within 24 hours and confirms — free of charge — whether we can help.",
    bullets: ["24-hour response", "No cost, no obligation", "Bound by confidentiality", "Case reference generated"],
    output: "Written triage memo, engagement proposal.",
    icon: ShieldCheck,
    accent: "var(--gold)",
    metrics: [{ k: "24h", v: "Response" }, { k: "100%", v: "Confidential" }],
  },
  {
    n: "02",
    t: "Evidence & tracing",
    duration: "2–4 weeks",
    d: "We reconstruct the flow of funds using bank records, on-chain analysis and open-source intelligence, identifying counterparties and recoverable assets.",
    bullets: ["Forensic accounting", "On-chain wallet tracing", "OSINT & UBO mapping", "Regulatory record checks"],
    output: "Forensic report, counterparty dossier, asset schedule.",
    icon: Search,
    accent: "var(--copper)",
    metrics: [{ k: "1.4B", v: "Data points" }, { k: "97%", v: "Coverage" }],
  },
  {
    n: "03",
    t: "Recovery strategy",
    duration: "4–10 weeks",
    d: "You receive a written strategy: regulatory action, chargeback, cooperating-exchange freeze, or litigation — whichever route has the highest probability of return.",
    bullets: ["Regulatory complaints", "Bank & card chargebacks", "Exchange freeze requests", "Cross-border legal action"],
    output: "Filed complaints, freeze confirmations, settlement offers.",
    icon: Scale,
    accent: "var(--emerald)",
    metrics: [{ k: "20+", v: "Jurisdictions" }, { k: "71%", v: "Success rate" }],
  },
  {
    n: "04",
    t: "Return of funds",
    duration: "1–4 weeks",
    d: "Recovered assets settle through an independent escrow account. You are updated in real time through your client portal, with a final report on completion.",
    bullets: ["Independent escrow", "Live portal updates", "KYC-verified disbursement", "Detailed final reporting"],
    output: "Escrow settlement, disbursement, closing report.",
    icon: Wallet,
    accent: "var(--gold-deep)",
    metrics: [{ k: "$50M+", v: "Returned" }, { k: "T+3", v: "Settlement" }],
  },
];

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="The recovery journey"
        title={<>Four phases. One <span className="italic accent-swash">discipline.</span></>}
        intro="A transparent, linear process — you always know which phase your case is in and what has to happen next. Scroll to walk through the journey."
      />

      <JourneyRail />
      <FullTimeline />
      <YourPart />
      <LiveMonitor />
      <ProcessTestimonials />
      <ProcessFAQ />
      <FinalCTA />
    </>
  );
}

/* -------------------- Testimonials strip -------------------- */

const processTestimonials = [
  { quote: "By week two I had a written triage memo I could actually show my lawyer. By week ten the funds were back in escrow.", name: "Marcus Delacroix", role: "Private client · Geneva", recovered: "$340k" },
  { quote: "The portal took the anxiety out of it. I could see every filing, every response, every day.", name: "Helena Nakamura", role: "Family office · Tokyo", recovered: "$1.2M" },
  { quote: "Phase 02 alone — the forensic report — pushed the counterparty to settle before we got near court.", name: "Robert Ashford", role: "Corporate treasurer · London", recovered: "$780k" },
];

function ProcessTestimonials() {
  return (
    <section className="py-24 bg-secondary" aria-labelledby="process-clients">
      <div className="container-page">
        <div className="max-w-2xl">
          <div className="eyebrow">Clients on the process</div>
          <h2 id="process-clients" className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-tight">
            What the four phases <span className="italic accent-swash">feel like.</span>
          </h2>
        </div>
        <div className="mt-12">
          <TestimonialCarousel items={processTestimonials} />
        </div>
      </div>
    </section>
  );
}

/* -------------------- FAQ (process-specific) -------------------- */

const processFaqs = [
  { q: "How quickly does Phase 01 begin?", a: "A senior analyst reviews every intake within 24 hours. If we accept the case, Phase 02 usually starts within 3 business days." },
  { q: "Can I skip phases if my case is urgent?", a: "No — but phases run in parallel where possible. Freeze requests in Phase 03 often start the moment on-chain tracing in Phase 02 identifies a cooperating exchange." },
  { q: "What if a phase takes longer than the median?", a: "You're told immediately, in writing, with the reason. Cross-border discovery and uncooperative counterparties are the two most common causes." },
  { q: "How am I updated between phases?", a: "Every case has a live portal with real-time filings, a named analyst on secure messaging, and a written phase report at each transition." },
  { q: "Do I pay per phase?", a: "No. Fees are contingency-only and apply strictly to recovered funds at settlement — never per phase, never per hour." },
];

function ProcessFAQ() {
  return (
    <section className="py-24" aria-labelledby="process-faq">
      <div className="container-page grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="eyebrow">Questions about the process</div>
          <h2 id="process-faq" className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-tight">
            Before you <span className="italic accent-swash">begin.</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-sm">The details clients most often want cleared up before submitting intake.</p>
          <Link to="/faq" className="mt-8 inline-flex items-center gap-2 text-sm text-navy hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm">
            Full FAQ <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={processFaqs} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}

/* -------------------- Scroll-linked journey rail -------------------- */

function JourneyRail() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end 70%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const railH = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    return smooth.on("change", (v) => {
      const i = Math.min(phases.length - 1, Math.floor(v * phases.length + 0.001));
      setActive(i);
    });
  }, [smooth]);

  return (
    <section ref={ref} className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Sticky illustration column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <StickyStage activeIndex={active} />
            </div>
          </div>

          {/* Vertical rail + phase cards */}
          <div className="lg:col-span-7 relative">
            {/* rail */}
            <div className="absolute left-6 top-2 bottom-2 w-px bg-hairline hidden md:block" />
            <motion.div
              className="absolute left-6 top-2 w-px hidden md:block"
              style={{ height: railH, background: "var(--gradient-gold)" }}
            />

            <div className="space-y-16 md:space-y-24">
              {phases.map((p, i) => (
                <PhaseCard key={p.n} phase={p} isActive={i === active} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StickyStage({ activeIndex }: { activeIndex: number }) {
  const p = phases[activeIndex];
  const Icon = p.icon;

  return (
    <div className="relative aspect-[4/5] rounded-md overflow-hidden bg-navy shadow-elevated" style={{ backgroundImage: "radial-gradient(oklch(0.78 0.13 78 / 0.18) 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
      {/* orbiting rings */}
      <div className="absolute inset-0 grid place-items-center">
        {[0, 1, 2].map((r) => (
          <motion.div
            key={r}
            className="absolute rounded-full border border-bone/10"
            style={{ width: 180 + r * 90, height: 180 + r * 90 }}
            animate={{ rotate: r % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 40 + r * 12, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="absolute h-2 w-2 rounded-full"
              style={{
                top: -4,
                left: "50%",
                background: p.accent,
                boxShadow: `0 0 18px ${p.accent}`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* central token */}
      <AnimatePresence mode="wait">
        <motion.div
          key={p.n}
          initial={{ scale: 0.85, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.85, opacity: 0, rotate: 8 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 grid place-items-center"
        >
          <div className="relative">
            <span className="absolute inset-0 rounded-full animate-pulse-ring" style={{ background: p.accent, opacity: 0.4 }} />
            <div
              className="relative h-28 w-28 rounded-full grid place-items-center text-navy shadow-gold-glow"
              style={{ background: "var(--gradient-gold)" }}
            >
              <Icon className="h-11 w-11" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* overlay content */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-navy-900/95 via-navy-900/60 to-transparent">
        <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Phase {p.n}</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={p.n}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h3 className="mt-2 font-serif text-2xl md:text-3xl text-bone">{p.t}</h3>
            <div className="mt-3 flex gap-4">
              {p.metrics.map((m) => (
                <div key={m.v} className="flex-1">
                  <div className="font-serif text-xl text-gold">{m.k}</div>
                  <div className="text-[10px] uppercase tracking-widest text-bone/60">{m.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* progress pill */}
      <div className="absolute top-4 right-4 rounded-full bg-navy-900/70 backdrop-blur px-3 py-1.5 text-[10px] tracking-widest uppercase text-bone/80 border border-bone/10">
        {activeIndex + 1} / {phases.length}
      </div>
    </div>
  );
}

function PhaseCard({ phase, isActive, index }: { phase: Phase; isActive: boolean; index: number }) {
  const Icon = phase.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className="relative md:pl-20"
    >
      {/* rail node */}
      <div className="hidden md:grid absolute left-0 top-1 h-12 w-12 place-items-center">
        <motion.div
          animate={{ scale: isActive ? 1.15 : 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative h-12 w-12 rounded-full grid place-items-center border shadow-soft"
          style={{
            background: isActive ? "var(--gradient-gold)" : "var(--card)",
            borderColor: isActive ? "transparent" : "var(--hairline)",
          }}
        >
          <Icon className={`h-5 w-5 ${isActive ? "text-navy" : "text-navy/60"}`} />
          {isActive && (
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: `0 0 0 6px color-mix(in oklab, ${phase.accent} 20%, transparent)` }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>
      </div>

      <div className={`rounded-md border transition-all duration-500 ${isActive ? "border-gold/40 shadow-elevated bg-card" : "border-hairline bg-card/60"} p-6 md:p-8`}>
        <div className="flex items-center gap-4 text-xs">
          <span
            className="font-serif text-3xl leading-none"
            style={{ color: isActive ? "var(--gold-deep)" : "var(--navy)" }}
          >
            {phase.n}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
            <Clock className="h-3 w-3" /> {phase.duration}
          </span>
          {isActive && (
            <motion.span
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-gold"
            >
              <Sparkles className="h-3 w-3" /> In focus
            </motion.span>
          )}
        </div>

        <h3 className="mt-4 font-serif text-3xl md:text-4xl text-navy leading-tight">{phase.t}</h3>
        <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl">{phase.d}</p>

        <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
          {phase.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-navy">
              <span className="mt-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold/20 text-gold-deep">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-start gap-3 rounded-sm bg-secondary p-4 border border-hairline">
          <FileText className="h-4 w-4 text-gold-deep mt-0.5 shrink-0" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">You receive</div>
            <div className="text-sm text-navy mt-0.5">{phase.output}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------- Horizontal timeline snapshot -------------------- */

function FullTimeline() {
  const weeks = [1, 3, 8, 16];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 40%"] });
  const barW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "var(--bone-warm)" }}>
      <div className="container-page">
        <div className="max-w-2xl">
          <div className="eyebrow">Typical case timeline</div>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-tight">
            From first contact to <span className="italic accent-swash">settlement.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Median duration across all matters accepted in the last two years.</p>
        </div>

        <div ref={ref} className="mt-14">
          {/* progress bar */}
          <div className="relative h-1 rounded-full bg-hairline overflow-hidden">
            <motion.div style={{ width: barW }} className="absolute inset-y-0 left-0 bg-gold" />
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {phases.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group relative bg-card border border-hairline p-6 rounded-md hover:shadow-elevated hover:border-gold/30 transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] uppercase tracking-widest text-gold">Week {weeks[i]}+</div>
                    <div className="h-9 w-9 rounded-full grid place-items-center bg-secondary group-hover:bg-navy group-hover:text-gold transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-4 font-serif text-4xl text-navy">{p.n}</div>
                  <div className="mt-1 text-navy font-medium">{p.t}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{p.duration}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- What we need from you -------------------- */

function YourPart() {
  const items = [
    { icon: FileText, t: "Correspondence with the counterparty (emails, chats, calls)" },
    { icon: Wallet, t: "Bank statements or wallet addresses showing the transfers" },
    { icon: Gavel, t: "Contracts, T&Cs or marketing materials you were shown" },
    { icon: Radar, t: "Screenshots of platform dashboards, if applicable" },
    { icon: Vault, t: "Any prior police or regulator reports filed" },
  ];
  return (
    <section className="py-24">
      <div className="container-page grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">Your part</div>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-tight">
            What we need <span className="italic accent-swash">from you.</span>
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            We don't ask for money. We ask for information — the more precise, the faster the recovery.
          </p>
          <div className="mt-8 rounded-md bg-navy text-bone p-6">
            <div className="text-[10px] uppercase tracking-widest text-gold">Reminder</div>
            <div className="mt-2 font-serif text-lg leading-snug">Aegis never asks for a retainer, gas fees, or "unlock" payments. Ever.</div>
          </div>
        </div>
        <ul className="lg:col-span-7 space-y-3">
          {items.map((x, i) => {
            const Icon = x.icon;
            return (
              <motion.li
                key={x.t}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group flex items-start gap-4 p-5 rounded-md border border-hairline hover:border-gold/40 hover:bg-card transition-all hover:-translate-y-0.5"
              >
                <div className="grid h-10 w-10 place-items-center rounded-sm bg-secondary text-navy group-hover:bg-gold transition-all">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 pt-1">
                  <div className="font-serif text-lg text-navy">{x.t}</div>
                </div>
                <div className="font-serif text-2xl text-gold/50 group-hover:text-gold transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------- Live case monitor mockup -------------------- */

const events = [
  { t: "Intake reviewed", d: "Senior analyst assigned", ago: "2m" },
  { t: "Wallet cluster identified", d: "3 addresses linked to counterparty", ago: "1h" },
  { t: "Freeze request filed", d: "Cooperating exchange · EU", ago: "6h" },
  { t: "Settlement offer received", d: "Counterparty responded", ago: "1d" },
];

function LiveMonitor() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((n) => (n + 1) % events.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-24 bg-navy text-bone relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          background: "radial-gradient(700px 400px at 80% 20%, oklch(0.78 0.13 78 / 0.2), transparent 60%)",
        }}
      />
      <div className="container-page relative grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="eyebrow">Client portal</div>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
            Every move, <span className="italic accent-swash">visible.</span>
          </h2>
          <p className="mt-5 text-bone/70 leading-relaxed max-w-md">
            You watch the recovery unfold in real time — filings, freezes, offers, and settlements arrive in your portal the moment they happen.
          </p>
          <Link
            to="/portal"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-sm text-navy hover:shadow-gold-glow transition-all"
          >
            Visit client portal <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-md border border-bone/10 bg-navy-900/60 backdrop-blur p-6 md:p-8 shadow-elevated">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-bone/70">
                <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
                Live · Case #AR-2039
              </div>
              <div className="text-bone/50">Encrypted feed</div>
            </div>

            <div className="mt-6 space-y-3">
              {events.map((e, i) => (
                <motion.div
                  key={e.t}
                  animate={{
                    opacity: i <= idx ? 1 : 0.25,
                    x: i === idx ? 4 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className={`flex items-start gap-4 p-4 rounded-sm border ${i === idx ? "border-gold/40 bg-gold/5" : "border-bone/5"}`}
                >
                  <div className={`mt-1 h-2 w-2 rounded-full ${i <= idx ? "bg-gold" : "bg-bone/20"}`} />
                  <div className="flex-1">
                    <div className="text-sm text-bone">{e.t}</div>
                    <div className="text-xs text-bone/60 mt-0.5">{e.d}</div>
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-bone/40">{e.ago}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-bone/10 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="font-serif text-2xl text-gold">$412k</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/50 mt-1">Traced</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-gold">3</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/50 mt-1">Jurisdictions</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-gold">Phase 03</div>
                <div className="text-[10px] uppercase tracking-widest text-bone/50 mt-1">Current</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Final CTA -------------------- */

function FinalCTA() {
  return (
    <section className="relative bg-navy text-bone py-24 overflow-hidden border-t border-bone/10">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(oklch(0.78 0.13 78) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div aria-hidden className="absolute left-8 top-8 bottom-8 hidden md:block w-px bg-gold/30" />
      <div aria-hidden className="absolute right-8 top-8 bottom-8 hidden md:block w-px bg-gold/30" />
      <div className="container-page relative text-center max-w-3xl mx-auto">
        <div className="text-xs tracking-[0.22em] uppercase text-gold">
          <span className="inline-block h-px w-8 bg-gold align-middle mr-3" />
          Ready?
          <span className="inline-block h-px w-8 bg-gold align-middle ml-3" />
        </div>
        <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05]">
          Start <span className="italic accent-swash">Phase 01</span> today.
        </h2>
        <p className="mt-5 text-bone/70 max-w-lg mx-auto">
          Your free case review begins the moment you submit intake — a senior analyst responds within 24 hours.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/intake"
            className="group inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-4 text-sm font-medium text-navy hover:bg-gold-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <ShieldCheck className="h-4 w-4" />
            Submit intake — free review
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-bone/30 bg-transparent px-7 py-4 text-sm text-bone hover:bg-bone/5 hover:border-bone/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <Phone className="h-3.5 w-3.5" />
            Speak to an analyst first
          </Link>
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-widest text-bone/60">
          <li className="inline-flex items-center gap-2"><Check className="h-3 w-3 text-gold" /> No win, no fee</li>
          <li className="inline-flex items-center gap-2"><Check className="h-3 w-3 text-gold" /> Reviewed in 24h</li>
          <li className="inline-flex items-center gap-2"><Check className="h-3 w-3 text-gold" /> Confidential &amp; encrypted</li>
          <li className="inline-flex items-center gap-2"><CalendarClock className="h-3 w-3 text-gold" /> Median close · 8–16 weeks</li>
        </ul>
      </div>

    </section>
  );
}
