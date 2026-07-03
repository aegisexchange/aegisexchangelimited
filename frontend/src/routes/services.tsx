import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck, Bitcoin, LineChart, CreditCard, Scale, Search, Brain, ArrowRight, Check,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Recovery Services — Aegis Financial Recovery" },
      { name: "description", content: "Explore our specialties in crypto recovery, investment fraud, forex disputes, payment fraud, AI-powered investigations and legal action." },
      { property: "og:title", content: "Our Recovery Services — Aegis Financial Recovery" },
      { property: "og:description", content: "Explore our specialties in crypto recovery, investment fraud, and AI-powered forensics." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": services.map((s) => ({
            "@type": "Service",
            serviceType: s.t,
            description: s.d,
            provider: { "@type": "Organization", name: "Aegis Financial Recovery" },
          })),
        }),
      },
    ],
  }),
  component: Services,
});

type Category = "all" | "recovery" | "investigation" | "advisory";

const services = [
  { cat: "recovery" as Category, icon: ShieldCheck, t: "Investment Fraud Recovery", d: "Ponzi schemes, fake investment platforms and misrepresented securities. We reconstruct the scheme, identify recoverable assets and pursue the counterparties.", bullets: ["Scheme reconstruction", "Asset identification", "Regulatory pressure", "Class-action referral"] },
  { cat: "recovery" as Category, icon: Bitcoin, t: "Crypto Asset Recovery", d: "On-chain tracing across mixers, bridges and exchanges. Coordinated freezing requests with cooperating VASPs and law enforcement.", bullets: ["Wallet clustering", "Bridge & mixer analysis", "Exchange coordination", "Law enforcement liaison"] },
  { cat: "recovery" as Category, icon: LineChart, t: "Forex & Trading Fraud", d: "Unregulated brokers, binary options, and manipulated margin accounts. Regulatory complaints and chargeback strategies.", bullets: ["Broker due diligence", "Regulator complaints", "Card & wire chargebacks", "Cross-border escalation"] },
  { cat: "recovery" as Category, icon: CreditCard, t: "Payment & Card Fraud", d: "Wire recall, card scheme chargebacks and processor disputes handled end-to-end with issuing banks and acquirers.", bullets: ["Wire recall requests", "Chargeback filings", "Acquirer disputes", "Bank liaison"] },
  { cat: "investigation" as Category, icon: Brain, t: "AI-Powered Investigations", d: "Proprietary models flag patterns in communications, wallets and websites — surfacing links human analysts would miss.", bullets: ["Wallet clustering ML", "Comms pattern analysis", "Domain fingerprinting", "Behavioural signals"] },
  { cat: "investigation" as Category, icon: Search, t: "Due Diligence & OSINT", d: "Beneficial-ownership mapping, sanctions screening and reputational checks for pre-transaction confidence.", bullets: ["UBO mapping", "Sanctions screening", "Media & litigation review", "Onshore/offshore lookups"] },
  { cat: "advisory" as Category, icon: Scale, t: "Legal & Regulatory Action", d: "Referral to admitted counsel in 20+ jurisdictions, with evidence packaged to regulator standards.", bullets: ["Evidence packaging", "Regulator liaison", "Cross-border counsel", "Civil recovery filings"] },
  { cat: "advisory" as Category, icon: ShieldCheck, t: "Family Office Advisory", d: "Standing counsel to family offices on fraud prevention, transaction screening and incident response protocols.", bullets: ["Incident response plans", "Vendor screening", "Staff training", "Quarterly reviews"] },
];

const cats: { id: Category; label: string; count: number }[] = [
  { id: "all", label: "All services", count: services.length },
  { id: "recovery", label: "Recovery", count: services.filter((s) => s.cat === "recovery").length },
  { id: "investigation", label: "Investigation", count: services.filter((s) => s.cat === "investigation").length },
  { id: "advisory", label: "Advisory", count: services.filter((s) => s.cat === "advisory").length },
];

function Services() {
  const [cat, setCat] = useState<Category>("all");
  const filtered = cat === "all" ? services : services.filter((s) => s.cat === cat);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Every service, one <span className="italic text-gold">outcome</span> — your funds returned.</>}
        intro="A vertically integrated practice covering intelligence, investigation, regulatory action and legal enforcement."
      />

      {/* Filter */}
      <section className="hairline-b">
        <div className="container-page py-6 flex flex-wrap items-center gap-2">
          {cats.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-sm border transition-colors ${
                cat === c.id
                  ? "bg-navy text-bone border-navy"
                  : "border-hairline text-navy hover:border-navy"
              }`}
            >
              {c.label}
              <span className={`text-[11px] ${cat === c.id ? "text-gold" : "text-muted-foreground"}`}>{c.count}</span>
            </button>
          ))}
        </div>
      </section>

      <Section>
        <h2 className="sr-only">Recovery services</h2>
        <div className="grid md:grid-cols-2 gap-px bg-hairline">
          {filtered.map(({ icon: Icon, t, d, bullets }) => (
            <div key={t} className="bg-background p-10 group hover:bg-secondary transition-colors">
              <div className="flex items-start gap-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-navy text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-navy">{t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-navy">
                        <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Engagement models */}
      <section className="bg-secondary py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">Engagement models</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">How we work with you.</h2>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { t: "Case engagement", d: "Single-matter recovery on contingency. Most common for private clients." },
              { t: "Standing counsel", d: "Retainer relationship for family offices and businesses handling regular exposure." },
              { t: "Litigation support", d: "Evidence, tracing and expert-witness services to counsel already engaged on a matter." },
            ].map((e) => (
              <div key={e.t} className="rounded-sm bg-card border border-hairline p-8">
                <div className="text-xs uppercase tracking-widest text-gold">Model</div>
                <h3 className="mt-3 font-serif text-2xl text-navy">{e.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-bone py-20">
        <div className="container-page flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-gold">Not sure where you fit?</div>
            <h2 className="mt-3 font-serif text-4xl">Send us the details. We'll tell you honestly.</h2>
          </div>
          <Link to="/intake" className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm text-navy hover:bg-gold-soft">
            Free case review <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
