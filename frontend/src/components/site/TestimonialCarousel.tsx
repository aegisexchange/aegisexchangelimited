import { useState } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";

export type Testimonial = { quote: string; name: string; role: string; recovered: string };

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const t = items[i];
  return (
    <div className="grid lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-8">
        <Quote className="h-10 w-10 text-gold" />
        <blockquote className="mt-6 font-serif text-3xl md:text-4xl leading-snug text-navy min-h-[220px]">
          "{t.quote}"
        </blockquote>
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-full bg-navy text-gold grid place-items-center font-serif">
              {t.name[0]}
            </div>
            <div>
              <div className="text-sm text-navy font-medium">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setI((i - 1 + items.length) % items.length)} className="h-10 w-10 grid place-items-center rounded-full border border-hairline hover:border-navy text-navy" aria-label="Previous">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => setI((i + 1) % items.length)} className="h-10 w-10 grid place-items-center rounded-full border border-hairline hover:border-navy text-navy" aria-label="Next">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 rounded-sm bg-navy text-bone p-8">
        <div className="text-xs uppercase tracking-widest text-gold">Recovered</div>
        <div className="mt-3 font-serif text-5xl text-gold">{t.recovered}</div>
        <div className="mt-8 flex gap-1.5">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1 rounded-full transition-all ${idx === i ? "w-10 bg-gold" : "w-6 bg-bone/20"}`}
              aria-label={`Testimonial ${idx + 1}`}
            />
          ))}
        </div>
        <div className="mt-6 text-sm text-bone/70">Verified client outcome. Names anonymised on request.</div>
      </div>
    </div>
  );
}
