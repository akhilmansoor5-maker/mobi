export function Eyebrow({
  children,
  on = "linen",
}: {
  children: React.ReactNode;
  on?: "linen" | "photo" | "sage";
}) {
  const color = on === "linen" ? "text-sage" : "text-linen";

  return (
    <div className="flex items-center gap-4">
      <span className="h-px w-10 shrink-0 bg-gold" aria-hidden="true" />
      <p className={`text-[0.7rem] font-medium uppercase tracking-[0.28em] ${color}`}>
        {children}
      </p>
    </div>
  );
}
