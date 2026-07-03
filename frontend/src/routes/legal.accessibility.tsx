import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/legal/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — Aegis Financial Recovery" },
      { name: "description", content: "Aegis Financial Recovery's commitment to digital accessibility, our conformance target, known limitations and how to request assistance." },
      { property: "og:title", content: "Accessibility — Aegis" },
      { property: "og:description", content: "Our commitment to digital accessibility." },
      { property: "og:url", content: "/legal/accessibility" },
    ],
    links: [{ rel: "canonical", href: "/legal/accessibility" }],
  }),
  component: Accessibility,
});

function Accessibility() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Accessibility <span className="italic text-gold">Statement</span></>}
      intro="Aegis is committed to making its website and client portal usable by everyone, regardless of ability or the assistive technology they use."
      updated="1 January 2026"
      sections={[
        { id: "standard", title: "Conformance Target", body: <>
          <p>We aim to conform with the <a className="text-gold underline" href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noreferrer">Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</a>. The design system is regularly audited against this standard.</p>
        </>},
        { id: "features", title: "Features We Have Implemented", body: <>
          <p>Semantic HTML landmarks, visible focus indicators on every interactive element, keyboard-navigable menus, ARIA labels on form fields and icon-only controls, colour contrast ratios of at least 4.5:1 for body text, and respect for the <code>prefers-reduced-motion</code> setting.</p>
        </>},
        { id: "limitations", title: "Known Limitations", body: <>
          <p>Some interactive charts in the client portal are not yet fully screen-reader accessible. A tabular alternative is provided beside every chart, and full parity is planned for the next release.</p>
        </>},
        { id: "assistance", title: "Requesting Assistance", body: <>
          <p>If you encounter an accessibility barrier, email <a className="text-gold underline" href="mailto:access@aegisrecovery.com">access@aegisrecovery.com</a>. We aim to respond within 2 business days and to provide the requested information in an accessible format at no cost.</p>
        </>},
        { id: "enforcement", title: "Enforcement", body: <>
          <p>UK visitors unhappy with our response may contact the Equality Advisory and Support Service (EASS). EU visitors may contact the national enforcement body designated under Directive (EU) 2016/2102.</p>
        </>},
      ]}
    />
  );
}
