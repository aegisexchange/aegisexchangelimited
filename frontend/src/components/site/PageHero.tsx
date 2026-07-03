import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="relative bg-navy text-bone overflow-hidden">
      {/* dot-grid texture instead of gradient */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.78 0.13 78) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      {/* vertical gold rule */}
      <div aria-hidden className="absolute left-8 top-0 bottom-0 hidden md:block w-px bg-gold/25" />

      <div className="relative z-10 container-page py-24 md:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-gold"
          >
            <span className="inline-block h-px w-8 bg-gold" />
            {eyebrow}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02]"
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 max-w-2xl text-lg text-bone/75 leading-relaxed"
            >
              {intro}
            </motion.p>
          )}
        </div>
      </div>

      {/* bottom hairline */}
      <div className="relative z-10 h-px w-full bg-bone/10" />
    </section>
  );
}
