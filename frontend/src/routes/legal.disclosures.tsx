import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/disclosures")({
  head: () => ({
    meta: [
      { title: "Legal Disclosures — Aegis Financial Recovery" },
      { name: "description", content: "Regulatory status, jurisdictional disclosures and the boundaries of the services provided by Aegis Financial Recovery." },
      { property: "og:title", content: "Legal Disclosures — Aegis" },
      { property: "og:description", content: "Regulatory status and jurisdictional disclosures." },
      { property: "og:url", content: "/legal/disclosures" },
    ],
    links: [{ rel: "canonical", href: "/legal/disclosures" }],
  }),
  component: Disclosures,
});

function Disclosures() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Legal <span className="italic text-gold">Disclosures</span></>}
      intro="Important notices concerning Aegis Financial Recovery's regulatory status, permitted activities and the boundaries of the services we provide."
      updated="1 January 2026"
      sections={[
        { id: "nature", title: "Nature of Services", body: <>
          <p>Aegis Financial Recovery Ltd is an asset-reclamation firm. We are not a bank, broker-dealer, investment adviser, or registered law firm. We do not hold client funds, and no communication on this website constitutes investment or legal advice.</p>
        </>},
        { id: "regulatory", title: "Regulatory Status", body: <>
          <p>Aegis is registered in England &amp; Wales (Companies House no. 09842013) and supervised for anti-money-laundering purposes by HMRC (AML reg. no. XAM00000123456). Where legal action is required, work is delivered by regulated legal partners admitted in the relevant jurisdiction.</p>
        </>},
        { id: "jurisdictions", title: "Jurisdictional Coverage", body: <>
          <p>We work across 20+ jurisdictions through our partner network. Not every remedy is available in every jurisdiction; the availability of freezing orders, chargeback rights or criminal referral depends on where funds and counterparties are located. Your engagement letter identifies the jurisdictions applicable to your case.</p>
        </>},
        { id: "no-solicitation", title: "No Solicitation", body: <>
          <p>Nothing on this website is an offer or solicitation of services in jurisdictions where such an offer would be unlawful. Visitors are responsible for ensuring that engaging Aegis is permitted under their local law.</p>
        </>},
        { id: "results", title: "Past Results & Testimonials", body: <>
          <p>Case outcomes shown on this site are illustrative, drawn from anonymised historical matters. Past performance is not a guarantee of future results. Individual outcomes vary based on facts, jurisdiction and counterparty behaviour.</p>
        </>},
        { id: "third-party", title: "Third-Party References", body: <>
          <p>Names of exchanges, banks, courts and platforms are used descriptively. Their use does not imply endorsement of Aegis by those entities or vice versa.</p>
        </>},
        { id: "modern-slavery", title: "Modern Slavery & ESG", body: <>
          <p>Aegis is committed to acting ethically and with integrity across all business relationships. Our modern slavery statement and supplier code of conduct are available on request from <a href="mailto:compliance@aegisrecovery.com" className="text-gold underline">compliance@aegisrecovery.com</a>.</p>
        </>},
      ]}
    />
  );
}
