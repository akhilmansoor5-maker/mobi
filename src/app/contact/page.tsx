import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Begin a conversation with The Hills by Moby. Enquire about a stay at our postnatal retreat in Manjeri, Malappuram.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink("Hello, The Hills by Moby. I would like to know more.");

  return (
    <section className="relative min-h-[70vh]">
      <Image
        src={media.motherWindow.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2a2420]/45" />
      <div className="relative z-10 mx-auto grid max-w-[1100px] gap-8 px-6 py-12 md:px-10 lg:grid-cols-12 lg:py-16">
        <div className="text-linen lg:col-span-5">
          <Eyebrow on="photo">Contact</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)]">Let’s begin a conversation.</h1>
          <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-linen/90">
            Whether you’re preparing to welcome your little one or simply want to know more about Moby, we’d love to
            hear from you.
          </p>
          <p className="mt-6 text-sm">{site.location}</p>
          {site.phone ? (
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 block text-sm underline">
              {site.phone}
            </a>
          ) : null}
          {site.email ? (
            <a href={`mailto:${site.email}`} className="mt-1 block text-sm underline">
              {site.email}
            </a>
          ) : null}
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm underline">
              Enquire on WhatsApp
            </a>
          ) : null}
        </div>
        <div className="rounded-3xl bg-linen p-6 md:p-8 lg:col-span-7">
          <h2 className="text-2xl">Write to us</h2>
          <p className="mt-2 text-sm leading-relaxed text-plum-soft">
            Share a little about yourself. When our WhatsApp line is connected, this note opens a conversation there.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
