# Development roadmap

No implementation until the decisions in `PENDING-CLIENT-DECISIONS.md` are approved. The order below follows the 9 Dec review, then the content the brand book already allows.

## Phase 0 — Decisions (no code)

Approve or correct:

- Malabar versus Manjeri wording.
- Poppins versus Cormorant and Fraunces.
- Hills-only site versus the 11-page hub.
- Domain.
- Stay lengths and whether prices are public.
- 2021 versus 2022.
- Button colour: sage, or a new deep rose in the brand book.
- Which home triad replaces Rest / Heal / Connect / Belong.

Design exports that unblock Phase 1: all-gold logo, horizontal lockup, linen rose-and-gold logo, square favicon. SVG preferred.

## Phase 1 — Launch blockers on the current six pages

1. Retest the mobile menu at 390 px. Close icon must be obvious. On linen, use the rose-and-gold logo. On sage, use an all-gold logo. Prefer the horizontal lockup so the full name is readable, with clear space.
2. Swap headings to Cormorant Garamond 600 if approved. Load Fraunces Italic for the tagline, the statement’s second line, and story quotes. Keep DM Sans for body, nav and buttons. Remove the `--font-serif` name or point it at Cormorant so the next change is not another surprise.
3. Set `NEXT_PUBLIC_SITE_URL` to the confirmed domain in the Pages workflow. Check canonical, sitemap, robots, Open Graph and JSON-LD.
4. Restore brand lines: Rest. Restore. Rise. / A Moby Wellness Retreat / the promise / Held in the hills. Cared for, always. / Plan your stay.
5. Delete the three public placeholder sentences. Replace them with real content or remove the block.
6. Fix theme colour to `#46604C` while the header is sage. Change form underlines to sage or deep rose-plum. Rebuild photo scrims from `#4A3540` or `#46604C`.
7. Add the WhatsApp number the day it is confirmed. Until then, do not launch the form as if it works.

## Phase 2 — Say what The Hills is

On the existing Retreat and Home routes:

- One hilltop sentence and the prasavaraksha line, in the brand book’s hospitality language.
- Gem Collection with confirmed lengths only. No prices unless approved.
- Floor strip: Garden, Grove, Midstream, Sky. No Premier Suite unless it is confirmed.
- Replace Experiences content with the four departments and their lines. Keep the page URL or redirect `/experiences`.
- Three audience cards on the home page.
- Our Story: Malabar for the friendship, Manjeri for the Hub, no invented names, no stock “home” photograph.

## Phase 3 — Media

- Remove or stop showing stock that implies the building, especially tea estates and resort bedrooms.
- Add the cut-down hero film only if the file is supplied, with a still fallback and reduced-motion support.
- Pre-export responsive WebP. Do not rely on `?w=` on GitHub Pages.
- After the property shoot, replace gallery categories with real rooms, hill, kitchen, spa, team and consented mother-and-baby frames.

## Phase 4 — Second branch, only with content

If the scope’s hub site is approved:

- Location selector on the home page.
- Manjeri page with supplied copy, gallery, hours, map and contact.
- Team page only with real profiles.
- No testimonials until consented quotes exist.
- LodgingBusiness JSON-LD with the confirmed address, phone and geo.
- `lang="en-IN"`, and `lang="ml"` on any Gayathri line.

## Phase 5 — Launch check

- 390 px and 1440 px on Home, Our Story, The Retreat, Care, Gallery, Contact, and the open menu.
- Keyboard: skip link, menu, form errors, lightbox.
- Contrast of buttons and form borders.
- One real enquiry sent to Moby’s WhatsApp.
- Sitemap and canonical host match the live domain.
- No placeholder, no stock captioned as the property, no “first” or “1000+” claim.

## Out of scope until asked

- Rewriting the gallery interaction.
- New backend or database. The form can stay a WhatsApp hand-off.
- Recolouring logo pixels by code.
- Publishing prices, doctor lists, or room counts that are not in an approved document.
