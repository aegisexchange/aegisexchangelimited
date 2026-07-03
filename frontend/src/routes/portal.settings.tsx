import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";

export const Route = createFileRoute("/portal/settings")({
  head: () => ({
    meta: [
      { title: "Account Settings — Aegis Client Portal" },
      { name: "description", content: "Manage your Aegis client profile, security, two-factor authentication and notification preferences." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Settings,
});

function Settings() {
  return (
    <AppShell title="Settings" subtitle="Manage your profile, security and notifications.">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-sm bg-card border border-hairline p-8 space-y-6">
          <h2 className="font-serif text-2xl text-navy">Profile</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              ["Full name", "Marcus Delacroix"],
              ["Email", "marcus@delacroix.co"],
              ["Phone", "+41 22 555 0139"],
              ["Country", "Switzerland"],
            ].map(([l, v]) => (
              <label key={l} className="block">
                <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
                <input defaultValue={v} className="w-full rounded-sm border border-hairline px-4 py-3 text-sm focus:border-navy focus:outline-none" />
              </label>
            ))}
          </div>
          <button className="rounded-sm bg-navy px-5 py-2.5 text-sm text-bone hover:bg-navy-800">Save changes</button>
        </div>

        <div className="rounded-sm bg-card border border-hairline p-8 space-y-4">
          <h2 className="font-serif text-2xl text-navy">Security</h2>
          <div className="text-sm text-muted-foreground">Two-factor authentication is <span className="text-gold">enabled</span>.</div>
          <button className="w-full rounded-sm border border-hairline px-4 py-2.5 text-sm text-navy hover:border-navy">Change passphrase</button>
          <button className="w-full rounded-sm border border-hairline px-4 py-2.5 text-sm text-navy hover:border-navy">Manage devices</button>
        </div>
      </div>
    </AppShell>
  );
}
