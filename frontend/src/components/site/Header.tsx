import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const primary = nav.slice(0, 5);
  const more = nav.slice(5, 7);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur hairline-b">
      <div className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {primary.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-foreground/70 hover:text-navy transition-colors"
              activeProps={{ className: "text-navy font-medium" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm text-foreground/70 hover:text-navy">
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute top-full left-0 pt-3 w-44">
                <div className="rounded-sm bg-background border border-hairline shadow-xl py-2">
                  {more.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2 text-sm text-navy hover:bg-secondary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link
            to="/contact"
            className="text-sm text-foreground/70 hover:text-navy transition-colors"
            activeProps={{ className: "text-navy font-medium" }}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/intake" className="text-sm text-navy hover:text-gold transition-colors">
            Start a case
          </Link>
          <Link
            to="/portal"
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-sm text-bone hover:bg-navy-800 transition-colors"
          >
            Client Portal <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          className="lg:hidden text-navy"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden hairline-b bg-background">
          <div className="container-page py-4 flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-base text-foreground/80"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/intake"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-sm border border-navy px-4 py-3 text-sm text-navy"
            >
              Start a case
            </Link>
            <Link
              to="/portal"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-sm bg-navy px-4 py-3 text-sm text-bone"
            >
              Client Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
