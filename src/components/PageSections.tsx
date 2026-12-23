import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { Head, Ledger, Split } from "@/components/Sections";
import { films, media, type GalleryItem } from "@/lib/media";
import { addresses, site, values, whatsappLink } from "@/lib/site";

/** Brand story, care philosophy, mother and baby wellness, and approach. */
export function StorySections({ house }: { house: "hills" | "hub" }) {
  const hills = house === "hills";

  return (
    <>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Brand story</Eyebrow>
              <h2 className="display mt-5">Women who came together to care for women.</h2>
              <div className="arch group relative mt-10 aspect-[3/4] max-w-sm overflow-hidden">
                <Image
                  src={media.twoWomen.src}
                  alt={media.twoWomen.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="drift object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-8 font-serif text-[clamp(1.45rem,2.3vw,2rem)] leading-[1.45]">
              <p>
                The founders were friends in Malabar who simply loved being together. There was chai, there was
                laughter, and there was always something to talk about.
              </p>
              <p className="text-rose">
                They weren’t trying to build anything. Then an idea arrived in an ordinary conversation: a business
                built around the care new mothers once received at home.
              </p>
              <p>
                They had seen it in their sisters, their neighbours, and sometimes in their own lives. In Malabar, they
                dared to begin, and they did it together.
              </p>
              <p>
                {hills
                  ? "The first home of that care was Moby Perinatal Hub in Manjeri. The Hills is the next chapter."
                  : "In Manjeri, Moby Perinatal Hub opened its doors. One mother told her sister, and trust travelled from one conversation to the next."}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sage text-linen">
        <div className="wrap">
          <Head
            light
            eyebrow="Care philosophy"
            title="Four things we hold to."
            lede="When a baby is born, a mother is born too. The world gathers for the baby. Moby gathers for her."
          />
          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => (
              <li key={item.name} className="border-t border-gold/60 pt-6">
                <Reveal delay={index * 0.06}>
                  <h3 className="text-[2.4rem]">{item.name}</h3>
                  <p className="mt-3 text-linen/85">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-12 md:pt-20">
        <Split eyebrow="Mother and baby wellness" title="Both of them, looked after together." photo={media.finger}>
          <p>A newborn needs someone close. So does the woman who has just become a mother.</p>
          <p>
            Care at Moby keeps both in view: time for her to rest and recover, and company while she and her baby learn
            each other.
          </p>
        </Split>
      </div>

      <section className="section">
        <div className="wrap">
          <Head eyebrow="Our approach" title="How the days are held." />
          <Ledger
            items={[
              { name: "We listen first", text: "Where she is, what she hopes for, and who is at home with her." },
              { name: "We shape the care", text: "What it includes is set out with her, for the mother it is for." },
              { name: "We stay close", text: "Warm, assured, and never rushed." },
              { name: "We let her rise", text: "She goes home rested, with company still beside her." },
            ]}
          />
        </div>
      </section>
    </>
  );
}

export function GallerySections({ items }: { items?: readonly GalleryItem[] }) {
  return (
    <>
      <section className="section">
        <div className="wrap">
          <Head eyebrow="Photo gallery" title="Held, and holding." lede="The small hours of early motherhood." />
          <div className="mt-12">
            <GalleryGrid items={items} />
          </div>
        </div>
      </section>

      <section className="section bg-sage text-linen">
        <div className="wrap">
          <Head light eyebrow="Video gallery" title="Moments in motion." />
          {films.length ? (
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {films.map((film) => (
                <li key={film.src}>
                  <video src={film.src} poster={film.poster} controls preload="metadata" className="w-full rounded-lg">
                    <track kind="captions" />
                  </video>
                  <p className="mt-3">{film.title}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10">
              <p className="lede max-w-md text-linen/85">See more from Moby on Instagram.</p>
              {site.instagram ? (
                <div className="mt-8">
                  <Button href={site.instagram} variant="linen">
                    Visit Instagram
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/** Contact information, address and map, call and WhatsApp, and the enquiry form. */
export function ContactSections({ house }: { house: "hills" | "hub" | "parent" }) {
  const brand = house === "hills" ? site.name : house === "hub" ? site.hubName : "Moby";
  const wa = whatsappLink(`Hello, ${brand}. I would like to know more.`);
  const places = [
    { key: "hills", name: site.name, address: addresses.hills, fallback: site.positioning },
    { key: "hub", name: site.hubName, address: addresses.hub, fallback: site.hubPlace },
  ].filter((place) => house === "parent" || place.key === house);

  const channels = [
    site.phone ? { label: "Call", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` } : null,
    wa ? { label: "WhatsApp", value: "Start a chat", href: wa } : null,
    site.email ? { label: "Email", value: site.email, href: `mailto:${site.email}` } : null,
    site.instagram ? { label: "Instagram", value: "Message Moby", href: site.instagram } : null,
  ].filter((item) => item !== null);

  return (
    <>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Contact information</Eyebrow>
            <h2 className="display mt-5">Reach us your way.</h2>
            <p className="lede mt-6 text-plum/80">
              Whether you are preparing to welcome your little one or simply want to know more, we would love to hear
              from you.
            </p>
            <ul className="mt-10 border-t border-plum/20">
              {channels.map((item) => (
                <li key={item.label} className="border-b border-plum/20">
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-6 py-5 transition-colors hover:text-sage"
                  >
                    <span className="label">{item.label}</span>
                    <span className="font-serif text-[1.5rem]">{item.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div id="enquiry" className="rounded-t-[10rem] rounded-b-lg border border-gold/60 bg-white/30 px-6 pb-10 pt-16 md:px-12">
              <h2 className="text-center text-[2.4rem]">Write to us</h2>
              <p className="mx-auto mt-3 max-w-sm text-center text-plum/75">
                Share a little about yourself. We will take the conversation from there.
              </p>
              <div className="mt-10">
                <ContactForm brand={brand} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sage text-linen">
        <div className="wrap">
          <Head light eyebrow="Address and map" title="Find us." />
          <ul className={`mt-12 grid gap-8 ${places.length > 1 ? "md:grid-cols-2" : ""}`}>
            {places.map((place) => (
              <li key={place.key} className="border-t border-gold/60 pt-7">
                <h3 className="text-[2rem]">{place.name}</h3>
                <p className="mt-3 text-linen/85">{place.address || place.fallback}</p>
                {place.address || place.key === "hub" ? (
                  <div className="mt-7">
                    <Button
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${place.name} ${place.address || site.hubPlace}`,
                      )}`}
                      variant="lineLight"
                    >
                      Open in Google Maps
                    </Button>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
