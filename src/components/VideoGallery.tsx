import { Play } from "lucide-react";
import { PendingTag } from "@/components/Pending";
import { films } from "@/lib/media";

const waiting = [
  { title: "Film 01", ground: "bg-sage" },
  { title: "Film 02", ground: "bg-plum" },
  { title: "Film 03", ground: "bg-rose" },
];

/** Approved films of Moby, or framed slots while the films are outstanding. */
export function VideoGallery() {
  if (films.length) {
    return (
      <ul className="grid gap-5 md:grid-cols-2">
        {films.map((film) => (
          <li key={film.src}>
            <video
              src={film.src}
              poster={film.poster}
              controls
              preload="metadata"
              className="aspect-video w-full rounded-[1.5rem] bg-plum object-cover"
            >
              <track kind="captions" />
            </video>
            <p className="mt-3 font-serif text-[1.2rem]">{film.title}</p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
      {waiting.map((slot) => (
        <li key={slot.title} className="w-[82%] shrink-0 snap-center md:w-auto">
          <div className={`relative flex aspect-video flex-col justify-between overflow-hidden rounded-[1.5rem] p-5 text-linen ${slot.ground}`}>
            <PendingTag light>Film to come</PendingTag>
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-linen/50 bg-linen/10">
              <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
            </span>
            <p className="font-serif text-[1.2rem] leading-tight">{slot.title}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
