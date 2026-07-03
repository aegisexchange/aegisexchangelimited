import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck, Lock, Users, Globe, ArrowRight, Bitcoin, LineChart,
  CreditCard, Scale, Gavel, Award, Newspaper, Quote, Heart, Phone,
} from "lucide-react";
import heroImg from "@/assets/hero-advisor.jpg";
import consultationImg from "@/assets/consultation.jpg";
import analystImg from "@/assets/analyst.jpg";
import teamImg from "@/assets/team.jpg";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { Tabs } from "@/components/site/Tabs";
import { Accordion } from "@/components/site/Accordion";
import { TestimonialCarousel } from "@/components/site/TestimonialCarousel";
import { PhotoFrame } from "@/components/site/PhotoFrame";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aegis Financial Recovery — Recover Lost Assets With Confidence" },
      { name: "description", content: "Discreet recovery of assets lost to investment fraud, crypto scams, forex and payment fraud. Regulated partners in 20+ jurisdictions, no win, no fee." },
      { property: "og:title", content: "Aegis Financial Recovery — Recover Lost Assets With Confidence" },
      { property: "og:description", content: "Discreet, contingency-based asset recovery for victims of financial fraud." },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" } as unknown as { rel: string; as: string; href: string },
    ],
  }),
  component: Home,
});


const process = [
  { n: "01", t: "Confidential intake", d: "A senior analyst reviews your case within 24 hours at no cost." },
  { n: "02", t: "Evidence & tracing", d: "Forensic reconstruction of the flow of funds and counterparties." },
  { n: "03", t: "Recovery strategy", d: "Regulatory, chargeback, or legal action, matched to your case." },
  { n: "04", t: "Return of funds", d: "Escrow settlement and reporting through your client portal." },
];

const serviceTabs = [
  {
    id: "investment",
    label: "Investment Fraud",
    icon: ShieldCheck,
    body: "Ponzi schemes, fake platforms and misrepresented securities. We reconstruct the scheme, identify recoverable assets and pursue counterparties.",
    stats: [{ k: "$28M", v: "Recovered" }, { k: "412", v: "Cases" }, { k: "71%", v: "Recovery rate" }],
  },
  {
    id: "crypto",
    label: "Crypto Recovery",
    icon: Bitcoin,
    body: "On-chain tracing across mixers, bridges and exchanges. Coordinated freeze requests with cooperating VASPs and law enforcement.",
    stats: [{ k: "$14M", v: "Recovered" }, { k: "308", v: "Cases" }, { k: "63%", v: "Recovery rate" }],
  },
  {
    id: "forex",
    label: "Forex & Trading",
    icon: LineChart,
    body: "Unregulated brokers, binary options and manipulated margin accounts. Regulatory complaints and chargeback strategies.",
    stats: [{ k: "$6M", v: "Recovered" }, { k: "184", v: "Cases" }, { k: "68%", v: "Recovery rate" }],
  },
  {
    id: "payment",
    label: "Payment Fraud",
    icon: CreditCard,
    body: "Wire recall, card scheme chargebacks and processor disputes handled end-to-end with issuing banks and acquirers.",
    stats: [{ k: "$4M", v: "Recovered" }, { k: "220", v: "Cases" }, { k: "82%", v: "Recovery rate" }],
  },
  {
    id: "litigation",
    label: "Litigation Support",
    icon: Gavel,
    body: "Case-ready evidence briefs, expert witness statements and coordination with your counsel — or ours — through settlement or trial.",
    stats: [{ k: "$9M", v: "Recovered" }, { k: "156", v: "Cases" }, { k: "74%", v: "Settled pre-trial" }],
  },
];

const testimonials = [
  { quote: "Aegis recovered $340,000 from a broker we had written off. They were methodical, communicative, and — most importantly — they delivered.", name: "Marcus Delacroix", role: "Private client · Geneva", recovered: "$340k" },
  { quote: "After a crypto exchange froze our funds, three firms told us it was hopeless. Aegis had the assets moving within eleven weeks.", name: "Helena Nakamura", role: "Family office · Tokyo", recovered: "$1.2M" },
  { quote: "The forensic report alone justified the engagement. Clear, defensible, and it forced the counterparty to settle before litigation.", name: "Robert Ashford", role: "Corporate treasurer · London", recovered: "$780k" },
  { quote: "Discretion was non-negotiable for us. Aegis handled every interaction the way a private bank would — quietly, precisely.", name: "Aline Fernandes", role: "Private client · Lisbon", recovered: "$210k" },
];

