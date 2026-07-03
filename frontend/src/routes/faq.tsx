import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Accordion } from "@/components/site/Accordion";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Recovery Process, Fees & Confidentiality" },
      { name: "description", content: "Answers to common questions about the Aegis recovery process, contingency fees, timelines, crypto tracing and confidentiality." },
      { property: "og:title", content: "FAQ — Recovery Process, Fees & Confidentiality" },
      { property: "og:description", content: "Recovery process, fees, timelines and confidentiality — answered." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: groups.flatMap((g) =>
            g.items.map((it) => ({
              "@type": "Question",
              name: it.q,
              acceptedAnswer: { "@type": "Answer", text: it.a },
            })),
          ),
        }),
      },
    ],
  }),
  component: FAQ,
});

const groups = [
  {
    id: "getting-started",
    label: "Getting started",
    items: [
      { q: "How quickly will I hear back after submitting my case?", a: "A senior analyst reviews every new intake within 24 hours. If we need clarification, we call you directly." },
      { q: "Is the initial review really free?", a: "Yes. We only charge if we accept the case and successfully recover funds. There is no cost or obligation to have your case reviewed." },
      { q: "What information do you need up front?", a: "The basics: what happened, how much was lost, when, and any documentation (statements, screenshots, wallet addresses). We handle everything from there." },
    ],
  },
  {
    id: "fees",
    label: "Fees & payments",
    items: [
      { q: "Do I pay anything up-front?", a: "No. Our engagement is contingency-based — you pay only from funds we recover on your behalf." },
      { q: "What is the contingency rate?", a: "Between 15% and 25% depending on case size. Larger recoveries pay a lower rate. See our pricing page for the full schedule." },
      { q: "Are third-party costs marked up?", a: "Never. Court filings, translations and expert reports are billed at cost and pre-approved in writing." },
      { q: "What if you only recover part of my funds?", a: "Our fee applies pro-rata to what is actually recovered. If you lost $100k and we recover $60k, our fee is calculated on the $60k only." },
    ],
  },
  {
    id: "process",
    label: "The process",
    items: [
      { q: "How long does a typical recovery take?", a: "The median case closes in 8–16 weeks. Complex cross-border matters can take longer." },
      { q: "Will I know what's happening?", a: "Yes. Every client gets a secure portal with real-time case status, document access and direct messaging with your analyst." },
      { q: "What if my funds were sent to a foreign account?", a: "We operate with regulated legal partners in 20+ jurisdictions. Cross-border matters are our default, not the exception." },
      { q: "Do you work with law enforcement?", a: "Where useful, yes. Many cases benefit from parallel civil recovery and criminal referrals — we coordinate both." },
    ],
  },
  {
    id: "crypto",
    label: "Crypto & digital assets",
    items: [
      { q: "Can crypto really be traced?", a: "In the majority of cases, yes. On-chain analytics and cooperating exchanges routinely lead us back to identifiable counterparties." },
      { q: "What if the funds went through a mixer?", a: "Mixers reduce but do not eliminate traceability. Modern clustering techniques and exchange choke-points often surface the ultimate destination." },
      { q: "Do you recover from private wallets?", a: "Recovery from a private, uncooperative wallet holder typically requires civil action. We coordinate this via our legal partners." },
    ],
  },
  {
    id: "confidentiality",
    label: "Confidentiality & security",
    items: [
      { q: "Who sees my case?", a: "Only your named case team. Aegis operates strict information barriers between engagements." },
      { q: "How is my data stored?", a: "AES-256 encrypted in transit and at rest. Our infrastructure is independently audited to SOC 2 standards." },
      { q: "Do you sign NDAs?", a: "Yes — mutual NDAs are standard on every engagement, and can be customised for institutional clients." },
    ],
  },
];

function FAQ() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<string | "all">("all");

  const filteredGroups = groups
    .filter((g) => group === "all" || g.id === group)
    .map((g) => ({
      ...g,
      items: g.items.filter(
        (it) =>
          !q ||
          it.q.toLowerCase().includes(q.toLowerCase()) ||
          String(it.a).toLowerCase().includes(q.toLowerCase()),
      ),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Answers — <span className="italic text-gold">before you ask.</span></>}
        intro="Everything clients typically want to know about our process, fees, timelines and confidentiality."
      />

      <section className="py-16">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <label className="block">
              <span className="sr-only">Search FAQ</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search FAQ…"
                aria-label="Search FAQ"
                className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none"
              />
            </label>
            <div className="space-y-1">
              {[{ id: "all", label: "All topics" }, ...groups.map((g) => ({ id: g.id, label: g.label }))].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGroup(g.id as "all" | string)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors ${
                    group === g.id ? "bg-navy text-bone" : "text-navy hover:bg-secondary"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-14">
            {filteredGroups.length === 0 && (
              <div className="text-muted-foreground">No results for "{q}".</div>
            )}
            {filteredGroups.map((g) => (
              <div key={g.id}>
                <div className="eyebrow">{g.label}</div>
                <div className="mt-4">
                  <Accordion items={g.items} defaultOpen={null} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
