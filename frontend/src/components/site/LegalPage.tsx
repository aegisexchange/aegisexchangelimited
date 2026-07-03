import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { Link } from "@tanstack/react-router";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={<>{title}</>} intro={intro} />
      <div className="container-page py-16 grid lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3 order-2 lg:order-1">
          <div className="sticky top-28 space-y-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Last updated
            </div>
            <div className="text-navy font-serif text-lg">{updated}</div>
            <div className="hairline-b border-t" />
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              On this page
            </div>
            <nav className="space-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="block text-navy/80 hover:text-gold">
                  {s.title}
                </a>
              ))}
            </nav>
            <div className="hairline-b border-t" />
            <div className="text-xs text-muted-foreground leading-relaxed">
              Questions? <Link to="/contact" className="text-navy underline">Contact our compliance team</Link>.
            </div>
          </div>
        </aside>

        <article className="lg:col-span-9 order-1 lg:order-2 rounded-sm border border-hairline bg-card p-8 md:p-12">
          <div className="prose-legal max-w-none">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className={i === 0 ? "" : "mt-12 pt-12 border-t border-hairline"}>
                <h2 className="font-serif text-2xl md:text-3xl text-navy">
                  <span className="text-gold font-normal mr-3">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-5 text-[15px] leading-[1.8] text-navy/80 space-y-4">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
