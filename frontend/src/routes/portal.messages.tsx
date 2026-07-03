import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { Paperclip, Send, Search } from "lucide-react";

export const Route = createFileRoute("/portal/messages")({
  head: () => ({
    meta: [
      { title: "Secure Messages — Aegis Client Portal" },
      { name: "description", content: "Encrypted, direct messaging channel with your assigned Aegis case team." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Messages,
});

type Msg = { who: string; role?: string; side: "me" | "them"; t: string; d: string };

const threadsSeed = [
  { id: "sofia", n: "Sofia Marchetti", r: "Client lead", unread: 1, last: "The addendum in your vault…" },
  { id: "julian", n: "Julian Osei", r: "Investigator", unread: 0, last: "Second wallet cluster confirmed." },
  { id: "marcus", n: "Marcus Rhee", r: "Legal", unread: 0, last: "Chargeback filed — receipt attached." },
];

const initialThread: Record<string, Msg[]> = {
  sofia: [
    { who: "Sofia Marchetti", role: "Client lead", side: "them", t: "Marcus — freeze request accepted by the exchange. Expect confirmation within 48h.", d: "Today 09:12" },
    { who: "You", side: "me", t: "Wonderful. Anything you need from me in the meantime?", d: "Today 09:20" },
    { who: "Sofia Marchetti", role: "Client lead", side: "them", t: "The addendum in your vault, whenever convenient. No rush.", d: "Today 09:22" },
  ],
  julian: [
    { who: "Julian Osei", role: "Investigator", side: "them", t: "Second wallet cluster identified. Adding to the case dossier now.", d: "Yesterday 15:04" },
  ],
  marcus: [
    { who: "Marcus Rhee", role: "Legal", side: "them", t: "Chargeback filed with issuer. Receipt attached to the vault.", d: "3 days ago" },
  ],
};

function Messages() {
  const [active, setActive] = useState("sofia");
  const [threads, setThreads] = useState(initialThread);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [q, setQ] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active, threads]);

  const send = () => {
    if (!text.trim()) return;
    setThreads((prev) => ({
      ...prev,
      [active]: [...prev[active], { who: "You", side: "me", t: text.trim(), d: "Just now" }],
    }));
    setText("");
    setTyping(true);
    setTimeout(() => {
      const person = threadsSeed.find((t) => t.id === active)!;
      setThreads((prev) => ({
        ...prev,
        [active]: [...prev[active], { who: person.n, role: person.r, side: "them", t: "Noted — I'll come back to you shortly.", d: "Just now" }],
      }));
      setTyping(false);
    }, 1600);
  };

  const person = threadsSeed.find((t) => t.id === active)!;
  const messages = threads[active];

  return (
    <AppShell title="Messages" subtitle="Secure channel with your case team.">
      <div className="grid lg:grid-cols-[320px_1fr] gap-6">
        <div className="rounded-sm bg-card border border-hairline p-4 h-fit">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search threads"
              className="w-full rounded-sm border border-hairline pl-9 pr-3 py-2 text-sm focus:border-navy focus:outline-none"
            />
          </div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground px-2 pb-2">Threads</div>
          {threadsSeed.filter((t) => !q || t.n.toLowerCase().includes(q.toLowerCase())).map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`w-full text-left rounded-sm px-3 py-3 hover:bg-secondary transition-colors ${active === t.id ? "bg-secondary" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-navy">{t.n}</div>
                {t.unread > 0 && <span className="h-2 w-2 rounded-full bg-gold" />}
              </div>
              <div className="text-xs text-muted-foreground">{t.r}</div>
              <div className="text-xs text-muted-foreground mt-1 truncate">{t.last}</div>
            </button>
          ))}
        </div>

        <div className="rounded-sm bg-card border border-hairline flex flex-col min-h-[560px]">
          <div className="px-6 py-4 hairline-b border-b flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-navy text-gold grid place-items-center font-serif">{person.n[0]}</div>
            <div className="flex-1">
              <div className="font-serif text-xl text-navy">{person.n}</div>
              <div className="text-xs text-muted-foreground">{person.r} · Aegis</div>
            </div>
            <div className="text-[11px] uppercase tracking-widest text-gold">● Online</div>
          </div>

          <div className="flex-1 p-6 space-y-5 overflow-y-auto max-h-[460px]">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-md ${m.side === "me" ? "ml-auto" : ""}`}>
                <div className={`rounded-sm px-4 py-3 text-sm ${m.side === "me" ? "bg-navy text-bone" : "bg-secondary text-navy"}`}>
                  {m.t}
                </div>
                <div className={`mt-1 text-[11px] text-muted-foreground ${m.side === "me" ? "text-right" : ""}`}>{m.d}</div>
              </div>
            ))}
            {typing && (
              <div className="max-w-md">
                <div className="inline-flex items-center gap-1 rounded-sm px-4 py-3 text-sm bg-secondary text-navy">
                  <span className="h-1.5 w-1.5 bg-navy/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 bg-navy/40 rounded-full animate-bounce" style={{ animationDelay: "120ms" }} />
                  <span className="h-1.5 w-1.5 bg-navy/40 rounded-full animate-bounce" style={{ animationDelay: "240ms" }} />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="hairline-b border-t p-4 flex gap-2 items-center">
            <button className="h-10 w-10 grid place-items-center rounded-sm border border-hairline text-navy hover:border-navy" aria-label="Attach">
              <Paperclip className="h-4 w-4" />
            </button>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Write a message…"
              className="flex-1 rounded-sm border border-hairline px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
            />
            <button onClick={send} className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-sm text-bone hover:bg-navy-800">
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
