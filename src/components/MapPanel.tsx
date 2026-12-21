import { ArrowUpRight, MapPin } from "lucide-react";
import { PendingTag } from "@/components/Pending";

/**
 * Branch address + map. Renders a real Google Maps embed only when one is supplied;
 * otherwise a designed placeholder, never a guessed pin.
 */
export function MapPanel({
  name,
  place,
  address,
  mapUrl,
  mapEmbed,
  hours,
  tone = "sage",
}: {
  name: string;
  place: string;
  address: string;
  mapUrl: string;
  mapEmbed: string;
  hours?: string;
  tone?: "sage" | "rose";
}) {
  const ground = tone === "sage" ? "bg-sage/[0.08] border-sage/25" : "bg-rose/[0.08] border-rose/25";

  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-[1.75rem] border ${ground}`}>
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {mapEmbed ? (
          <iframe
            src={mapEmbed}
            title={`Map to ${name}`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_30%,rgba(198,164,106,0.18),transparent_55%),repeating-linear-gradient(0deg,rgba(70,96,76,0.07)_0,rgba(70,96,76,0.07)_1px,transparent_1px,transparent_28px),repeating-linear-gradient(90deg,rgba(70,96,76,0.07)_0,rgba(70,96,76,0.07)_1px,transparent_1px,transparent_28px)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linen text-sage shadow-[0_10px_30px_-14px_rgba(74,53,64,0.5)]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <PendingTag>Map pending</PendingTag>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-6 py-6">
        <div>
          <h3 className="font-serif text-[1.55rem] leading-tight">{name}</h3>
          <p className="mt-1 text-sm text-sage">{place}</p>
        </div>
        {address ? (
          <address className="text-[0.98rem] not-italic leading-relaxed text-plum/85">{address}</address>
        ) : (
          <div>
            <PendingTag>Street address pending</PendingTag>
          </div>
        )}
        {hours ? <p className="text-sm text-plum/75">{hours}</p> : null}
        {mapUrl ? (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto inline-flex items-center gap-2 self-start border-b border-gold pb-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sage"
          >
            Open in Maps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
