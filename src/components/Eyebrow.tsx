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
    <p className={`label flex items-center gap-3 ${center ? "justify-center" : ""} ${color}`}>
      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}
