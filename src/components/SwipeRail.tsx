import { Children, isValidElement } from "react";

/**
 * Mobile-first horizontal snap rail. Stacks become a swipeable row below the breakpoint.
 * Desktop keeps the normal grid passed as `desktop`.
 */
export function SwipeRail({
  children,
  desktop,
  until = "md",
  className = "",
  hint,
}: {
  children: React.ReactNode;
  desktop?: React.ReactNode;
  /** Hide the rail from this breakpoint up (show `desktop` instead). */
  until?: "md" | "lg";
  className?: string;
  hint?: string;
}) {
  const slides = Children.toArray(children).filter(isValidElement);
  const mobileOnly = until === "lg" ? "lg:hidden" : "md:hidden";
  const desktopOnly = until === "lg" ? "hidden lg:block" : "hidden md:block";

  return (
    <>
      <div className={mobileOnly}>
        <div
          className={`-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-[82%] max-w-[22rem] shrink-0 snap-center">
              {slide}
            </div>
          ))}
        </div>
        {hint ? (
          <p className="mt-3 text-center text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sage/70">
            {hint}
          </p>
        ) : null}
      </div>
      {desktop ? <div className={desktopOnly}>{desktop}</div> : null}
    </>
  );
}
