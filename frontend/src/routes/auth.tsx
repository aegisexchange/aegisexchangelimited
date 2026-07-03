import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/site/Logo";
import { Lock, ShieldCheck, Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in — Aegis" },
      { name: "description", content: "Sign in or create your Aegis account to access the client and admin portals." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) await routeByRole();
    });
  }, []);

  async function routeByRole() {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const { data: r } = await supabase
      .from("user_roles").select("role").eq("user_id", u.user.id);
    const isAdmin = r?.some((x) => x.role === "admin");
    navigate({ to: isAdmin ? "/admin" : "/portal/dashboard" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(null);
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
            data: { full_name: name },
          },
        });
        if (error) throw error;
      }
      await routeByRole();
    } catch (e: any) {
      setErr(e?.message ?? "Sign in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="bg-navy text-bone p-10 md:p-16 flex flex-col justify-between">
        <Link to="/"><Logo light /></Link>
        <div className="max-w-md">
          <div className="text-xs tracking-[0.22em] uppercase text-gold">Secure access</div>
          <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
            One account. Client portal and admin operations.
          </h1>
          <p className="mt-6 text-bone/70">
            Encrypted end-to-end. Role-based access — admins manage the entire practice from a single console.
          </p>
        </div>
        <div className="flex items-center gap-6 text-xs text-bone/50">
          <span className="flex items-center gap-2"><Lock className="h-3.5 w-3.5 text-gold" /> AES-256 encrypted</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-gold" /> SOC 2 aligned</span>
        </div>
      </div>

      <div className="p-8 md:p-16 flex items-center justify-center bg-background">
        <form onSubmit={submit} className="w-full max-w-sm">
          <div className="eyebrow">{mode === "in" ? "Sign in" : "Create account"}</div>
          <h2 className="mt-3 font-serif text-3xl text-navy">
            {mode === "in" ? "Welcome back." : "Get started."}
          </h2>

          <div className="mt-8 space-y-4">
            {mode === "up" && (
              <label className="block">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Full name</div>
                <input required value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
              </label>
            )}
            <label className="block">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Email</div>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
            </label>
            <label className="block">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Password</div>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
            </label>

            {err && <div className="text-sm text-destructive">{err}</div>}

            <button type="submit" disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm text-bone hover:bg-navy-800 disabled:opacity-60">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "in" ? "Sign in" : "Create account"}
            </button>

            <div className="text-center text-xs text-muted-foreground">
              {mode === "in" ? (
                <>New here?{" "}
                  <button type="button" onClick={() => setMode("up")} className="text-navy underline">Create account</button>
                </>
              ) : (
                <>Already have an account?{" "}
                  <button type="button" onClick={() => setMode("in")} className="text-navy underline">Sign in</button>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
