import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { FileText, Download, Upload, Lock, Search, FolderOpen, Trash2 } from "lucide-react";

export const Route = createFileRoute("/portal/vault")({
  head: () => ({
    meta: [
      { title: "Document Vault — Aegis Client Portal" },
      { name: "description", content: "AES-256 encrypted document vault for uploading evidence and downloading reports from your case team." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Vault,
});

type Src = "all" | "Aegis" | "You";
type Kind = "all" | "report" | "evidence" | "legal";

const filesSeed = [
  { n: "Engagement-Agreement.pdf", s: "234 KB", d: "42 days ago", from: "Aegis", kind: "legal" },
  { n: "Forensic-Tracing-Report.pdf", s: "3.1 MB", d: "20 days ago", from: "Aegis", kind: "report" },
  { n: "Chargeback-Filing.pdf", s: "812 KB", d: "8 days ago", from: "Aegis", kind: "legal" },
  { n: "Freeze-Order-Notification.pdf", s: "412 KB", d: "1 day ago", from: "Aegis", kind: "legal" },
  { n: "Bank-Statement-Mar.pdf", s: "1.4 MB", d: "40 days ago", from: "You", kind: "evidence" },
  { n: "Bank-Statement-Apr.pdf", s: "1.5 MB", d: "40 days ago", from: "You", kind: "evidence" },
  { n: "Wallet-Screenshots.zip", s: "8.7 MB", d: "38 days ago", from: "You", kind: "evidence" },
  { n: "Correspondence-Broker.eml", s: "220 KB", d: "38 days ago", from: "You", kind: "evidence" },
];

function Vault() {
  const [src, setSrc] = useState<Src>("all");
  const [kind, setKind] = useState<Kind>("all");
  const [q, setQ] = useState("");
  const [drag, setDrag] = useState(false);

  const files = filesSeed
    .filter((f) => src === "all" || f.from === src)
    .filter((f) => kind === "all" || f.kind === kind)
    .filter((f) => !q || f.n.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppShell title="Document Vault" subtitle="AES-256 encrypted. Only you and your case team have access.">
      {/* Upload */}
      <div
        onDragEnter={(e) => { e.preventDefault(); setDrag(true); }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); }}
        className={`rounded-sm border-2 border-dashed p-10 text-center transition-colors ${
          drag ? "border-gold bg-gold/5" : "border-navy/30 bg-card"
        }`}
      >
        <Upload className={`mx-auto h-8 w-8 ${drag ? "text-gold animate-bounce" : "text-gold"}`} />
        <div className="mt-4 font-serif text-2xl text-navy">
          {drag ? "Drop to upload" : "Upload evidence"}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Drop files here or browse. Max 100 MB per file.</p>
        <button className="mt-6 rounded-sm bg-navy px-5 py-2.5 text-sm text-bone hover:bg-navy-800">
          Choose files
        </button>
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" /> Encrypted in transit and at rest · SOC 2 aligned
        </div>
      </div>

      {/* Storage bar */}
      <div className="mt-6 rounded-sm bg-card border border-hairline p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Storage</div>
            <div className="mt-1 text-sm text-navy">16.2 MB of 5 GB used</div>
          </div>
          <div className="text-xs text-muted-foreground">Unlimited retention while case is active</div>
        </div>
        <div className="mt-3 h-1.5 bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-gold" style={{ width: "0.3%" }} />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 rounded-sm bg-card border border-hairline">
        <div className="px-6 py-4 hairline-b border-b flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-gold" />
            <div className="font-serif text-xl text-navy">All documents</div>
            <span className="text-sm text-muted-foreground ml-2">{files.length} of {filesSeed.length}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Search files"
                className="rounded-sm border border-hairline pl-9 pr-3 py-2 text-sm focus:border-navy focus:outline-none w-56"
              />
            </div>
            <select value={src} onChange={(e) => setSrc(e.target.value as Src)} className="rounded-sm border border-hairline px-3 py-2 text-sm bg-background">
              <option value="all">All sources</option>
              <option value="Aegis">From Aegis</option>
              <option value="You">From you</option>
            </select>
            <select value={kind} onChange={(e) => setKind(e.target.value as Kind)} className="rounded-sm border border-hairline px-3 py-2 text-sm bg-background">
              <option value="all">All types</option>
              <option value="report">Reports</option>
              <option value="evidence">Evidence</option>
              <option value="legal">Legal</option>
            </select>
          </div>
        </div>
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-widest text-muted-foreground">
            <tr className="hairline-b border-b">
              <th className="text-left px-6 py-4 font-normal">Name</th>
              <th className="text-left px-6 py-4 font-normal hidden md:table-cell">Type</th>
              <th className="text-left px-6 py-4 font-normal hidden md:table-cell">Source</th>
              <th className="text-left px-6 py-4 font-normal hidden md:table-cell">Size</th>
              <th className="text-left px-6 py-4 font-normal">Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr key={f.n} className="hairline-b border-b last:border-b-0 hover:bg-secondary/60">
                <td className="px-6 py-4 flex items-center gap-3">
                  <FileText className="h-4 w-4 text-gold" />
                  <span className="text-navy">{f.n}</span>
                </td>
                <td className="px-6 py-4 hidden md:table-cell">
                  <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm bg-secondary text-navy">{f.kind}</span>
                </td>
                <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">{f.from}</td>
                <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">{f.s}</td>
                <td className="px-6 py-4 text-muted-foreground">{f.d}</td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex gap-2">
                    <button className="text-navy hover:text-gold" aria-label="Download"><Download className="h-4 w-4" /></button>
                    <button className="text-navy/60 hover:text-destructive" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {files.length === 0 && (
              <tr><td colSpan={6} className="px-6 py-10 text-center text-muted-foreground text-sm">No files match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
