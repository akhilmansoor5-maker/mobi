import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Begin a conversation with The Hills by Moby. Enquire about a stay at our postnatal retreat in Malabar, Kerala.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink("Hello, The Hills by Moby. I would like to know more.");

  return (
    <section className="px-6 pb-24 pt-32 md:px-12 md:pt-40 lg:px-20">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.8rem,5.5vw,5rem)]">Let’s begin a conversation.</h1>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed">
            Whether you’re preparing to welcome your little one or simply want to know more about Moby, we’d love to
            hear from you.
          </p>

          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={media.forestBed.src}
              alt={media.forestBed.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-3 text-sm leading-relaxed">
            <p>{site.location}</p>
            {site.phone ? (
              <p>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="border-b border-gold">
                  {site.phone}
                </a>
              </p>
            ) : null}
            {site.email ? (
              <p>
                <a href={`mailto:${site.email}`} className="border-b border-gold">
                  {site.email}
                </a>
              </p>
            ) : null}
            {wa ? (
              <p>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="border-b border-gold">
                  Enquire on WhatsApp
                </a>
              </p>
            ) : (
              <p className="text-plum-soft">
                Phone, email and WhatsApp will appear here once they are confirmed. Until then, the note beside this
                page keeps your words together.
              </p>
            )}
          </div>
        </div>

        <div className="border border-gold/50 p-6 md:p-10 lg:col-span-6 lg:col-start-7">
          <h2 className="text-3xl">Write to us</h2>
          <p className="mt-3 text-sm leading-relaxed text-plum-soft">
            Share a little about yourself. When our WhatsApp line is connected, this note opens a conversation there.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
