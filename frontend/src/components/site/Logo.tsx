export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`grid h-10 w-9 place-items-center rounded-sm ${
          light ? "bg-gold text-navy" : "bg-navy text-gold"
        }`}
        aria-hidden
      >
        <span className="font-serif text-lg leading-none">A</span>
      </div>
      <div className="leading-tight">
        <div
          className={`font-serif text-lg tracking-wide ${
            light ? "text-bone" : "text-navy"
          }`}
        >
          AEGIS
        </div>
        <div
          className={`text-[9px] font-medium tracking-[0.28em] uppercase ${
            light ? "text-gold-soft" : "text-muted-foreground"
          }`}
        >
          Financial Recovery
        </div>
      </div>
    </div>
  );
}
