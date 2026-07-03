import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/site/Logo";
import {
  LayoutDashboard, Users, Folder, FileLock2, MessageSquare, ShieldAlert,
  Settings2, LogOut, Loader2, Trash2, Plus, X, Send, ArrowRight, Inbox,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin — Aegis Operations" },
      { name: "description", content: "Operations console for Aegis staff — manage cases, clients, intake, documents and messages." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminGate,
});

type Tab = "overview" | "cases" | "intakes" | "clients" | "documents" | "messages" | "roles";

function AdminGate() {
  const navigate = useNavigate();
  const [state, setState] = useState<"loading" | "denied" | "ok">("loading");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    let sub: any;
    (async () => {
      const check = async () => {
        const { data: u } = await supabase.auth.getUser();
        if (!u.user) { navigate({ to: "/auth" }); return; }
        setEmail(u.user.email ?? "");
        const { data: r } = await supabase
          .from("user_roles").select("role").eq("user_id", u.user.id).eq("role", "admin");
        setState(r && r.length ? "ok" : "denied");
      };
      await check();
      sub = supabase.auth.onAuthStateChange((_e, s) => { if (!s) navigate({ to: "/auth" }); });
    })();
    return () => sub?.data?.subscription?.unsubscribe?.();
  }, [navigate]);

  if (state === "loading") {
    return (
      <div className="min-h-screen grid place-items-center bg-secondary">
        <Loader2 className="h-6 w-6 animate-spin text-navy" />
      </div>
    );
  }
  if (state === "denied") {
    return (
      <div className="min-h-screen grid place-items-center bg-secondary px-6">
        <div className="max-w-md text-center rounded-sm bg-card border border-hairline p-10">
          <ShieldAlert className="h-6 w-6 mx-auto text-gold" />
          <h1 className="mt-4 font-serif text-3xl text-navy">Admin access required</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Signed in as {email}. Your account does not have the admin role.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/portal/dashboard" className="rounded-sm bg-navy px-4 py-2.5 text-sm text-bone hover:bg-navy-800">Go to client portal</Link>
            <button onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); }}
              className="rounded-sm border border-hairline px-4 py-2.5 text-sm text-navy">Sign out</button>
          </div>
        </div>
      </div>
    );
  }
  return <Admin email={email} />;
}

const NAV: { l: string; id: Tab; i: any }[] = [
  { l: "Overview", id: "overview", i: LayoutDashboard },
  { l: "Cases", id: "cases", i: Folder },
  { l: "Intakes", id: "intakes", i: Inbox },
  { l: "Clients", id: "clients", i: Users },
  { l: "Documents", id: "documents", i: FileLock2 },
  { l: "Messages", id: "messages", i: MessageSquare },
  { l: "Roles", id: "roles", i: Settings2 },
];

