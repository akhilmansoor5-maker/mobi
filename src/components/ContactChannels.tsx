import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { PendingTag } from "@/components/Pending";
import { site, whatsappLink } from "@/lib/site";

/**
 * Call, WhatsApp, email and Instagram tiles. A channel without a confirmed value
 * shows as pending and is not a link.
 */
export function ContactChannels({
  phone = site.phone,
  whatsapp = site.whatsapp,
  email = site.email,
  message = "Hello, Moby. I would like to know more.",
  compact = false,
}: {
  phone?: string;
  whatsapp?: string;
  email?: string;
  message?: string;
  compact?: boolean;
}) {
  const wa = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
    : whatsappLink(message);

  const channels = [
    {
      label: "Call",
      value: phone,
      href: phone ? `tel:${phone.replace(/\s/g, "")}` : "",
      icon: Phone,
      pending: "Pending",
    },
    {
      label: "WhatsApp",
      value: wa ? "Chat on WhatsApp" : "",
      href: wa,
      icon: MessageCircle,
      pending: "Pending",
    },
    {
      label: "Email",
      value: email,
      href: email ? `mailto:${email}` : "",
      icon: Mail,
      pending: "Pending",
    },
    {
      label: "Instagram",
      value: site.instagram ? "@mobyperinatalhub" : "",
      href: site.instagram,
      icon: Instagram,
      pending: "Pending",
    },
  ];

  return (
    <ul className={`grid grid-cols-2 gap-3 ${compact ? "" : "lg:grid-cols-4"}`}>
      {channels.map((channel) => {
        const Icon = channel.icon;
        const body = (
          <>
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                channel.href ? "bg-sage text-linen" : "bg-sage/10 text-sage/60"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="mt-4 block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">
              {channel.label}
            </span>
            {channel.href ? (
              <span className="mt-1 block break-words text-[0.98rem] text-plum">{channel.value}</span>
            ) : (
              <span className="mt-2 block">
                <PendingTag>{channel.pending}</PendingTag>
              </span>
            )}
          </>
        );

        return (
          <li key={channel.label}>
            {channel.href ? (
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="lift block h-full rounded-[1.5rem] border border-sage/25 bg-linen px-5 py-6 hover:border-gold"
              >
                {body}
              </a>
            ) : (
              <div className="h-full rounded-[1.5rem] border border-dashed border-sage/30 bg-sage/[0.04] px-5 py-6">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
