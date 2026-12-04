import { Logo } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center pt-24" aria-live="polite">
      <Logo variant="sage" size="lg" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
