import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Engagement — Aegis Financial Recovery" },
      { name: "description", content: "Terms of engagement governing the relationship between Aegis Financial Recovery and its clients, including scope, fees, confidentiality and dispute resolution." },
      { property: "og:title", content: "Terms of Engagement — Aegis" },
      { property: "og:description", content: "Contractual terms governing engagements with Aegis Financial Recovery." },
      { property: "og:url", content: "/legal/terms" },
    ],
    links: [{ rel: "canonical", href: "/legal/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Terms of <span className="italic text-gold">Engagement</span></>}
      intro="These terms govern every engagement between Aegis Financial Recovery and its clients. Please read them carefully before submitting a case."
      updated="1 January 2026"
      sections={[
        { id: "acceptance", title: "Acceptance of Terms", body: <>
          <p>By instructing Aegis Financial Recovery ("Aegis", "we", "us"), signing an engagement letter, or using the Aegis client portal, you ("Client", "you") agree to be bound by these Terms of Engagement together with any case-specific engagement letter. Where the two conflict, the engagement letter prevails.</p>
          <p>These terms take effect on the earlier of (i) execution of the engagement letter, (ii) payment of any retainer, or (iii) the delivery of substantive work on your case.</p>
        </>},
        { id: "scope", title: "Scope of Services", body: <>
          <p>Aegis provides asset tracing, dispute resolution support, chargeback advocacy, and coordinated legal action services for victims of investment, cryptocurrency, forex, payment and romance fraud. The precise scope of work is defined in your engagement letter.</p>
          <p>Aegis is not a licensed law firm. Where litigation is required, we coordinate with regulated legal partners in the relevant jurisdiction; the attorney-client relationship exists between you and that partner, not Aegis.</p>
        </>},
        { id: "fees", title: "Fees & Payment", body: <>
          <p>Our standard structure is a modest retainer plus a success fee calculated on funds actually recovered and remitted to you. Full detail is set out in your engagement letter and the current fee schedule on our <a href="/pricing" className="text-gold underline">Pricing page</a>.</p>
          <p>Disbursements (court filing fees, translations, expert reports, third-party investigators) are billed at cost with prior written approval above USD 500.</p>
        </>},
        { id: "client-obligations", title: "Client Obligations", body: <>
          <p>You agree to provide truthful information, respond to reasonable evidence requests within 5 business days, and not to instruct another recovery firm on the same matter without written notice.</p>
        </>},
        { id: "confidentiality", title: "Confidentiality", body: <>
          <p>All information you share with us is held in strict confidence, encrypted in transit (TLS 1.3) and at rest (AES-256), and disclosed only to your assigned case team and — with your consent — regulated counterparties.</p>
        </>},
        { id: "no-guarantee", title: "No Guarantee of Recovery", body: <>
          <p>Asset recovery outcomes depend on factors outside our control (counterparty solvency, jurisdictional cooperation, timing). Aegis makes no guarantee of any specific outcome. Historical performance is not indicative of future results.</p>
        </>},
        { id: "termination", title: "Termination", body: <>
          <p>Either party may terminate the engagement in writing with 14 days' notice. On termination, fees accrued for work performed and any success fee on funds already recovered remain payable.</p>
        </>},
        { id: "liability", title: "Limitation of Liability", body: <>
          <p>To the fullest extent permitted by law, Aegis' aggregate liability arising out of or in connection with any engagement shall not exceed the fees paid by the client in the twelve months preceding the event giving rise to the claim.</p>
        </>},
        { id: "governing-law", title: "Governing Law & Disputes", body: <>
          <p>These terms are governed by the laws of England and Wales. Any dispute shall be resolved by confidential arbitration in London under the LCIA Rules, unless the engagement letter specifies otherwise.</p>
        </>},
        { id: "contact", title: "Contact", body: <>
          <p>Questions on these terms: <a href="mailto:legal@aegisrecovery.com" className="text-gold underline">legal@aegisrecovery.com</a> · Aegis Financial Recovery, 1 King William Street, London EC4N 7AF.</p>
        </>},
      ]}
    />
  );
}
