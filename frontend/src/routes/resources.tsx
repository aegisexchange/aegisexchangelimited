import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { FileText, BookOpen, Newspaper, Download, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Case Studies & Briefings" },
      { name: "description", content: "Case studies, practitioner briefings and guides on financial fraud recovery from the Aegis team." },
      { property: "og:title", content: "Resources — Case Studies & Briefings" },
      { property: "og:description", content: "Case studies, briefings and guides from the Aegis recovery practice." },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: Resources,
});

type Kind = "all" | "case-study" | "briefing" | "guide";

const items: { id: string; kind: Exclude<Kind, "all">; icon: any; t: string; d: string; date: string; read: string }[] = [
  { id: "1", kind: "case-study", icon: FileText, t: "Recovering $1.2M from a USDT bridge attack", d: "How on-chain clustering and rapid exchange coordination returned funds within 11 weeks.", date: "Jun 2026", read: "8 min" },
  { id: "2", kind: "briefing", icon: Newspaper, t: "The 2026 pig-butchering landscape", d: "What we're seeing across 400+ cases: profiles, platforms, and where the money actually goes.", date: "May 2026", read: "12 min" },
  { id: "3", kind: "guide", icon: BookOpen, t: "A victim's first 72 hours", d: "The single most consequential window. What to preserve, who to contact, what not to do.", date: "Apr 2026", read: "6 min" },
  { id: "4", kind: "case-study", icon: FileText, t: "Forex chargeback: $340k returned", d: "Card scheme reason codes, timelines, and how we pressured an offshore broker into settlement.", date: "Mar 2026", read: "7 min" },
  { id: "5", kind: "briefing", icon: Newspaper, t: "AI-generated fraud: what to expect in 2027", d: "Voice cloning, synthetic KYC, and why traditional red flags will stop working.", date: "Feb 2026", read: "10 min" },
  { id: "6", kind: "guide", icon: BookOpen, t: "How to vet a recovery firm", d: "Seven questions that separate credible practitioners from second-time scammers.", date: "Jan 2026", read: "5 min" },
  { id: "7", kind: "case-study", icon: FileText, t: "Ponzi wind-down: $4.8M distributed to victims", d: "Court-appointed receivership, claim adjudication and pro-rata disbursement over 18 months.", date: "Dec 2025", read: "11 min" },
  { id: "8", kind: "guide", icon: BookOpen, t: "Evidence you should preserve — always", d: "The one-page checklist we send every new client on day one.", date: "Nov 2025", read: "4 min" },
];

const filters: { id: Kind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "case-study", label: "Case studies" },
  { id: "briefing", label: "Briefings" },
  { id: "guide", label: "Guides" },
];

function Resources() {
  const [kind, setKind] = useState<Kind>("all");
  const [q, setQ] = useState("");
  const list = items
    .filter((i) => kind === "all" || i.kind === kind)
    .filter((i) => !q || i.t.toLowerCase().includes(q.toLowerCase()) || i.d.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={<>Case studies & <span className="italic text-gold">briefings.</span></>}
        intro="Selected work from our practice, published so that clients and counsel can benefit from lessons learned."
      />

      <section className="hairline-b">
        <div className="container-page py-6 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setKind(f.id)}
                className={`px-4 py-2 rounded-sm text-sm border transition-colors ${
                  kind === f.id ? "bg-navy text-bone border-navy" : "border-hairline text-navy hover:border-navy"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search resources…"
            className="w-full sm:w-72 rounded-sm border border-hairline px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          {list.length === 0 ? (
            <div className="text-muted-foreground">No resources match your filters.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {list.map((r) => (
                <article key={r.id} className="rounded-sm border border-hairline bg-card p-6 flex flex-col hover:-translate-y-1 transition-transform">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] uppercase tracking-widest text-gold">{r.kind.replace("-", " ")}</div>
                    <r.icon className="h-4 w-4 text-navy/40" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-navy leading-snug">{r.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground flex-1 leading-relaxed">{r.d}</p>
                  <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{r.date} · {r.read}</span>
                    <button className="inline-flex items-center gap-1 text-navy hover:text-gold">
                      Read <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-navy text-bone py-20">
        <div className="container-page grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-gold">Newsletter</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">Case briefings, quarterly.</h2>
            <p className="mt-3 text-bone/70 max-w-md">
              Practitioner-grade analysis. No marketing fluff. Unsubscribe anytime.
            </p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
            <input placeholder="you@firm.com" className="flex-1 rounded-sm bg-bone/5 border border-bone/20 px-4 py-3 text-sm text-bone placeholder:text-bone/40 focus:border-gold focus:outline-none" />
            <button className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm text-navy hover:bg-gold-soft">
              <Download className="h-4 w-4" /> Subscribe
            </button>
          </form>
        </div>
        <div className="container-page mt-6">
          <Link to="/contact" className="text-xs text-bone/50 hover:text-gold">Prefer to speak? Contact us →</Link>
        </div>
      </section>
    </>
  );
}