function Admin({ email }: { email: string }) {
  const [tab, setTab] = useState<Tab>("overview");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr] bg-secondary">
      <aside className="bg-navy text-bone p-6 flex flex-col">
        <Link to="/"><Logo light /></Link>
        <div className="mt-3 text-[11px] tracking-[0.22em] uppercase text-gold">Admin</div>
        <nav className="mt-10 space-y-1 flex-1">
          {NAV.map(({ l, id, i: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm ${
                tab === id ? "bg-bone/10 text-gold" : "text-bone/70 hover:text-bone hover:bg-bone/5"
              }`}>
              <Icon className="h-4 w-4" /> {l}
            </button>
          ))}
        </nav>
        <button onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/auth" }); }}
          className="flex items-center gap-3 text-sm text-bone/60 hover:text-gold pt-6 border-t border-bone/10">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </aside>

      <div>
        <header className="bg-background hairline-b px-6 md:px-10 py-6 flex items-center justify-between">
          <div>
            <div className="eyebrow">Operations</div>
            <h1 className="mt-2 font-serif text-3xl text-navy capitalize">{tab}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <div className="text-sm text-navy">{email}</div>
              <div className="text-xs text-muted-foreground">Administrator</div>
            </div>
            <div className="h-10 w-10 grid place-items-center rounded-full bg-navy text-gold font-serif">
              {(email[0] ?? "A").toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10 space-y-6">
          {tab === "overview" && <Overview />}
          {tab === "cases" && <CasesPanel />}
          {tab === "intakes" && <IntakesPanel />}
          {tab === "clients" && <ClientsPanel />}
          {tab === "documents" && <DocumentsPanel />}
          {tab === "messages" && <MessagesPanel />}
          {tab === "roles" && <RolesPanel />}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Overview ---------------- */

function Overview() {
  const { data } = useQuery({
    queryKey: ["admin:overview"],
    queryFn: async () => {
      const [cases, intakes, docs, msgs] = await Promise.all([
        supabase.from("cases").select("id,status,recovered_amount,loss_amount"),
        supabase.from("intake_submissions").select("id,status"),
        supabase.from("documents").select("id"),
        supabase.from("messages").select("id"),
      ]);
      const c = cases.data ?? [];
      const active = c.filter((x) => x.status !== "closed").length;
      const recovered = c.reduce((s, x) => s + Number(x.recovered_amount ?? 0), 0);
      const loss = c.reduce((s, x) => s + Number(x.loss_amount ?? 0), 0);
      const newIntakes = (intakes.data ?? []).filter((x) => x.status === "new").length;
      return { active, recovered, loss, newIntakes, cases: c.length, docs: docs.data?.length ?? 0, msgs: msgs.data?.length ?? 0 };
    },
  });

  const kpis = [
    { l: "Active cases", v: data?.active ?? "—" },
    { l: "Total recovered", v: data ? `$${data.recovered.toLocaleString()}` : "—" },
    { l: "Total loss traced", v: data ? `$${data.loss.toLocaleString()}` : "—" },
    { l: "New intakes", v: data?.newIntakes ?? "—" },
    { l: "Cases (all)", v: data?.cases ?? "—" },
    { l: "Documents", v: data?.docs ?? "—" },
    { l: "Messages", v: data?.msgs ?? "—" },
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((k) => (
        <div key={k.l} className="rounded-sm bg-card border border-hairline p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{k.l}</div>
          <div className="mt-3 font-serif text-4xl text-navy">{k.v}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Cases ---------------- */

const CASE_STATUS = ["intake", "active", "recovery", "on_hold", "closed"] as const;
const CASE_PHASE = ["phase_1_intake", "phase_2_forensics", "phase_3_recovery", "phase_4_settlement"] as const;

function CasesPanel() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<any | null>(null);
  const [creating, setCreating] = useState(false);

  const { data: cases, isLoading } = useQuery({
    queryKey: ["admin:cases"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("cases")
        .select("*, profiles!cases_client_id_fkey(full_name,email)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("cases").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin:cases"] }),
  });

  return (
    <div className="rounded-sm bg-card border border-hairline">
      <div className="px-6 py-4 hairline-b border-b flex justify-between items-center">
        <div className="font-serif text-xl text-navy">All cases</div>
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 rounded-sm bg-navy px-3 py-2 text-sm text-bone hover:bg-navy-800">
          <Plus className="h-4 w-4" /> New case
        </button>
      </div>
      {isLoading ? (
        <div className="p-10 text-center text-muted-foreground text-sm"><Loader2 className="h-4 w-4 animate-spin inline mr-2" />Loading…</div>
      ) : !cases?.length ? (
        <div className="p-10 text-center text-sm text-muted-foreground">No cases yet.</div>
      ) : (
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-widest text-muted-foreground">
            <tr className="hairline-b border-b">
              <th className="text-left px-6 py-3 font-normal">Ref</th>
              <th className="text-left px-6 py-3 font-normal">Client</th>
              <th className="text-left px-6 py-3 font-normal hidden md:table-cell">Loss</th>
              <th className="text-left px-6 py-3 font-normal hidden md:table-cell">Recovered</th>
              <th className="text-left px-6 py-3 font-normal">Status</th>
              <th className="text-left px-6 py-3 font-normal hidden lg:table-cell">Phase</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c: any) => (
              <tr key={c.id} className="hairline-b border-b last:border-b-0 hover:bg-secondary/60">
                <td className="px-6 py-4 text-navy font-mono text-xs">{c.reference}</td>
                <td className="px-6 py-4 text-navy">{c.profiles?.full_name ?? c.profiles?.email ?? "—"}</td>
                <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">${Number(c.loss_amount ?? 0).toLocaleString()}</td>
                <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">${Number(c.recovered_amount ?? 0).toLocaleString()}</td>
                <td className="px-6 py-4"><StatusBadge s={c.status} /></td>
                <td className="px-6 py-4 hidden lg:table-cell text-muted-foreground">{c.phase?.replace(/^phase_\d_/, "")}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => setEditing(c)} className="text-sm text-navy hover:text-gold mr-3">Edit</button>
                  <button onClick={() => confirm(`Delete case ${c.reference}?`) && del.mutate(c.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editing && <CaseEditor caseRow={editing} onClose={() => setEditing(null)} />}
      {creating && <CaseEditor onClose={() => setCreating(false)} />}
    </div>
  );
}

function StatusBadge({ s }: { s: string }) {
  const map: Record<string, string> = {
    intake: "bg-secondary text-navy",
    active: "bg-gold/15 text-gold",
    recovery: "bg-gold/15 text-gold",
    on_hold: "bg-destructive/10 text-destructive",
    closed: "bg-secondary text-muted-foreground",
    new: "bg-gold/15 text-gold",
    reviewing: "bg-secondary text-navy",
    accepted: "bg-gold/15 text-gold",
    declined: "bg-destructive/10 text-destructive",
  };
  return <span className={`inline-flex text-[11px] uppercase tracking-widest px-2 py-1 rounded-sm ${map[s] ?? "bg-secondary text-navy"}`}>{s}</span>;
}

function CaseEditor({ caseRow, onClose }: { caseRow?: any; onClose: () => void }) {
  const qc = useQueryClient();
  const isEdit = !!caseRow;
  const [form, setForm] = useState({
    reference: caseRow?.reference ?? `AGS-${Math.floor(Math.random() * 900000 + 100000)}`,
    title: caseRow?.title ?? "",
    client_id: caseRow?.client_id ?? "",
    loss_type: caseRow?.loss_type ?? "Crypto",
    loss_amount: caseRow?.loss_amount ?? 0,
    recovered_amount: caseRow?.recovered_amount ?? 0,
    currency: caseRow?.currency ?? "USD",
    status: caseRow?.status ?? "intake",
    phase: caseRow?.phase ?? "phase_1_intake",
    description: caseRow?.description ?? "",
  });
  const [events, setEvents] = useState<any[]>([]);
  const [newEvent, setNewEvent] = useState({ title: "", description: "", event_type: "update" });
  const [err, setErr] = useState<string | null>(null);

  const { data: clients } = useQuery({
    queryKey: ["admin:clients-lite"],
    queryFn: async () => (await supabase.from("profiles").select("id,full_name,email").order("full_name")).data ?? [],
  });

  useEffect(() => {
    if (!caseRow) return;
    supabase.from("case_events").select("*").eq("case_id", caseRow.id).order("created_at", { ascending: false })
      .then(({ data }) => setEvents(data ?? []));
  }, [caseRow]);

  const save = useMutation({
    mutationFn: async () => {
      const payload = { ...form, loss_amount: Number(form.loss_amount), recovered_amount: Number(form.recovered_amount) };
      if (isEdit) {
        const { error } = await supabase.from("cases").update(payload).eq("id", caseRow.id);
        if (error) throw error;
      } else {
        if (!payload.client_id) throw new Error("Client is required");
        const { error } = await supabase.from("cases").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin:cases"] }); onClose(); },
    onError: (e: any) => setErr(e.message),
  });

  const addEvent = useMutation({
    mutationFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const { error } = await supabase.from("case_events").insert({
        case_id: caseRow.id, created_by: u.user!.id,
        title: newEvent.title, description: newEvent.description,
        event_type: newEvent.event_type as any,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      setNewEvent({ title: "", description: "", event_type: "update" });
      const { data } = await supabase.from("case_events").select("*").eq("case_id", caseRow.id).order("created_at", { ascending: false });
      setEvents(data ?? []);
    },
  });

  return (
    <div className="fixed inset-0 bg-navy/40 z-50 grid place-items-center p-4 overflow-auto">
      <div className="bg-background w-full max-w-2xl rounded-sm border border-hairline my-8">
        <div className="px-6 py-4 hairline-b border-b flex justify-between items-center">
          <div className="font-serif text-xl text-navy">{isEdit ? `Edit ${form.reference}` : "New case"}</div>
          <button onClick={onClose}><X className="h-4 w-4" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-auto">
          <Grid>
            <Field label="Reference"><input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className={inp} /></Field>
            <Field label="Title"><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inp} /></Field>
            <Field label="Client">
              <select value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })} className={inp}>
                <option value="">— select —</option>
                {clients?.map((c: any) => <option key={c.id} value={c.id}>{c.full_name || c.email}</option>)}
              </select>
            </Field>
            <Field label="Loss type"><input value={form.loss_type} onChange={(e) => setForm({ ...form, loss_type: e.target.value })} className={inp} /></Field>
            <Field label="Loss amount"><input type="number" value={form.loss_amount} onChange={(e) => setForm({ ...form, loss_amount: e.target.value as any })} className={inp} /></Field>
            <Field label="Recovered"><input type="number" value={form.recovered_amount} onChange={(e) => setForm({ ...form, recovered_amount: e.target.value as any })} className={inp} /></Field>
            <Field label="Currency"><input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className={inp} /></Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className={inp}>
                {CASE_STATUS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Phase">
              <select value={form.phase} onChange={(e) => setForm({ ...form, phase: e.target.value as any })} className={inp}>
                {CASE_PHASE.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
          </Grid>
          <Field label="Description">
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${inp} min-h-24`} />
          </Field>

          {err && <div className="text-sm text-destructive">{err}</div>}

          {isEdit && (
            <div className="pt-4 border-t hairline-b">
              <div className="eyebrow">Timeline</div>
              <div className="mt-3 space-y-2 max-h-48 overflow-auto">
                {events.map((ev) => (
                  <div key={ev.id} className="rounded-sm border border-hairline p-3">
                    <div className="text-sm text-navy">{ev.title} <span className="text-[10px] uppercase tracking-widest text-muted-foreground ml-2">{ev.event_type}</span></div>
                    {ev.description && <div className="text-xs text-muted-foreground mt-1">{ev.description}</div>}
                  </div>
                ))}
                {!events.length && <div className="text-xs text-muted-foreground">No events yet.</div>}
              </div>
              <div className="mt-3 grid sm:grid-cols-2 gap-2">
                <input placeholder="Event title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className={inp} />
                <select value={newEvent.event_type} onChange={(e) => setNewEvent({ ...newEvent, event_type: e.target.value })} className={inp}>
                  {["milestone", "update", "action_required", "communication"].map((s) => <option key={s}>{s}</option>)}
                </select>
                <input placeholder="Description" value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} className={`${inp} sm:col-span-2`} />
              </div>
              <button onClick={() => newEvent.title && addEvent.mutate()} className="mt-2 inline-flex items-center gap-2 rounded-sm border border-hairline px-3 py-2 text-sm text-navy hover:border-navy">
                <Plus className="h-4 w-4" /> Add event
              </button>
            </div>
          )}
        </div>
        <div className="px-6 py-4 hairline-b border-t flex justify-end gap-2">
          <button onClick={onClose} className="rounded-sm border border-hairline px-4 py-2 text-sm">Cancel</button>
          <button onClick={() => save.mutate()} disabled={save.isPending}
            className="rounded-sm bg-navy px-4 py-2 text-sm text-bone hover:bg-navy-800 inline-flex items-center gap-2">
            {save.isPending && <Loader2 className="h-4 w-4 animate-spin" />} Save
          </button>
        </div>
      </div>
    </div>
  );
}

