"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery as defaultGallery, type GalleryCategory, type GalleryItem } from "@/lib/media";

const allFilters = ["All", "Retreat", "Motherhood", "Spaces", "Moments"] as const;
type Filter = (typeof allFilters)[number];

const aspects = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[5/4]", "aspect-[3/5]"];

export function GalleryGrid({ items: source = defaultGallery }: { items?: readonly GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const filters = allFilters.filter(
    (item) => item === "All" || source.some((photo) => photo.category === item),
  );
  const items =
    filter === "All" ? [...source] : source.filter((item) => item.category === (filter as GalleryCategory));
  const current = active === null ? null : items[active];

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((index) => (index === null ? index : (index + 1) % items.length));
      if (event.key === "ArrowLeft") {
        setActive((index) => (index === null ? index : (index - 1 + items.length) % items.length));
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, items.length]);

  return (
    <div>
      {source.length > 0 ? (
      <div className="flex flex-wrap gap-x-6 gap-y-3" role="toolbar" aria-label="Gallery categories">
        {filters.map((item) => {
          const selected = filter === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(item);
                setActive(null);
              }}
              className={`border-b pb-1 text-[0.72rem] uppercase tracking-[0.2em] transition-colors ${
                selected ? "border-gold text-sage" : "border-transparent text-plum/70 hover:text-plum"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      ) : null}

      {source.length === 0 ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {allFilters.slice(1).map((item) => (
            <div key={item} className="flex aspect-[3/4] items-end rounded-2xl border border-sage/25 p-5">
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-sage">{item}</p>
            </div>
          ))}
        </div>
      ) : null}

      {source.length > 0 ? <div className="masonry mt-10">
        {items.map((item, index) => (
          <figure key={`${item.src}-${item.category}`} className="group">
            <button
              type="button"
              onClick={() => setActive(index)}
              className="block w-full text-left"
              aria-label={`Open photograph: ${item.alt}`}
            >
              <div className={`relative overflow-hidden rounded-xl ${aspects[index % aspects.length]}`}>
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="text-[0.68rem] uppercase tracking-[0.18em] text-plum/80">
                {item.caption}
              </span>
              <span className="text-[0.68rem] uppercase tracking-[0.18em] text-sage">{item.category}</span>
            </figcaption>
          </figure>
        ))}
      </div> : null}

      {current ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/92 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setActive(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/5] w-full sm:aspect-[16/10]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm text-linen">{current.caption}</p>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute -top-2 right-0 inline-flex h-11 w-11 items-center justify-center text-linen md:-right-12"
              aria-label="Close photograph"
            >
              <X aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActive((index) => (index === null ? index : (index - 1 + items.length) % items.length))}
              className="absolute left-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-linen md:-left-14"
              aria-label="Previous photograph"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActive((index) => (index === null ? index : (index + 1) % items.length))}
              className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-linen md:-right-14"
              aria-label="Next photograph"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
