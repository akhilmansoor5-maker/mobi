/** Small marker for an item Moby has not supplied yet. */
export function PendingTag({ children = "To be confirmed", light = false }: { children?: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-dashed px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${
        light ? "border-linen/50 text-linen/80" : "border-gold/70 text-plum/60"
      }`}
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Designed placeholder block: keeps the layout whole while content is outstanding. */
export function PendingPanel({
  title,
  text,
  light = false,
  className = "",
}: {
  title: string;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[1.25rem] border border-dashed px-5 py-5 ${
        light ? "border-linen/40 bg-linen/[0.06]" : "border-sage/35 bg-sage/[0.05]"
      } ${className}`}
    >
      <PendingTag light={light}>{title}</PendingTag>
      {text ? (
        <p className={`mt-3 text-[0.95rem] leading-relaxed ${light ? "text-linen/80" : "text-plum/70"}`}>{text}</p>
      ) : null}
    </div>
  );
}
