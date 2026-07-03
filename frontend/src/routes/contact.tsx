import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aegis — Speak to a Senior Analyst" },
      { name: "description", content: "Confidential enquiries answered within 24 hours. Offices in New York, London, Zurich, Singapore and Dubai." },
      { property: "og:title", content: "Contact Aegis — Speak to a Senior Analyst" },
      { property: "og:description", content: "Reach our recovery team confidentially. Response within 24 hours." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": offices.map((o) => ({
            "@type": "LocalBusiness",
            name: `Aegis Financial Recovery — ${o.city}`,
            address: { "@type": "PostalAddress", streetAddress: o.addr, addressLocality: o.city },
            telephone: o.phone,
            openingHours: "Mo-Fr 09:00-18:00",
          })),
        }),
      },
    ],
  }),
  component: Contact,
});

const offices = [
  { city: "New York", addr: "One Wall Street, Suite 4200", tz: "GMT-5", phone: "+1 (212) 555-0139", head: "Elena Ward" },
  { city: "London", addr: "12 King Edward Street, EC1A 1HQ", tz: "GMT+0", phone: "+44 20 7946 0812", head: "Julian Osei" },
  { city: "Zurich", addr: "Bahnhofstrasse 45, 8001", tz: "GMT+1", phone: "+41 22 555 0139", head: "Sofia Marchetti" },
  { city: "Singapore", addr: "6 Battery Road, #28-01", tz: "GMT+8", phone: "+65 6812 4400", head: "Marcus Rhee" },
  { city: "Dubai", addr: "DIFC, Gate Village 4, Level 3", tz: "GMT+4", phone: "+971 4 512 6600", head: "Karim Haddad" },
];

function Contact() {
  const [city, setCity] = useState(offices[0].city);
  const active = offices.find((o) => o.city === city)!;
  const [sent, setSent] = useState(false);
  const [urgency, setUrgency] = useState<"general" | "case" | "urgent">("general");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Speak to a <span className="italic text-gold">senior analyst.</span></>}
        intro="Confidential enquiries are answered within one business day. Urgent matters within four hours."
      />

      <section className="py-20">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          {/* Left: contact rails */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              {[
                { i: Mail, t: "Email", v: "cases@aegisrecovery.com", sub: "Reviewed 7 days/week" },
                { i: Phone, t: "Direct line", v: active.phone, sub: `${active.city} · ${active.tz}` },
                { i: Clock, t: "Response time", v: "≤ 24 hours", sub: "4 hours for urgent matters" },
              ].map(({ i: Icon, t, v, sub }) => (
                <div key={t} className="flex items-start gap-4 hairline-b pb-6">
                  <div className="grid h-11 w-11 place-items-center rounded-sm bg-navy text-gold">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-gold">{t}</div>
                    <div className="mt-1 text-lg text-navy">{v}</div>
                    <div className="text-xs text-muted-foreground mt-1">{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="eyebrow">Our offices</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {offices.map((o) => (
                  <button
                    key={o.city}
                    onClick={() => setCity(o.city)}
                    className={`px-4 py-2 rounded-sm text-sm border transition-colors ${
                      city === o.city ? "bg-navy text-bone border-navy" : "border-hairline text-navy hover:border-navy"
                    }`}
                  >
                    {o.city}
                  </button>
                ))}
              </div>
              <div className="mt-6 rounded-sm border border-hairline p-6 bg-card">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-gold mt-1" />
                  <div>
                    <div className="font-serif text-2xl text-navy">{active.city}</div>
                    <div className="text-sm text-muted-foreground mt-1">{active.addr}</div>
                    <div className="mt-4 text-sm">
                      <span className="text-navy">Office lead:</span>{" "}
                      <span className="text-muted-foreground">{active.head}</span>
                    </div>
                    <div className="mt-1 text-sm">
                      <span className="text-navy">Timezone:</span>{" "}
                      <span className="text-muted-foreground">{active.tz}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-sm border border-hairline bg-card p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-gold mx-auto" />
                <h2 className="mt-6 font-serif text-3xl text-navy">Message received</h2>
                <p className="mt-3 text-muted-foreground">
                  A senior analyst will respond within {urgency === "urgent" ? "4 hours" : "24 hours"}.
                </p>
                <button onClick={() => setSent(false)} className="mt-6 text-sm text-navy hover:text-gold">
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="rounded-sm border border-hairline bg-card p-8 md:p-10 space-y-6"
              >
                <div>
                  <h2 className="font-serif text-3xl text-navy">Send a message</h2>
                  <p className="mt-2 text-sm text-muted-foreground">All submissions are encrypted end-to-end.</p>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Nature of enquiry</div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["general", "case", "urgent"] as const).map((u) => (
                      <button
                        type="button" key={u} onClick={() => setUrgency(u)}
                        className={`py-2.5 rounded-sm border text-sm capitalize transition-colors ${
                          urgency === u ? "bg-navy text-bone border-navy" : "border-hairline text-navy hover:border-navy"
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">Full name</label>
                    <input id="contact-name" name="name" placeholder="Full name" required className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">Email</label>
                    <input id="contact-email" name="email" placeholder="Email" type="email" required className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="sr-only">Phone (optional)</label>
                    <input id="contact-phone" name="phone" placeholder="Phone (optional)" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="contact-office" className="sr-only">Preferred office</label>
                    <select id="contact-office" name="office" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none bg-background">
                      <option>Preferred office: {active.city}</option>
                      {offices.filter((o) => o.city !== active.city).map((o) => <option key={o.city}>{o.city}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="sr-only">Subject</label>
                  <input id="contact-subject" name="subject" placeholder="Subject" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">How can we help?</label>
                  <textarea id="contact-message" name="message" rows={6} placeholder="How can we help?" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
                </div>

                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input type="checkbox" required className="mt-1" />
                  <span>I understand this submission does not create an attorney-client relationship.</span>
                </label>

                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm text-bone hover:bg-navy-800">
                  <Send className="h-4 w-4" /> Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
