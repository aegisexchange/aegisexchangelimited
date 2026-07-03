import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Aegis Financial Recovery" },
      { name: "description", content: "The cookies and similar technologies Aegis uses on aegisrecovery.com and in the client portal, and how to control them." },
      { property: "og:title", content: "Cookie Policy — Aegis" },
      { property: "og:description", content: "Cookies and similar technologies used by Aegis." },
      { property: "og:url", content: "/legal/cookies" },
    ],
    links: [{ rel: "canonical", href: "/legal/cookies" }],
  }),
  component: Cookies,
});

function Cookies() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Cookie <span className="italic text-gold">Policy</span></>}
      intro="We use a minimal set of cookies. This page lists each one, its purpose, its provider and how long it lasts."
      updated="1 January 2026"
      sections={[
        { id: "what", title: "What Cookies Are", body: <>
          <p>Cookies are small text files placed on your device by websites you visit. They allow us to keep you signed in, remember preferences, and understand how the service is used so we can improve it.</p>
        </>},
        { id: "categories", title: "Categories We Use", body: <>
          <p><strong className="text-navy">Strictly necessary:</strong> session, CSRF and load-balancing cookies required to sign in and use the portal. Cannot be disabled.</p>
          <p><strong className="text-navy">Analytics:</strong> anonymous, aggregated usage data via a self-hosted analytics endpoint. Opt-in.</p>
          <p><strong className="text-navy">Preferences:</strong> remember your language, timezone and theme. Optional.</p>
          <p>We do not use advertising, cross-site tracking or third-party marketing cookies.</p>
        </>},
        { id: "table", title: "Detailed List", body: <>
          <div className="overflow-x-auto -mx-4">
            <table className="min-w-full text-sm">
              <thead className="text-xs uppercase tracking-widest text-muted-foreground">
                <tr className="border-b border-hairline">
                  <th className="text-left px-4 py-3 font-normal">Name</th>
                  <th className="text-left px-4 py-3 font-normal">Purpose</th>
                  <th className="text-left px-4 py-3 font-normal">Duration</th>
                  <th className="text-left px-4 py-3 font-normal">Type</th>
                </tr>
              </thead>
              <tbody className="text-navy">
                {[
                  ["aegis_session", "Keeps you signed into the portal", "Session", "Necessary"],
                  ["aegis_csrf", "Prevents cross-site request forgery", "Session", "Necessary"],
                  ["aegis_locale", "Remembers language & region", "1 year", "Preference"],
                  ["aegis_analytics_id", "Anonymous usage analytics", "180 days", "Analytics"],
                ].map((r) => (
                  <tr key={r[0]} className="border-b border-hairline">
                    {r.map((c, i) => <td key={i} className="px-4 py-3 align-top">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>},
        { id: "manage", title: "How to Manage Cookies", body: <>
          <p>You can accept or reject non-necessary cookies via the banner shown on your first visit and update your preferences at any time from the footer link. You can also clear or block cookies through your browser settings.</p>
        </>},
        { id: "contact", title: "Contact", body: <>
          <p>Questions: <a href="mailto:privacy@aegisrecovery.com" className="text-gold underline">privacy@aegisrecovery.com</a>.</p>
        </>},
      ]}
    />
  );
}
