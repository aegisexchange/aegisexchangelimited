import type { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  intro,
  children,
  center,
  dark,
  className = "",
}: {
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`${dark ? "bg-navy text-bone" : ""} py-20 md:py-28 ${className}`}
    >
      <div className="container-page">
        {(eyebrow || title || intro) && (
          <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            {title && (
              <h2
                className={`mt-4 text-4xl md:text-5xl leading-[1.05] ${
                  dark ? "text-bone" : "text-navy"
                }`}
              >
                {title}
              </h2>
            )}
            {intro && (
              <p
                className={`mt-5 text-base md:text-lg leading-relaxed ${
                  dark ? "text-bone/70" : "text-muted-foreground"
                }`}
              >
                {intro}
              </p>
            )}
          </div>
        )}
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}
