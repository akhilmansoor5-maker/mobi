# Project audit

Audit date: 9 Dec 2026. Compared the current Next.js app with every file in `DOCS` and with the 9 Dec draft review. No application code was changed for this audit.

Live draft reviewed by the client document: `https://akhilmansoor5-maker.github.io/mobi/` as of the 8 Dec 2026 commit. Local `main` matches that push (`ad9af74`).

## Stack

- Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide.
- Static export (`output: "export"`) with `basePath` `/mobi` when `NEXT_PUBLIC_BASE_PATH` is set.
- GitHub Actions workflow `.github/workflows/pages.yml` deploys the `out` folder.
- Fonts: Poppins for headings, DM Sans for body and navigation. Loaded with `next/font`.
- Contact: `src/lib/site.ts` is the only config file. Phone, email, WhatsApp and Instagram are empty strings. The form copies a note, or opens WhatsApp / mail when those fields are filled. It does not pretend to send.
- SEO: `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, Open Graph image, Organization JSON-LD. Default canonical host is `https://thehillsbymoby.com`.
- `html lang="en"`. Theme colour `#E8DACB`.

## What is already completed

- Six routes with shared header, footer, skip link and page titles.
- Brand hexes for rose, sage, linen, gold and deep rose-plum are the real palette, not a generic pink theme.
- The founding story is on Our Story and is still recognisable: village, friends, chai, husbands’ suggestion, 2021 Manjeri hub, next chapter, closing lines.
- Hospitality tone is mostly in place. Buttons say Plan Your Stay in the header. The word “patient” is not used.
- Gallery has categories, masonry and a keyboard-accessible lightbox.
- Contact fields match the original brief: name, phone, email, optional due date, message.
- Reduced motion is respected in the statement and page transition.
- Empty contact details stay hidden in the footer instead of fake numbers.
- The 8 Dec chat requests that are done: shorter header, gold logo file on a sage bar, Poppins headings, Manjeri labels, less home copy, rose closing band instead of a thin outlined box, shorter footer, story and retreat heroes with type on the image, experiences no longer a tall left-right stack.

## What needs correction

- **Logo files.** Header and footer use `logo-gold.png`. On Forest Sage the figure is linen, not gold. The brand book’s sage version is entirely Soft Gold. On the linen mobile menu the same file loses the figure. Favicon and Apple icon still use `logo-sage.png`, which the review rejects. There is no horizontal lockup, so “THE HILLS BY” is unreadably small. The review measured the mark at about 50–66 px tall; the header is now 64 px with a logo about 50 px tall.
- **Mobile close control.** The 9 Dec screenshot shows no visible X on the linen menu. Current code draws a linen X on the sage bar (`Navigation.tsx`). Retest at 390 px before calling it fixed. If the icon still fails, it must be Forest Sage on linen or clearly on the sage bar.
- **Typography.** Poppins is off-brand. Fraunces Italic is not loaded. The CSS variable is still named `--font-serif` while it points at Poppins.
- **Domain.** Canonical, sitemap, robots, Open Graph and JSON-LD default to `thehillsbymoby.com`. The review and scope say `mobyhub.in`.
- **Place names.** The live copy says the founders were in Manjeri and the retreat is in Manjeri. The brand book says Malabar for the founders and Manjeri for the Hub, and positions The Hills as a hilltop retreat. The word “hilltop” does not appear.
- **Promise.** Footer says “Care for her, so she can care.” The book says “She is cared for, so she can care.”
- **Public placeholder lines**, called out by the review:
  - The Retreat: “Rooms and the details of a stay are shared in conversation…”
  - Gallery: “The Hills’ own photographs will take their place here.”
  - Contact: “When our WhatsApp line is connected…”
- **Colour extras.** `#9C4058`, `#8E384E`, `#6A5360`, `#DDD0C0`, `#2A2420`. Moby Rose `#C25E78` is barely used. Soft Gold is mostly hairlines. Theme colour does not match the sage header. Form underlines are gold on linen (about 1.72:1).
- **Enquiry.** With no WhatsApp number, submit does not reach Moby.
- **Images.** Full-size stock. Loader query string does not resize on GitHub Pages.
- **Structured data** is a generic Organization with no address or geo. Correct only after the address is real. Do not invent it.
- **Date field** uses the browser’s date control. The review asks for an expected month.
- **Repo root** still has logo PNGs and the WhatsApp colour JPEG beside `DOCS` copies. Harmless, but the review asked to tidy them. Do not delete until asked.

## What needs redesigning

- Home pillars (Rest, Heal, Connect, Belong) feel like a cramped row and are the wrong content set. Replace after the values decision.
- The retreat band under those pillars is a separate full-bleed card. The 8 Dec note said the two sections do not belong together. They should become one quieter sequence: values, then one hill image.
- The statement section can stay. Only the italic face should change to Fraunces.
- Closing bands are rose and the footer is sage, which fixes the “same colour as the footer” note on Our Story. The label is still “Get in Touch” in `ClosingInvite`, not “Plan your stay”.
- Our Story is tighter than the first draft but still uses the wrong geography, a stock supporting photo, and no Fraunces quote style.
- The Retreat hero is type-on-image, which was requested, but it still does not say hilltop, prasavaraksha, stays or floors. The six photo cards are philosophy, not the building.
- Experiences is a mosaic now, not a classic zigzag, but the content is still the five abstract themes. The review wants the four departments.
- Contact is a photo with a linen form. It still cannot complete an enquiry and has no map.

## What still has to be built

Not present anywhere in `src`:

- Gem Collection (Pearl, Rose Quartz, Emerald, Diamond).
- Floor names (Garden, Grove, Midstream, Sky).
- MoChef, Atmosphere, Fresh Fabrics, The Welcome Team.
- Audience cards for mother, husband, and her mother or mother-in-law.
- Tagline and descriptor in the hero and footer.
- Malayalam line.
- Manjeri branch page, location selector, maps, team, testimonials, video gallery.
- Working WhatsApp hand-off.
- Approved logo SVGs and favicon.
- LodgingBusiness schema, after facts exist.

## What is missing

See `MEDIA-REQUIREMENTS.md` and `PENDING-CLIENT-DECISIONS.md`. Short version: real photos, the hero film, uniform pictures, logo SVGs, gem and department icons, contact details, address, confirmed stay lengths, and the price poster mentioned in the review.

## Working behaviour to preserve

- Static export and the Pages workflow.
- `src/lib/site.ts` as the only place for phone, email, WhatsApp and Instagram.
- Form validation and the honest fallback when a number is missing. Change the public wording; do not fake a sent message.
- Skip link, focus states, gallery keyboard controls, reduced motion.
- No founder names, fake reviews, fake prices, or “first in Kerala” claims.
- Routes that already rank in the sitemap should keep redirects if they are renamed (`/the-retreat`, `/experiences`).
