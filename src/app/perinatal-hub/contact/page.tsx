import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: `Write to ${site.hubName} in ${site.hubPlace}.`,
  path: "/perinatal-hub/contact",
  siteName: site.hubName,
});

export default function HubContactPage() {
  const wa = whatsappLink(`Hello, ${site.hubName}. I would like to know more.`);

  return (
    <section className="px-6 py-14 md:px-12 md:py-20 lg:px-16">
      <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)]">Write to the Hub.</h1>
          <p className="mt-4 text-[1.05rem] leading-relaxed">
            A note for {site.hubName}. Share a little about yourself, and the conversation can begin from there.
          </p>
          <p className="mt-6 text-sm">{site.hubPlace}</p>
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
        <div className="lg:col-span-7">
          <ContactForm brand={site.hubName} />
        </div>
      </div>
    </section>
  );
}
