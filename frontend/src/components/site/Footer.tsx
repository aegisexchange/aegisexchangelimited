import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy text-bone/80 mt-24">
      <div className="container-page py-16 grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2 max-w-sm">
          <Logo light />
          <p className="mt-6 text-sm leading-relaxed text-bone/70">
            A discreet asset reclamation practice for victims of investment,
            crypto, forex and payment fraud. Regulated partners in 20+
            jurisdictions.
          </p>
          <div className="mt-6 text-xs tracking-[0.22em] uppercase text-gold">Offices</div>
          <div className="mt-2 text-sm text-bone/60">New York · London · Zurich · Singapore · Dubai</div>
        </div>
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-gold mb-4">Firm</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/services" className="hover:text-gold">Services</Link></li>
            <li><Link to="/how-it-works" className="hover:text-gold">Process</Link></li>
            <li><Link to="/pricing" className="hover:text-gold">Fees</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-gold mb-4">Resources</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/resources" className="hover:text-gold">Case studies</Link></li>
            <li><Link to="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link to="/resources" className="hover:text-gold">Briefings</Link></li>
            <li><Link to="/resources" className="hover:text-gold">Guides</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs tracking-[0.2em] uppercase text-gold mb-4">Clients</div>
          <ul className="space-y-3 text-sm">
            <li><Link to="/intake" className="hover:text-gold">Start a case</Link></li>
            <li><Link to="/portal" className="hover:text-gold">Client Portal</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><a href="mailto:cases@aegisrecovery.com" className="hover:text-gold">cases@aegisrecovery.com</a></li>
          </ul>
        </div>
      </div>
      <div className="hairline-b border-bone/10" />
      <div className="container-page py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-bone/50">
        <div>© {new Date().getFullYear()} Aegis Financial Recovery Ltd. Registered in England &amp; Wales · 09842013 · HMRC AML XAM00000123456</div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/legal/privacy" className="hover:text-gold">Privacy</Link>
          <Link to="/legal/terms" className="hover:text-gold">Terms</Link>
          <Link to="/legal/disclosures" className="hover:text-gold">Disclosures</Link>
          <Link to="/legal/cookies" className="hover:text-gold">Cookies</Link>
          <Link to="/legal/aml" className="hover:text-gold">AML</Link>
          <Link to="/legal/accessibility" className="hover:text-gold">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}
