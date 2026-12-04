import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 pt-28 text-center">
      <Eyebrow>A quiet wrong turn</Eyebrow>
      <h1 className="mt-6 max-w-3xl text-[clamp(2.8rem,6vw,5rem)]">This path doesn’t lead anywhere.</h1>
      <p className="mt-6 max-w-md text-plum-soft">
        The page you were hoping for has moved, or it was never on this map.
      </p>
      <div className="mt-10">
        <Button href="/">Return home</Button>
      </div>
    </div>
  );
}