const faqs = [
  { q: "How quickly will I hear back after submitting my case?", a: "A senior analyst reviews every new intake within 24 hours. If we need clarification, we call you directly." },
  { q: "What if my funds were sent to a foreign account?", a: "We operate with regulated legal partners in 20+ jurisdictions. Cross-border matters are our default, not the exception." },
  { q: "Do I pay anything up-front?", a: "No. Our engagement is contingency-based — you pay only from funds we recover on your behalf." },
  { q: "Can crypto really be traced?", a: "In the majority of cases, yes. On-chain analytics and cooperating exchanges routinely lead us back to identifiable counterparties." },
];

const press = ["Financial Times", "Reuters", "Bloomberg", "The Economist", "Wall Street Journal"];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-bone-warm border-b border-hairline">
        {/* subtle dot-grid texture in place of gradients */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(oklch(0.22 0.045 262 / 0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        {/* left gold rule */}
        <div aria-hidden className="absolute left-6 top-16 bottom-16 hidden lg:block w-px bg-gold/40" />

        <div className="relative container-page grid lg:grid-cols-12 gap-10 pt-16 lg:pt-24 pb-28 lg:pb-36 items-center">
          <div className="lg:col-span-6">
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-[76px] leading-[0.98] text-navy">
              Real people, <br /> recovering <br />
              <span className="italic accent-swash">what's yours.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base md:text-lg text-muted-foreground leading-relaxed">
              A senior analyst reads your case personally and calls you back within
              24 hours. We help victims of investment fraud, crypto scams and payment
              fraud reclaim their money — discreetly, and on a no-win, no-fee basis.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/intake" className="group inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-medium text-bone hover:bg-navy-800 transition-all shadow-elevated hover:shadow-gold-glow">
                <ShieldCheck className="h-4 w-4" /> Start free review
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm border border-navy/20 bg-white/50 backdrop-blur px-6 py-3.5 text-sm text-navy hover:border-navy hover:bg-white transition-colors">
                <Phone className="h-3.5 w-3.5" /> Speak to an analyst
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[teamImg, consultationImg, analystImg].map((src, i) => (
                  <div key={i} className="h-10 w-10 rounded-full ring-2 ring-bone overflow-hidden bg-navy/10">
                    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="text-navy font-medium">1,000+ clients recovered</div>
                <div className="text-muted-foreground text-xs">Across 20+ jurisdictions</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-2xl">
              {[
                { i: ShieldCheck, t: "No Win, No Fee", s: "Risk-free" },
                { i: Lock, t: "Confidential", s: "Bank-grade" },
                { i: Users, t: "Named Analyst", s: "Start to finish" },
                { i: Globe, t: "Global Reach", s: "20+ countries" },
              ].map(({ i: Icon, t, s }) => (
                <div key={t} className="flex items-start gap-3">
                  <Icon className="h-4 w-4 mt-1 text-gold-deep" />
                  <div>
                    <div className="text-[13px] font-medium text-navy leading-tight">{t}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <PhotoFrame
              src={heroImg}
              alt="Senior recovery analyst at her desk, ready to review your case"
              aspect="portrait"
              priority
              scrim="light"
              width={1280}
              height={1600}
            >
              {/* floating human trust card */}
              <div className="absolute top-5 left-5 md:top-8 md:left-8 max-w-[240px] rounded-sm bg-white/90 backdrop-blur px-4 py-3 shadow-soft animate-float">
                <div className="flex items-center gap-2">
                  <Heart className="h-3.5 w-3.5 text-copper" aria-hidden />
                  <div className="text-[11px] tracking-widest uppercase text-muted-foreground">Client note</div>
                </div>
                <p className="mt-2 text-[13px] leading-snug text-navy font-serif italic">
                  "They treated me like a person, not a case number."
                </p>
                <div className="mt-1.5 text-[11px] text-muted-foreground">— H. Nakamura, Tokyo</div>
              </div>
            </PhotoFrame>


            <div className="absolute -bottom-6 left-4 right-4 md:left-8 md:right-8 bg-navy text-bone rounded-sm shadow-elevated">
              <div className="grid grid-cols-3 divide-x divide-bone/10">
                <div className="px-4 py-5 md:px-6 md:py-6 text-center">
                  <div className="font-serif text-2xl md:text-3xl text-gold">
                    <Counter to={1000} suffix="+" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-bone/60">Cases handled</div>
                </div>
                <div className="px-4 py-5 md:px-6 md:py-6 text-center">
                  <div className="font-serif text-2xl md:text-3xl text-gold">
                    <Counter to={50} prefix="$" suffix="M+" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-bone/60">Recovered</div>
                </div>
                <div className="px-4 py-5 md:px-6 md:py-6 text-center">
                  <div className="font-serif text-2xl md:text-3xl text-gold">
                    <Counter to={20} suffix="+" />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-bone/60">Jurisdictions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* PRESS STRIP */}
      <section className="hairline-b border-t py-8">
        <div className="container-page">
          <div className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground text-center">
            As covered by
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
            {press.map((p) => (
              <div key={p} className="font-serif text-lg md:text-xl text-navy/50 hover:text-navy transition-colors">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICES */}
      <Section
        eyebrow="What we do"
        title="One firm, every recovery discipline."
        intro="Select a specialty to see the outcomes we deliver, backed by real casework."
        center
      >
        <Tabs
          tabs={serviceTabs.map((s) => ({
            id: s.id,
            label: s.label,
            content: (
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7">
                  <div className="grid h-14 w-14 place-items-center rounded-sm bg-navy text-gold">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl md:text-4xl text-navy">{s.label}</h3>
                  <div className="mt-3 h-px w-10 bg-gold" />
                  <p className="mt-5 text-muted-foreground leading-relaxed max-w-xl">{s.body}</p>
                  <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm text-navy hover:text-gold">
                    Explore all services <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="lg:col-span-5 grid grid-cols-3 gap-px bg-hairline rounded-sm overflow-hidden">
                  {s.stats.map((st) => (
                    <div key={st.v} className="bg-secondary p-6 text-center">
                      <div className="font-serif text-2xl md:text-3xl text-navy">{st.k}</div>
                      <div className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">{st.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            ),
          }))}
        />
      </Section>

      {/* PROCESS */}
      <section className="bg-navy text-bone py-24">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs tracking-[0.22em] uppercase text-gold">The process</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
              A disciplined, four-phase approach.
            </h2>
            <p className="mt-5 text-bone/70 leading-relaxed">
              Every case is triaged by a senior analyst and moved through the same
              rigorous framework we've refined across a decade of recoveries.
            </p>
            <Link to="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-gold hover:text-gold-soft text-sm">
              See the full process <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-bone/10">
            {process.map((p) => (
              <Reveal key={p.n} className="bg-navy p-8">
                <div className="font-serif text-gold text-3xl">{p.n}</div>
                <div className="mt-3 text-lg text-bone">{p.t}</div>
                <p className="mt-2 text-sm text-bone/60 leading-relaxed">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRACK RECORD */}
      <Section eyebrow="Track record" title="A decade of quiet results.">
        <div className="grid md:grid-cols-4 gap-px bg-hairline">
          {[
            { to: 1000, suffix: "+", v: "Cases handled" },
            { to: 50, prefix: "$", suffix: "M+", v: "Recovered" },
            { to: 95, suffix: "%", v: "Client satisfaction" },
            { to: 20, suffix: "+", v: "Jurisdictions" },
          ].map((s) => (
            <div key={s.v} className="bg-background p-10 text-center">
              <div className="font-serif text-5xl text-navy">
                <Counter to={s.to} prefix={s.prefix ?? ""} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* PEOPLE BEHIND AEGIS */}
      <section className="py-24 bg-bone-warm border-y border-hairline relative overflow-hidden">
        <div className="relative container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">The people</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-navy leading-tight">
              A team you can actually <span className="italic accent-swash">reach.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Former regulators, forensic accountants and chain-analysts — the same
              analyst who reviews your intake stays with your case from first call to
              final settlement.
            </p>
          </div>

          <div className="mt-14 grid lg:grid-cols-12 gap-6">
            <Reveal className="lg:col-span-5">
              <PhotoFrame
                src={consultationImg}
                alt="Senior analyst meeting with a client"
                aspect="portrait"
                elevation="elevated"
                scrim="heavy"
                eyebrow="Client meeting"
                caption={<>"We start with a conversation, not a form."</>}
              />
            </Reveal>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              <Reveal delay={80}>
                <PhotoFrame
                  src={analystImg}
                  alt="Forensic analyst tracing funds"
                  aspect="square"
                  elevation="soft"
                  scrim="medium"
                  eyebrow="Forensics"
                  caption={<>On-chain tracing across bridges and exchanges.</>}
                />
              </Reveal>

              <Reveal delay={160}>
                <PhotoFrame
                  src={teamImg}
                  alt="Aegis recovery team"
                  aspect="square"
                  elevation="soft"
                  scrim="medium"
                  eyebrow="Your team"
                  caption={<>Named analysts. No handoffs.</>}
                />
              </Reveal>


              <Reveal delay={240} className="sm:col-span-2">
                <div className="relative rounded-sm border border-hairline bg-card p-7 shadow-soft">
                  <Quote className="h-6 w-6 text-gold" />
                  <p className="mt-3 font-serif text-xl md:text-2xl text-navy leading-snug">
                    "Every case is one family, one story, one shot at making things right. We treat it that way."
                  </p>
                  <div className="mt-4 text-sm text-muted-foreground">
                    <span className="text-navy font-medium">Eleanor Voss</span> · Head of Recovery
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>


      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="eyebrow">Client outcomes</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-navy">
              Recoveries our clients agreed to share.
            </h2>
          </div>
          <div className="mt-12">
            <TestimonialCarousel items={testimonials} />
          </div>
        </div>
      </section>

      {/* A LETTER FROM A CLIENT */}
      <Section eyebrow="A letter we kept" title="From a client, one year on." center>
        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-sm bg-bone-warm border border-hairline p-8 md:p-12 shadow-soft">
            <div aria-hidden className="absolute left-8 top-0 bottom-0 w-px bg-gold/40" />
            <div className="pl-6 md:pl-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Zurich · March 2025
              </div>
              <div className="mt-6 font-serif text-navy text-lg md:text-xl leading-[1.7] space-y-4">
                <p>Dear Eleanor,</p>
                <p>
                  A year ago I wrote to you convinced the money was gone. Three firms
                  had already told me as much. You picked up the phone yourself, on a
                  Sunday, and told me you would read the file before promising anything.
                </p>
                <p>
                  You did. And then, quietly, over eleven weeks, you brought it back.
                  What I remember is not the number on the wire — it is that someone,
                  finally, treated my problem as if it were their own.
                </p>
                <p>With gratitude,</p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div
                  className="font-serif italic text-2xl md:text-3xl text-navy"
                  style={{ fontFamily: '"Lora", serif' }}
                >
                  M. Delacroix
                </div>
                <div className="h-px flex-1 bg-hairline" />
                <div className="text-xs text-muted-foreground">Private client, Geneva</div>
              </div>
            </div>
          </div>
        </div>
      </Section>


      {/* FAQ PREVIEW */}
      <section className="py-24 bg-secondary">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow">Questions</div>
            <h2 className="mt-4 font-serif text-4xl text-navy">The things clients ask first.</h2>
            <Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-sm text-navy hover:text-gold">
              Full FAQ <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* AWARDS / TRUST */}
      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { i: Award, t: "ICC FraudNet member", d: "Global network of asset recovery counsel." },
            { i: Scale, t: "SOC 2 aligned", d: "Independent security controls on all client data." },
            { i: Newspaper, t: "Published thought leadership", d: "Case studies and briefings for institutional clients." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-sm border border-hairline p-8 bg-card">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-5 font-serif text-xl text-navy">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-navy text-bone py-24">
        <div className="container-page grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-gold">Ready when you are</div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
              Begin a confidential review — <span className="italic text-gold">free.</span>
            </h2>
            <p className="mt-5 text-bone/70 max-w-md">
              Submit intake in under three minutes. A senior analyst responds within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/intake" className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm text-navy hover:bg-gold-soft">
              Start recovery <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm border border-bone/30 px-6 py-3.5 text-sm text-bone hover:bg-bone/5">
              Speak to an analyst
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
