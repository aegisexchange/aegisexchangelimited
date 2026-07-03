import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/portal/")({
  head: () => ({
    meta: [
      { title: "Client Portal Sign In — Aegis" },
      { name: "description", content: "Sign in to your secure Aegis client portal to track case progress, exchange messages and access your document vault." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PortalLogin,
});

function PortalLogin() {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="bg-navy text-bone p-10 md:p-16 flex flex-col justify-between">
        <Link to="/"><Logo light /></Link>
        <div className="max-w-md">
          <div className="text-xs tracking-[0.22em] uppercase text-gold">Client Portal</div>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
            Your case, tracked with the same discipline it was recovered with.
          </h1>
          <p className="mt-6 text-bone/70">
            Real-time status, evidence uploads, secured messaging with your analyst,
            and reporting — all in one encrypted place.
          </p>
        </div>
        <div className="flex items-center gap-6 text-xs text-bone/50">
          <span className="flex items-center gap-2"><Lock className="h-3.5 w-3.5 text-gold" /> AES-256 encrypted</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-gold" /> SOC 2 aligned</span>
        </div>
      </div>

      <div className="p-8 md:p-16 flex items-center justify-center bg-background">
        <form
          className="w-full max-w-sm"
          onSubmit={(e) => { e.preventDefault(); window.location.href = "/portal/dashboard"; }}
        >
          <div className="eyebrow">Sign in</div>
          <h2 className="mt-3 font-serif text-3xl text-navy">Welcome back.</h2>
          <p className="mt-2 text-sm text-muted-foreground">Enter your case reference and passphrase.</p>

          <div className="mt-8 space-y-4">
            <label className="block">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Case reference or email</div>
              <input required defaultValue="AGS-482910" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
            </label>
            <label className="block">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Passphrase</div>
              <input type="password" required defaultValue="demo-pass" className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
            </label>
            <button type="submit" className="w-full rounded-sm bg-navy px-6 py-3.5 text-sm text-bone hover:bg-navy-800">
              Enter portal
            </button>
            <div className="text-center text-xs text-muted-foreground">
              Don't have a case yet? <Link to="/intake" className="text-navy underline">Start intake</Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
