import type { ReactNode } from "react";

type Aspect = "portrait" | "square" | "landscape" | "wide";

const aspectMap: Record<Aspect, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

/**
 * Standardized photo treatment used across the site.
 * - Consistent rounded corner, elevation, hairline ring
 * - Uniform tone-controlled scrim from navy → transparent
 * - Optional eyebrow / caption slot rendered on top of the scrim
 * - Handles lazy loading, async decoding, and proper alt semantics
 */
export function PhotoFrame({
  src,
  alt,
  eyebrow,
  caption,
  aspect = "portrait",
  elevation = "elevated",
  priority = false,
  width = 1600,
  height = 2000,
  className = "",
  scrim = "medium",
  children,
}: {
  src: string;
  alt: string;
  eyebrow?: string;
  caption?: ReactNode;
  aspect?: Aspect;
  elevation?: "soft" | "elevated" | "flat";
  priority?: boolean;
  width?: number;
  height?: number;
  className?: string;
  scrim?: "none" | "light" | "medium" | "heavy";
  children?: ReactNode;
}) {
  const shadow =
    elevation === "elevated"
      ? "shadow-elevated"
      : elevation === "soft"
      ? "shadow-soft"
      : "";

  const scrimClass =
    scrim === "none"
      ? ""
      : scrim === "light"
      ? "bg-gradient-to-t from-navy/40 via-navy/0 to-transparent"
      : scrim === "heavy"
      ? "bg-gradient-to-t from-navy-900/95 via-navy/40 to-transparent"
      : "bg-gradient-to-t from-navy/75 via-navy/10 to-transparent";

  return (
    <figure
      className={`group relative overflow-hidden rounded-sm ring-1 ring-hairline ${aspectMap[aspect]} ${shadow} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // @ts-expect-error fetchpriority is a valid HTML attribute
        fetchpriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
      />
      {scrim !== "none" && (
        <div aria-hidden className={`absolute inset-0 ${scrimClass}`} />
      )}
      {(eyebrow || caption) && (
        <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-bone">
          {eyebrow && (
            <div className="text-[11px] tracking-widest uppercase text-gold">
              {eyebrow}
            </div>
          )}
          {caption && (
            <div className="mt-1.5 font-serif text-lg md:text-xl leading-tight">
              {caption}
            </div>
          )}
        </figcaption>
      )}
      {children}
    </figure>
  );
}
