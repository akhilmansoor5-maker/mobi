export function Eyebrow({
  children,
  on = "linen",
  center = false,
}: {
  children: React.ReactNode;
  on?: "linen" | "photo" | "sage";
  center?: boolean;
}) {
  const color = on === "linen" ? "text-sage" : "text-linen";

  return (
    <div className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-10 shrink-0 bg-gold" aria-hidden="true" />
      <p className={`text-[0.68rem] font-medium uppercase tracking-[0.28em] ${color}`}>{children}</p>
      {center ? <span className="h-px w-10 shrink-0 bg-gold" aria-hidden="true" /> : null}
    </div>
  );
}
