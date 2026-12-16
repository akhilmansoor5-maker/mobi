# Website QA report

Implementation update: 16–17 Dec 2026. Canonical host in the build: `https://mobyhub.in`.

`npx tsc --noEmit` passes. `npx next build` completes as a static export of **24 routes** (includes `/the-hills/our-team`).

## 17 Dec navigation and parent-home pass

- Header height: 72px phone / **90px** from tablet. Nav links use larger, semibold type for contrast.
- Logo: full approved stacked PNG (no bottom crop). `crop` is no longer applied in header or footer.
- Parent home flow: Hero (tagline + one Enquire CTA) → experience chooser (Hills + Hub side by side) → About Moby → placeholder testimonials → rose Enquire CTA → footer. “Four Things We Keep” removed from parent.
- Hills nav: **Moby → Home → Our Story → Retreat Experience → Experiences → Our Team → Gallery → Contact**. Perinatal Hub removed from Hills header.
- Hub nav: **Moby → Home → Care → Facilities → Care Team → Gallery → Contact**. The Hills removed from Hub header.
- New page: `/the-hills/our-team` (pending profiles; no invented names).
- Retreat: gem cards with photo overlays; CSS dimensional floor climb; suite cards with image overlays. No durations/prices.
- Experiences: unified number size/contrast across MoChef, Atmosphere, Fresh Fabrics, Welcome Team.
- Our Story: stronger “Who gathers around the mother?” band; Four Generations grid; friends photograph; Moby Parenting + The Hills — The Next Chapter editorial panels.

---

Earlier redesign review: 11 Dec 2026. Local preview: `http://localhost:3000`.

Checked in the browser at 1440px, 1024px, 768px, and 390px after the visual redesign.

## What changed

- The header is compact: 56px on a phone, 64px from tablet width. The approved stacked logo is cropped to the arch and figure, so the mark is larger without the wordmark repeating beside it. The artwork is not redrawn.
- The Hills and the Hub both show Moby and the other brand in the header from tablet width, and under “Elsewhere at Moby” in the phone and laptop menu. Footers repeat those two routes. A visitor is not held inside one brand.
- Below 1280px the page links move into the menu, because the full Hills bar does not fit on one line at laptop width. Moby and the other brand stay visible on the bar from 768px.
- Heroes are shorter and centred: eyebrow, tagline, heading, and actions.
- The footer is Warm Linen with a Soft Gold rule, so a Forest Sage invitation no longer runs into a sage footer. The home link is omitted from the footer list because the logo already returns there.
- Parent home: dominant Forest Sage block for The Hills, a smaller gold-edged block for the Hub, numbered value cards joined by arrows, and the promise centred on Moby Rose.
- The Hills home: “When a baby is born, a mother is born too.” is the lead statement. Values use the same numbered progression. The Gem Collection heading stays on one line at desktop width, with four cards in a row and a separate ground for each stay. The closing line sits in a rounded sage panel, separated from the footer by linen.
- Our Story: four generational beats in an alternating column, the question centred in Moby Rose, the friends photograph given a full band, and the Hub and the next chapter as two unequal panels in rose and plum rather than matching boxes.
- The Retreat: gem cards, four floor cards stepped upward as a climb, and two suite panels that lift on hover. No stay length, price, or amenity is shown.
- Experiences: MoChef on Forest Sage, Atmosphere on Warm Linen with Soft Gold, Fresh Fabrics on Moby Rose, and The Welcome Team on Deep Rose-Plum. No department illustration was invented.
- Galleries use three columns on desktop, consistent captions, and colour fields marked “Photography to come” only when a row would otherwise be short. The Hills gallery has three approved close-detail frames, so no empty field is shown there.
- Hub home, Care, Facilities, Care team, and Gallery now use the areas named in the Hub scope, without treatments, room counts, names, or qualifications. Contact pages keep the same form and its validation, under a centred hero.
- Cards lift slightly, images ease in on hover, and sections fade up on scroll. `prefers-reduced-motion` turns the lift and drift off. Fraunces is set upright.

## Checked

- Every public route returned 200 after the redesign, including the old Hills addresses, which still continue to the new paths.
- The sitemap lists the parent, six Hills URLs, and six Hub URLs. It does not list the second branch.
- No sideways overflow at 390, 768, 1024, or 1440 on the pages measured. `scrollWidth` sits about 10px under the viewport because of the scrollbar.
- The phone menu opens over the page. It previously collapsed to the height of the header, because the blurred bar made the header the containing block for the fixed panel. The blur was removed.
- An empty Hills enquiry still shows the existing validation messages: name, phone, email, and message.
- The gallery lightbox opens, and closes from its own control.
- The unpublished second branch is still absent from navigation and from the sitemap.

## Still dependent on Moby

- Property photographs, the hero film, and photographs of the Manjeri house.
- Logo masters: horizontal lockup, all-gold stacked mark, square favicon. The Hills header still uses `logo-gold.png`, whose figure prints linen rather than Soft Gold.
- Phone, email, and WhatsApp. Until one is set, the enquiry form can only prepare the note.
- Stay lengths and prices, opening year, founder names, team qualifications, testimonials, maps, Malayalam copy, and department illustrations.
- Instagram was reviewed and not used. The graphic posts use a retired palette, and the remaining posts are a named family’s announcement. See `ASSET-INVENTORY.md`.

## Still true from the earlier audit

- Photographs in use are licensed stand-ins of mothers and babies, or of landscape. They are not presented as rooms of The Hills or of the Hub.
- Compatibility routes refresh to the Hills paths, because a static export cannot send a 301.
- Gayathri is loaded and unused until Malayalam copy is supplied.
- Linen text on Moby Rose is about 3:1. Rose is used for large centred lines, not for small supporting text.
