import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/aml")({
  head: () => ({
    meta: [
      { title: "AML & KYC Policy — Aegis Financial Recovery" },
      { name: "description", content: "Aegis Financial Recovery's Anti-Money Laundering, Counter-Terrorist Financing and Know-Your-Client program." },
      { property: "og:title", content: "AML & KYC Policy — Aegis" },
      { property: "og:description", content: "Aegis' AML, CTF and KYC program summary." },
      { property: "og:url", content: "/legal/aml" },
    ],
    links: [{ rel: "canonical", href: "/legal/aml" }],
  }),
  component: AML,
});

function AML() {
  return (
    <LegalPage
      eyebrow="Compliance"
      title={<>AML &amp; <span className="italic text-gold">KYC Program</span></>}
      intro="Summary of the anti-money-laundering, counter-terrorist financing and know-your-client program applied to every Aegis engagement."
      updated="1 January 2026"
      sections={[
        { id: "commitment", title: "Commitment", body: <>
          <p>Aegis has a zero-tolerance approach to money laundering, terrorist financing, bribery, sanctions evasion and market abuse. We comply with the UK Money Laundering Regulations 2017 (as amended), the Proceeds of Crime Act 2002, FATF Recommendations and equivalent regimes in every jurisdiction in which we operate.</p>
        </>},
        { id: "governance", title: "Governance", body: <>
          <p>Program oversight sits with a designated Money Laundering Reporting Officer (MLRO) who reports quarterly to the board. Policy is reviewed at least annually and after any material regulatory change.</p>
        </>},
        { id: "kyc", title: "Client Due Diligence (CDD)", body: <>
          <p>Before onboarding, we verify identity and residence using government-issued ID and independent address evidence, screen beneficial owners against global sanctions and PEP lists (updated hourly), and assess source-of-funds where appropriate. Enhanced due diligence applies to high-risk jurisdictions and PEPs.</p>
        </>},
        { id: "monitoring", title: "Ongoing Monitoring", body: <>
          <p>Client files are periodically refreshed (annually for standard risk, semi-annually for high risk). Unusual patterns trigger internal escalation to the MLRO.</p>
        </>},
        { id: "reporting", title: "Reporting", body: <>
          <p>Suspicious Activity Reports are submitted to the National Crime Agency (or local FIU) where required, and Aegis will not "tip off" the subject of a report. Employees are trained to recognise and escalate red flags.</p>
        </>},
        { id: "records", title: "Record-Keeping", body: <>
          <p>KYC documentation and transaction records are retained for a minimum of 5 years after the end of the business relationship, or longer where required by law.</p>
        </>},
        { id: "training", title: "Training", body: <>
          <p>All staff complete mandatory AML/CTF training on hire and annually thereafter, with role-specific modules for client-facing analysts.</p>
        </>},
        { id: "contact", title: "Contact the MLRO", body: <>
          <p><a href="mailto:mlro@aegisrecovery.com" className="text-gold underline">mlro@aegisrecovery.com</a></p>
        </>},
      ]}
    />
  );
}
