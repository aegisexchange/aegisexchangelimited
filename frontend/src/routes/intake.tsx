import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Lock, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/intake")({
  head: () => ({
    meta: [
      { title: "Case Intake — Free Confidential Review" },
      { name: "description", content: "Submit your case for a free, confidential review by a senior Aegis analyst. Encrypted submission, response within 24 hours." },
      { property: "og:title", content: "Case Intake — Free Confidential Review" },
      { property: "og:description", content: "Free, confidential case review by a senior analyst within 24 hours." },
      { property: "og:url", content: "/intake" },
    ],
    links: [{ rel: "canonical", href: "/intake" }],
  }),
  component: Intake,
});

const fraudTypes = ["Investment fraud", "Crypto scam", "Forex / trading", "Payment fraud", "Romance scam", "Other"];

function Intake() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <>
        <PageHero eyebrow="Received" title={<>Your case is with a <span className="italic text-gold">senior analyst.</span></>} />
        <div className="container-page py-20 max-w-2xl">
          <div className="rounded-sm border border-hairline bg-card p-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-gold mx-auto" />
            <h2 className="mt-6 font-serif text-3xl text-navy">Case reference generated</h2>
            <p className="mt-3 text-muted-foreground">
              Your reference is <span className="font-mono text-navy">AGS-{Math.floor(Math.random() * 900000 + 100000)}</span>.
              We will respond within one business day.
            </p>
            <Link to="/portal" className="mt-8 inline-flex rounded-sm bg-navy px-5 py-3 text-sm text-bone hover:bg-navy-800">
              Go to Client Portal
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Case intake"
        title={<>Tell us what happened — <span className="italic text-gold">in confidence.</span></>}
        intro="Everything you submit is encrypted in transit and at rest. Only your assigned analyst sees your file."
      />

      <div className="container-page py-16 grid lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-4 order-2 lg:order-1">
          <div className="sticky top-28 space-y-6">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Lock className="h-4 w-4 text-gold" /> Encrypted end-to-end
            </div>
            <div className="space-y-4">
              {["Your details", "The incident", "Losses & evidence"].map((s, i) => (
                <div key={s} className={`flex items-center gap-4 ${step === i + 1 ? "text-navy" : "text-muted-foreground"}`}>
                  <div className={`h-7 w-7 grid place-items-center rounded-full text-xs ${step === i + 1 ? "bg-gold text-navy" : "bg-secondary"}`}>
                    {i + 1}
                  </div>
                  <span className="text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <form
          className="lg:col-span-8 order-1 lg:order-2 rounded-sm border border-hairline bg-card p-8 md:p-10"
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 3) setStep(step + 1);
            else setSubmitted(true);
          }}
        >
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-navy">Your details</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name"><input required className={inputCls} /></Field>
                <Field label="Country of residence"><input required className={inputCls} /></Field>
                <Field label="Email"><input type="email" required className={inputCls} /></Field>
                <Field label="Phone"><input className={inputCls} /></Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-navy">The incident</h2>
              <Field label="Type of fraud">
                <div className="flex flex-wrap gap-2">
                  {fraudTypes.map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="radio" name="type" className="peer sr-only" />
                      <span className="inline-block px-4 py-2 text-sm border border-hairline rounded-sm peer-checked:bg-navy peer-checked:text-bone peer-checked:border-navy transition-colors">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </Field>
              <Field label="Approximate date"><input type="date" className={inputCls} /></Field>
              <Field label="What happened?">
                <textarea rows={6} className={inputCls} placeholder="A short summary — you can add detail later." />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-navy">Losses & evidence</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Amount lost"><input required className={inputCls} placeholder="e.g. $85,000" /></Field>
                <Field label="Currency"><input className={inputCls} placeholder="USD" /></Field>
              </div>
              <Field label="Counterparty (name of broker, wallet, platform)">
                <input className={inputCls} />
              </Field>
              <Field label="Evidence you can share">
                <div className="border border-dashed border-hairline rounded-sm p-6 text-center text-sm text-muted-foreground">
                  Drop files here or <span className="text-navy underline">browse</span>.<br />
                  Screenshots, emails, statements, wallet addresses.
                </div>
              </Field>
              <label className="flex items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" required className="mt-1" />
                <span>I understand this submission does not create an attorney-client relationship.</span>
              </label>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between hairline-b pt-6 border-t">
            <button
              type="button"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="text-sm text-muted-foreground disabled:opacity-40"
            >
              ← Back
            </button>
            <button type="submit" className="rounded-sm bg-navy px-6 py-3 text-sm text-bone hover:bg-navy-800">
              {step === 3 ? "Submit case" : "Continue"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

const inputCls = "w-full rounded-sm border border-hairline bg-background px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      {children}
    </label>
  );
}
