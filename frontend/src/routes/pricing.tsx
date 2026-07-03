import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { Accordion } from "@/components/site/Accordion";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Fees & Pricing — Aegis Financial Recovery" },
      { name: "description", content: "No win, no fee. Contingency rates from 15%–25% with an interactive fee calculator. Full transparency, no hidden costs." },
      { property: "og:title", content: "Fees & Pricing — No Win, No Fee" },
      { property: "og:description", content: "Contingency-based pricing with a live calculator. You pay only from funds we recover." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: Pricing,
});

const tiers = [
  { n: "Standard", loss: "Under $50k", rate: "25%", perks: ["Dedicated analyst", "Portal access", "Monthly updates", "Standard escrow"] },
  { n: "Premium", loss: "$50k – $500k", rate: "20%", perks: ["Senior analyst", "Bi-weekly updates", "Legal partner access", "Priority tracing", "Named case team"], featured: true },
  { n: "Bespoke", loss: "$500k+", rate: "15%", perks: ["Partner-led team", "Weekly reporting", "Dedicated legal counsel", "Custom NDA & escrow", "Direct line to Managing Partner"] },
];

const complexityMultiplier = { simple: 1, standard: 1.05, complex: 1.15 } as const;

function Pricing() {
  const [loss, setLoss] = useState(150000);
  const [complexity, setComplexity] = useState<keyof typeof complexityMultiplier>("standard");
  const [confidence, setConfidence] = useState(65);

  const rate = loss < 50000 ? 0.25 : loss < 500000 ? 0.2 : 0.15;
  const grossFee = Math.round(loss * rate * complexityMultiplier[complexity]);
  const expectedRecovery = Math.round(loss * (confidence / 100));
  const expectedFee = Math.round(expectedRecovery * rate * complexityMultiplier[complexity]);
  const yourReturn = expectedRecovery - expectedFee;

  return (
    <>
      <PageHero
        eyebrow="Fees"
        title={<>No win, <span className="italic text-gold">no fee.</span></>}
        intro="You pay nothing unless we recover your funds. Our contingency scales with case size — larger recoveries pay a lower rate."
      />

      {/* Tiers */}
      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.n}
              className={`p-8 rounded-sm border transition-all hover:-translate-y-1 ${
                t.featured ? "bg-navy text-bone border-navy shadow-2xl" : "bg-card border-hairline"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-xs tracking-[0.22em] uppercase text-gold">{t.n}</div>
                {t.featured && (
                  <div className="text-[10px] uppercase tracking-widest bg-gold text-navy px-2 py-1 rounded-sm">
                    Most cases
                  </div>
                )}
              </div>
              <div className="mt-6">
                <span className={`font-serif text-6xl ${t.featured ? "text-gold" : "text-navy"}`}>{t.rate}</span>
                <span className={`ml-2 text-sm ${t.featured ? "text-bone/60" : "text-muted-foreground"}`}>of recovered funds</span>
              </div>
              <div className={`mt-2 text-sm ${t.featured ? "text-bone/70" : "text-muted-foreground"}`}>{t.loss}</div>
              <div className="mt-6 h-px w-8 bg-gold" />
              <ul className={`mt-6 space-y-3 text-sm ${t.featured ? "text-bone/80" : "text-navy"}`}>
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <Check className={`h-4 w-4 mt-0.5 text-gold shrink-0`} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Calculator */}
      <section className="bg-secondary py-20">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="eyebrow">Fee calculator</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">Model your recovery.</h2>
            <p className="mt-4 text-muted-foreground">
              Adjust the sliders to your situation. Fees apply only to what we actually recover — never to what you lost.
            </p>
            <div className="mt-8 rounded-sm bg-card border border-hairline p-6">
              <div className="text-xs uppercase tracking-widest text-gold">Expected return to you</div>
              <div className="mt-2 font-serif text-5xl text-navy">${yourReturn.toLocaleString()}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Modelled on {confidence}% recovery probability.
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-hairline bg-card p-8 space-y-8">
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                <span>Loss amount</span><span>${loss.toLocaleString()}</span>
              </div>
              <input
                type="range" min={5000} max={2000000} step={5000}
                value={loss} onChange={(e) => setLoss(Number(e.target.value))}
                aria-label={`Loss amount: $${loss.toLocaleString()}`}
                className="mt-3 w-full accent-[var(--gold)]"
              />
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Case complexity</div>
              <div className="grid grid-cols-3 gap-2">
                {(["simple", "standard", "complex"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setComplexity(c)}
                    className={`py-2.5 rounded-sm border text-sm capitalize transition-colors ${
                      complexity === c ? "bg-navy text-bone border-navy" : "border-hairline text-navy hover:border-navy"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                <span>Recovery probability</span><span>{confidence}%</span>
              </div>
              <input
                type="range" min={20} max={95} step={5}
                value={confidence} onChange={(e) => setConfidence(Number(e.target.value))}
                aria-label={`Recovery probability: ${confidence}%`}
                className="mt-3 w-full accent-[var(--gold)]"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 hairline-b border-t pt-6">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Rate</div>
                <div className="mt-1 font-serif text-2xl text-navy">{(rate * 100).toFixed(0)}%</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Max fee</div>
                <div className="mt-1 font-serif text-2xl text-navy">${grossFee.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Expected fee</div>
                <div className="mt-1 font-serif text-2xl text-gold">${expectedFee.toLocaleString()}</div>
              </div>
            </div>

            <Link to="/intake" className="inline-flex w-full items-center justify-center rounded-sm bg-navy px-6 py-3.5 text-sm text-bone hover:bg-navy-800">
              Start my case
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <Section eyebrow="Compare" title="What each tier includes.">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-hairline">
            <thead>
              <tr className="bg-secondary">
                <th className="text-left px-6 py-4 text-xs uppercase tracking-widest text-muted-foreground font-normal">Feature</th>
                {tiers.map((t) => (
                  <th key={t.n} className="text-left px-6 py-4 font-serif text-lg text-navy">{t.n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Senior analyst", "—", "✓", "Partner"],
                ["Portal access", "✓", "✓", "✓"],
                ["Update cadence", "Monthly", "Bi-weekly", "Weekly"],
                ["Legal counsel", "Referral", "Partner network", "Dedicated"],
                ["Escrow", "Standard", "Priority", "Custom"],
                ["Named case team", "—", "✓", "✓"],
                ["Direct partner line", "—", "—", "✓"],
              ].map((r) => (
                <tr key={r[0]} className="border-t border-hairline">
                  <td className="px-6 py-4 text-navy font-medium">{r[0]}</td>
                  {r.slice(1).map((c, i) => (
                    <td key={i} className="px-6 py-4 text-muted-foreground">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Pricing FAQ */}
      <section className="bg-secondary py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">Fee questions</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">The fine print, in plain English.</h2>
          </div>
          <div className="mt-10">
            <Accordion
              items={[
                { q: "When exactly do I pay?", a: "Only after funds land in the escrow account. Our fee is deducted before disbursement to you." },
                { q: "Are there any hidden costs?", a: "No. Third-party costs (court filings, translations) are pre-approved by you in writing — never charged as a mark-up." },
                { q: "What if you only recover part of my funds?", a: "Our fee applies pro-rata to what is actually recovered. If you lost $100k and we recover $60k, our fee is calculated on the $60k." },
                { q: "Can I switch tiers mid-case?", a: "Tiers are set at engagement based on case size. If new information materially changes the case value, we renegotiate transparently." },
                { q: "Is the contingency negotiable for very large matters?", a: "Yes. Above $2M, we quote bespoke terms — usually below 15%." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
