import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { Navigation } from "@/components/Navigation";
import { parentNav } from "@/lib/site";

export default function NotFound() {
  return (
    <>
    <Navigation
      variant="parent"
      homeHref="/"
      items={parentNav}
      wordmark="Moby"
      cta={{ href: "/the-hills/contact", label: "Plan your stay" }}
    />
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 text-center">
      <Eyebrow center>A quiet wrong turn</Eyebrow>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.8rem,6vw,5rem)]">This path doesn’t lead anywhere.</h1>
      <p className="mt-6 max-w-md text-plum">
        The page you were hoping for has moved, or it was never on this map.
      </p>
      <div className="mt-10">
        <Button href="/">Return home</Button>
      </div>
    </div>
    </>
  );
}
