import { createFileRoute } from "@tanstack/react-router";
import { Award, Compass, Users, Globe } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aegis — Experts in Asset Recovery" },
      { name: "description", content: "Learn about our mission and the team of forensic experts helping victims of financial crime recover lost assets across 20+ jurisdictions." },
      { property: "og:title", content: "About Aegis — Experts in Asset Recovery" },
      { property: "og:description", content: "Learn about our mission and the team of forensic experts helping victims of financial crime." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { i: Award, t: "Integrity", d: "We only take cases we believe we can move. If we can't help, we say so on day one." },
  { i: Compass, t: "Discretion", d: "Every engagement is handled under strict confidentiality with segregated case teams." },
  { i: Users, t: "Expertise", d: "Analysts drawn from forensic accounting, financial regulation and cyber-intelligence." },
  { i: Globe, t: "Reach", d: "Regulated legal partners across 20+ jurisdictions, from Zurich to Singapore." },
];

const team = [
  { n: "Elena Ward", r: "Managing Partner", b: "Former financial-crime prosecutor. 15 years across the FCA and SEC.", tag: "New York" },
  { n: "Julian Osei", r: "Head of Investigations", b: "On-chain forensics lead. Previously with Chainalysis and Interpol liaison.", tag: "London" },
  { n: "Marcus Rhee", r: "Head of Legal", b: "Cross-border litigation partner, admitted in NY, London and Singapore.", tag: "Singapore" },
  { n: "Sofia Marchetti", r: "Head of Client Services", b: "Ten years in private wealth. Directs every client relationship end-to-end.", tag: "Zurich" },
  { n: "Karim Haddad", r: "Regional Partner — MENA", b: "Advisor to sovereign entities on cross-border financial-crime response.", tag: "Dubai" },
  { n: "Ines Rivera", r: "Chief Compliance Officer", b: "Directs KYC, sanctions and internal governance across offices.", tag: "New York" },
];

const timeline = [
  { y: "2015", t: "Aegis founded", d: "Established in New York by former financial-crime prosecutors and forensic accountants." },
  { y: "2017", t: "London & Zurich offices", d: "European practice opens to serve EU and UK cross-border recoveries." },
  { y: "2019", t: "Crypto practice launched", d: "Dedicated on-chain forensics team formed after early Bitfinex-era matters." },
  { y: "2021", t: "APAC expansion", d: "Singapore and Tokyo desks opened to serve regional family offices." },
  { y: "2023", t: "AI investigations", d: "Proprietary tracing and pattern-detection models deployed across matters." },
  { y: "2026", t: "1,000+ recoveries", d: "Milestone reached with $50M+ returned to clients across five continents." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title={<>A quiet firm built on <span className="italic text-gold">difficult recoveries.</span></>}
        intro="Aegis was founded in 2015 to give victims of financial crime a serious, well-resourced counterparty — one that combines forensic rigour with the discretion of a private-client practice."
      />

      {/* Mission + numbers */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <div className="eyebrow">Our mission</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-[1.05]">
              Restore what was taken. Restore trust in the process.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We exist to give ordinary investors, family offices and businesses a credible path
              to recover funds lost to fraud — without predatory fees or false promises.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The recovery industry has a reputation problem. We were founded to be the counter-example:
              regulated, transparent, and answerable to the client on every case.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-px bg-hairline rounded-sm overflow-hidden">
            {[
              { to: 1000, suffix: "+", v: "Recoveries" },
              { to: 50, prefix: "$", suffix: "M+", v: "Returned" },
              { to: 20, suffix: "+", v: "Jurisdictions" },
              { to: 68, suffix: " days", v: "Avg. resolution" },
            ].map((s) => (
              <div key={s.v} className="bg-background p-8">
                <div className="font-serif text-4xl text-navy">
                  <Counter to={s.to} prefix={s.prefix ?? ""} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Values */}
      <section className="bg-secondary py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">Values</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">Principles we don't compromise.</h2>
          </div>
          <div className="mt-10 grid md:grid-cols-4 gap-px bg-hairline">
            {values.map(({ i: Icon, t, d }) => (
              <div key={t} className="bg-background p-8">
                <Icon className="h-6 w-6 text-gold" />
                <h3 className="mt-6 font-serif text-2xl text-navy">{t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Section eyebrow="History" title="A decade of building the practice.">
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-hairline" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <div key={t.y} className={`grid md:grid-cols-2 gap-6 md:gap-12 relative ${i % 2 ? "" : ""}`}>
                <div className={`${i % 2 ? "md:order-2 md:text-left md:pl-10" : "md:text-right md:pr-10"} pl-12 md:pl-0`}>
                  <div className="font-serif text-4xl text-gold">{t.y}</div>
                  <h3 className="mt-2 font-serif text-2xl text-navy">{t.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md md:inline-block">
                    {t.d}
                  </p>
                </div>
                <div className={`hidden md:block ${i % 2 ? "md:order-1" : ""}`} />
                <div className="absolute left-4 md:left-1/2 top-3 -translate-x-1/2 h-3 w-3 rounded-full bg-gold ring-4 ring-background" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Team */}
      <section className="bg-secondary py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">Leadership</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">The people responsible for your case.</h2>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m) => (
              <div key={m.n} className="bg-background rounded-sm overflow-hidden border border-hairline group">
                <div className="aspect-[4/3] bg-navy text-gold grid place-items-center font-serif text-5xl relative">
                  {m.n.split(" ").map((p) => p[0]).join("")}
                  <div className="absolute top-3 right-3 text-[10px] uppercase tracking-widest text-bone/60 px-2 py-1 bg-bone/10 rounded-sm">
                    {m.tag}
                  </div>
                </div>
                <div className="p-6">
                  <div className="font-serif text-xl text-navy">{m.n}</div>
                  <div className="text-xs uppercase tracking-widest text-gold mt-1">{m.r}</div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{m.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <Section eyebrow="In the press" title="Selected commentary and coverage.">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { p: "Financial Times", q: "One of the few recovery firms that publishes case data." },
            { p: "Reuters", q: "Traced $12M in stolen USDT across four exchanges within weeks." },
            { p: "Bloomberg", q: "Setting a higher standard for a maligned industry." },
          ].map((x) => (
            <figure key={x.p} className="bg-card border border-hairline p-8 rounded-sm">
              <blockquote className="font-serif text-lg text-navy leading-snug">"{x.q}"</blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-widest text-gold">{x.p}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
