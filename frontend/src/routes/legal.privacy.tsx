import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Aegis Financial Recovery" },
      { name: "description", content: "How Aegis Financial Recovery collects, uses, stores and protects personal information, and the rights you have over your data." },
      { property: "og:title", content: "Privacy Policy — Aegis" },
      { property: "og:description", content: "How Aegis collects, uses and protects your personal information." },
      { property: "og:url", content: "/legal/privacy" },
    ],
    links: [{ rel: "canonical", href: "/legal/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Privacy <span className="italic text-gold">Policy</span></>}
      intro="This policy explains what personal information Aegis collects, how we use and safeguard it, and the choices you have. Written for GDPR and comparable data-protection regimes."
      updated="1 January 2026"
      sections={[
        { id: "controller", title: "Data Controller", body: <>
          <p>Aegis Financial Recovery Ltd (registered in England &amp; Wales, no. 09842013), 1 King William Street, London EC4N 7AF, is the data controller for personal information processed under this policy. Our Data Protection Officer can be reached at <a href="mailto:dpo@aegisrecovery.com" className="text-gold underline">dpo@aegisrecovery.com</a>.</p>
        </>},
        { id: "collected", title: "Information We Collect", body: <>
          <p>Case intake data (name, contact details, country, incident description, loss amount), identity verification documents required under AML/KYC rules, transaction and wallet references you provide as evidence, communications with our team, and portal usage logs (IP address, device, timestamps).</p>
        </>},
        { id: "use", title: "How We Use Your Information", body: <>
          <p>To assess and pursue your case, comply with legal and regulatory obligations (anti-money-laundering, sanctions screening), coordinate with regulated counterparties (banks, exchanges, courts) with your consent, and improve the security and reliability of our services.</p>
          <p>We do not sell your data. We do not use it for advertising.</p>
        </>},
        { id: "legal-basis", title: "Legal Basis (GDPR)", body: <>
          <p>Contract performance (Art. 6(1)(b)) for engagement work; legal obligation (Art. 6(1)(c)) for KYC and record-keeping; legitimate interest (Art. 6(1)(f)) for security, fraud prevention and service improvement; consent (Art. 6(1)(a)) where required (e.g. optional marketing).</p>
        </>},
        { id: "retention", title: "Retention", body: <>
          <p>Case files are retained for 7 years after closure to satisfy regulatory record-keeping obligations. Portal logs are retained for 24 months. Marketing consent records are kept until withdrawn plus 3 years.</p>
        </>},
        { id: "sharing", title: "Sharing & International Transfers", body: <>
          <p>We share information only with (a) your assigned case team, (b) regulated legal and investigative partners subject to written confidentiality, (c) counterparties (banks, exchanges, platforms) where necessary and with your consent, and (d) authorities where compelled by law.</p>
          <p>International transfers rely on Standard Contractual Clauses or an adequacy decision. A copy of the safeguards is available on request.</p>
        </>},
        { id: "security", title: "Security", body: <>
          <p>TLS 1.3 in transit, AES-256 at rest, SOC 2 Type II aligned controls, principle-of-least-privilege access, mandatory 2FA for staff, quarterly penetration testing and continuous vulnerability scanning.</p>
        </>},
        { id: "rights", title: "Your Rights", body: <>
          <p>Access, rectification, erasure (subject to retention obligations), restriction, portability, objection, and withdrawal of consent. To exercise any right, email <a href="mailto:dpo@aegisrecovery.com" className="text-gold underline">dpo@aegisrecovery.com</a>. You may also lodge a complaint with the UK ICO or your local supervisory authority.</p>
        </>},
        { id: "cookies", title: "Cookies", body: <>
          <p>We use a small number of strictly-necessary and analytics cookies described in our <a href="/legal/cookies" className="text-gold underline">Cookie Policy</a>.</p>
        </>},
        { id: "updates", title: "Updates to this Policy", body: <>
          <p>Material changes will be notified in-portal and by email 30 days in advance. The current version is always the one published at this URL.</p>
        </>},
      ]}
    />
  );
}