const inp = "w-full rounded-sm border border-hairline px-3 py-2 text-sm focus:border-navy focus:outline-none bg-background";
function Field({ label, children }: any) {
  return <label className="block"><div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{label}</div>{children}</label>;
}
function Grid({ children }: any) { return <div className="grid sm:grid-cols-2 gap-3">{children}</div>; }

/* ---------------- Intakes ---------------- */

function IntakesPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin:intakes"],
    queryFn: async () => (await supabase.from("intake_submissions").select("*").order("created_at", { ascending: false })).data ?? [],
  });
  const update = useMutation({
    mutationFn: async ({ id, status }: any) => {
      const { error } = await supabase.from("intake_submissions").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin:intakes"] }),
  });
  const convert = useMutation({
    mutationFn: async (i: any) => {
      if (!i.user_id) throw new Error("Intake has no linked user account");
      const ref = `AGS-${Math.floor(Math.random() * 900000 + 100000)}`;
      const { error } = await supabase.from("cases").insert({
        reference: ref, client_id: i.user_id, title: `${i.loss_type} · ${i.full_name}`,
        loss_type: i.loss_type, loss_amount: i.loss_amount, currency: i.currency ?? "USD",
        description: i.description, status: "active", phase: "phase_1_intake",
      });
      if (error) throw error;
      await supabase.from("intake_submissions").update({ status: "accepted" }).eq("id", i.id);
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin:intakes"] }); qc.invalidateQueries({ queryKey: ["admin:cases"] }); },
  });

  return (
    <div className="rounded-sm bg-card border border-hairline">
      <div className="px-6 py-4 hairline-b border-b font-serif text-xl text-navy">Intake submissions</div>
      {isLoading ? <div className="p-10 text-center text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin inline mr-2" />Loading…</div>
        : !data?.length ? <div className="p-10 text-center text-sm text-muted-foreground">No submissions yet.</div>
        : (
          <div className="divide-y">
            {data.map((i: any) => (
              <div key={i.id} className="px-6 py-4 flex flex-wrap items-start gap-4 hairline-b border-b last:border-b-0">
                <div className="flex-1 min-w-64">
                  <div className="text-navy">{i.full_name} <span className="text-xs text-muted-foreground">· {i.email}</span></div>
                  <div className="text-xs text-muted-foreground mt-1">{i.loss_type} · {i.currency} {Number(i.loss_amount ?? 0).toLocaleString()} · {i.country ?? "—"}</div>
                  {i.description && <div className="text-xs text-muted-foreground mt-2 line-clamp-2">{i.description}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <select value={i.status ?? "new"} onChange={(e) => update.mutate({ id: i.id, status: e.target.value })} className={`${inp} w-36`}>
                    {["new", "reviewing", "accepted", "declined"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button onClick={() => convert.mutate(i)} className="inline-flex items-center gap-1 rounded-sm bg-navy px-3 py-2 text-xs text-bone hover:bg-navy-800">
                    Convert to case <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  );
}

/* ---------------- Clients (profiles) ---------------- */

function ClientsPanel() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin:profiles"],
    queryFn: async () => {
      const [{ data: profs }, { data: roles }] = await Promise.all([
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id,role"),
      ]);
      const rmap = new Map<string, string[]>();
      (roles ?? []).forEach((r: any) => { rmap.set(r.user_id, [...(rmap.get(r.user_id) ?? []), r.role]); });
      return (profs ?? []).map((p: any) => ({ ...p, roles: rmap.get(p.id) ?? [] }));
    },
  });
  return (
    <div className="rounded-sm bg-card border border-hairline">
      <div className="px-6 py-4 hairline-b border-b font-serif text-xl text-navy">All accounts</div>
      {isLoading ? <div className="p-10 text-center text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin inline mr-2" />Loading…</div>
        : (
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-widest text-muted-foreground">
              <tr className="hairline-b border-b">
                <th className="text-left px-6 py-3 font-normal">Name</th>
                <th className="text-left px-6 py-3 font-normal">Email</th>
                <th className="text-left px-6 py-3 font-normal hidden md:table-cell">Country</th>
                <th className="text-left px-6 py-3 font-normal">Roles</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((p: any) => (
                <tr key={p.id} className="hairline-b border-b last:border-b-0">
                  <td className="px-6 py-4 text-navy">{p.full_name ?? "—"}</td>
                  <td className="px-6 py-4 text-muted-foreground">{p.email}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">{p.country ?? "—"}</td>
                  <td className="px-6 py-4">
                    {p.roles.map((r: string) => <span key={r} className="mr-1 inline-flex text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm bg-secondary text-navy">{r}</span>)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
    </div>
  );
}

/* ---------------- Documents ---------------- */

function DocumentsPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin:docs"],
    queryFn: async () => (await supabase.from("documents").select("*, cases(reference)").order("created_at", { ascending: false })).data ?? [],
  });
  const del = useMutation({
    mutationFn: async (d: any) => {
      await supabase.storage.from("case-documents").remove([d.storage_path]);
      const { error } = await supabase.from("documents").delete().eq("id", d.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin:docs"] }),
  });
  async function download(path: string) {
    const { data } = await supabase.storage.from("case-documents").createSignedUrl(path, 60);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank");
  }
  return (
    <div className="rounded-sm bg-card border border-hairline">
      <div className="px-6 py-4 hairline-b border-b font-serif text-xl text-navy">All documents</div>
      {isLoading ? <div className="p-10 text-center text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin inline mr-2" />Loading…</div>
        : !data?.length ? <div className="p-10 text-center text-sm text-muted-foreground">No documents.</div>
        : (
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-widest text-muted-foreground">
              <tr className="hairline-b border-b">
                <th className="text-left px-6 py-3 font-normal">Name</th>
                <th className="text-left px-6 py-3 font-normal hidden md:table-cell">Case</th>
                <th className="text-left px-6 py-3 font-normal hidden md:table-cell">Kind</th>
                <th className="text-left px-6 py-3 font-normal hidden lg:table-cell">Size</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.map((d: any) => (
                <tr key={d.id} className="hairline-b border-b last:border-b-0">
                  <td className="px-6 py-4 text-navy">{d.name}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-muted-foreground font-mono text-xs">{d.cases?.reference}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">{d.kind}</td>
                  <td className="px-6 py-4 hidden lg:table-cell text-muted-foreground">{Math.round((Number(d.size_bytes) || 0) / 1024)} KB</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => download(d.storage_path)} className="text-sm text-navy hover:text-gold mr-3">Download</button>
                    <button onClick={() => confirm("Delete document?") && del.mutate(d)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
    </div>
  );
}

/* ---------------- Messages ---------------- */

function MessagesPanel() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<string | null>(null);
  const [body, setBody] = useState("");

  const { data: cases } = useQuery({
    queryKey: ["admin:cases-mini"],
    queryFn: async () => (await supabase.from("cases").select("id,reference,title").order("created_at", { ascending: false })).data ?? [],
  });
  useEffect(() => { if (!selected && cases?.length) setSelected(cases[0].id); }, [cases, selected]);

  const { data: msgs } = useQuery({
    queryKey: ["admin:msgs", selected],
    enabled: !!selected,
    queryFn: async () => (await supabase.from("messages").select("*").eq("case_id", selected!).order("created_at")).data ?? [],
  });

  const send = useMutation({
    mutationFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const { error } = await supabase.from("messages").insert({
        case_id: selected!, sender_id: u.user!.id, sender_role: "analyst", body,
      });
      if (error) throw error;
    },
    onSuccess: () => { setBody(""); qc.invalidateQueries({ queryKey: ["admin:msgs", selected] }); },
  });

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-6">
      <div className="rounded-sm bg-card border border-hairline">
        <div className="px-4 py-3 hairline-b border-b text-xs uppercase tracking-widest text-muted-foreground">Cases</div>
        <div className="max-h-[60vh] overflow-auto">
          {cases?.map((c: any) => (
            <button key={c.id} onClick={() => setSelected(c.id)}
              className={`w-full text-left px-4 py-3 hairline-b border-b last:border-b-0 ${selected === c.id ? "bg-secondary" : ""}`}>
              <div className="font-mono text-xs text-navy">{c.reference}</div>
              <div className="text-sm text-navy truncate">{c.title}</div>
            </button>
          ))}
          {!cases?.length && <div className="p-6 text-xs text-muted-foreground">No cases.</div>}
        </div>
      </div>
      <div className="rounded-sm bg-card border border-hairline flex flex-col min-h-[60vh]">
        <div className="px-6 py-4 hairline-b border-b font-serif text-xl text-navy">Conversation</div>
        <div className="flex-1 p-6 space-y-3 overflow-auto">
          {msgs?.map((m: any) => (
            <div key={m.id} className={`max-w-lg rounded-sm p-3 text-sm ${m.sender_role === "analyst" ? "bg-navy text-bone ml-auto" : "bg-secondary text-navy"}`}>
              <div className="text-[10px] uppercase tracking-widest opacity-70 mb-1">{m.sender_role}</div>
              {m.body}
            </div>
          ))}
          {!msgs?.length && selected && <div className="text-sm text-muted-foreground">No messages yet.</div>}
        </div>
        {selected && (
          <div className="p-4 hairline-b border-t flex gap-2">
            <input value={body} onChange={(e) => setBody(e.target.value)} placeholder="Type a message…" className={inp} />
            <button onClick={() => body.trim() && send.mutate()} disabled={send.isPending}
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2 text-sm text-bone hover:bg-navy-800">
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Roles ---------------- */

function RolesPanel() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin:roles"],
    queryFn: async () => {
      const [{ data: profs }, { data: roles }] = await Promise.all([
        supabase.from("profiles").select("id,full_name,email"),
        supabase.from("user_roles").select("*"),
      ]);
      return { profs: profs ?? [], roles: roles ?? [] };
    },
  });
  const grant = useMutation({
    mutationFn: async ({ user_id, role }: any) => {
      const { error } = await supabase.from("user_roles").insert({ user_id, role });
      if (error && !error.message.includes("duplicate")) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin:roles"] }),
  });
  const revoke = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("user_roles").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin:roles"] }),
  });

  const rmap = useMemo(() => {
    const m = new Map<string, any[]>();
    data?.roles.forEach((r: any) => m.set(r.user_id, [...(m.get(r.user_id) ?? []), r]));
    return m;
  }, [data]);

  return (
    <div className="rounded-sm bg-card border border-hairline">
      <div className="px-6 py-4 hairline-b border-b font-serif text-xl text-navy">Role assignments</div>
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-widest text-muted-foreground">
          <tr className="hairline-b border-b">
            <th className="text-left px-6 py-3 font-normal">User</th>
            <th className="text-left px-6 py-3 font-normal">Current roles</th>
            <th className="text-right px-6 py-3 font-normal">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.profs.map((p: any) => {
            const rs = rmap.get(p.id) ?? [];
            const isAdmin = rs.some((r) => r.role === "admin");
            const adminRow = rs.find((r) => r.role === "admin");
            return (
              <tr key={p.id} className="hairline-b border-b last:border-b-0">
                <td className="px-6 py-4">
                  <div className="text-navy">{p.full_name ?? "—"}</div>
                  <div className="text-xs text-muted-foreground">{p.email}</div>
                </td>
                <td className="px-6 py-4">
                  {rs.map((r) => <span key={r.id} className="mr-1 inline-flex text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm bg-secondary text-navy">{r.role}</span>)}
                </td>
                <td className="px-6 py-4 text-right">
                  {isAdmin ? (
                    <button onClick={() => confirm("Revoke admin?") && revoke.mutate(adminRow!.id)}
                      className="text-sm text-destructive hover:underline">Revoke admin</button>
                  ) : (
                    <button onClick={() => grant.mutate({ user_id: p.id, role: "admin" })}
                      className="text-sm text-navy hover:text-gold">Grant admin</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
