# Website sitemap

Approved on 9 Dec 2026. Three public experiences, plus the scope’s second branch held unpublished.

```text
mobyhub.in
├── /                              Parent. The Hills leads. The Hub is the quieter door.
├── /the-hills                     The Hills by Moby, its own navigation
│   ├── /our-story
│   ├── /the-retreat
│   ├── /experiences
│   ├── /gallery
│   └── /contact
├── /perinatal-hub                 Moby Perinatal Hub, Manjeri, its own navigation
│   ├── /services
│   ├── /facilities
│   ├── /team
│   ├── /gallery
│   └── /contact
└── /second-branch                 Unpublished. No name, place, copy, or photographs yet.
    ├── /services
    ├── /residential-care
    ├── /facilities
    ├── /gallery
    └── /contact
```

Existing Hills addresses stay working as compatibility pages, and point at the new Hills paths:

- `/our-story` → `/the-hills/our-story`
- `/the-retreat` → `/the-hills/the-retreat`
- `/experiences` → `/the-hills/experiences`
- `/gallery` → `/the-hills/gallery`
- `/contact` → `/the-hills/contact`

`secondBranch.published` in `src/lib/site.ts` is false. Those paths are not built, not linked, and not listed in `sitemap.xml`. The scope’s residential-care section for that branch is kept here so it is not dropped. Turn the flag on only after Moby supplies the branch name and content.

The public XML sitemap lists the parent, The Hills, and the Manjeri Hub only.

## Earlier notes

## What exists today

Live draft: `https://akhilmansoor5-maker.github.io/mobi/`

| Route | Role now |
| --- | --- |
| `/` | Home. Hero, philosophy, four pillars, retreat band, statement, closing. |
| `/our-story` | Founding narrative, 2021 Manjeri hub, next chapter. |
| `/the-retreat` | Vision and six quality cards. No stays, floors or rooms. |
| `/experiences` | Five abstract care themes. |
| `/gallery` | Filterable masonry and lightbox. Stock photos. |
| `/contact` | Enquiry form. No phone, email, WhatsApp, map or address. |
| `/sitemap.xml`, `/robots.txt` | Generated. Canonical host is `thehillsbymoby.com` unless `NEXT_PUBLIC_SITE_URL` is set. |

Global: sticky header, mobile menu, footer, skip link, page fade, Organization JSON-LD.

## Recommended information architecture

Treat **mobyhub.in** as the parent site if that domain is confirmed. The Hills leads. Manjeri stays one step away, which is what both the scope and the visual direction ask for. Until branch facts exist, ship The Hills pages only and do not publish empty Manjeri or team pages.

```text
mobyhub.in
├── /                          Home — The Hills first, Manjeri as the next clear step
├── /the-hills                 or keep /the-retreat as the Hills branch
│   ├── stays                  Gem Collection (after lengths are confirmed)
│   ├── the-hill               Floors: Garden, Grove, Midstream, Sky
│   └── care                   Four departments, not five abstract themes
├── /our-story                 Shared origin. Malabar for the friendship. Manjeri for 2021.
├── /manjeri                   Only when Moby supplies hub facts, photos, map and contact
├── /gallery                   Real photographs and, later, video
└── /contact                   One form, branch choice, WhatsApp, map when known
```

If the client wants the scope’s full 11 pages, add only after content arrives:

- `/about` can stay merged with `/our-story`. A separate About page would repeat the brand book.
- `/services` and `/residential-care` overlap The Hills departments and the Manjeri hub. Split them by branch instead of making two generic service catalogues.
- `/facilities` folds into each branch page. Do not describe treatment rooms that are not confirmed.
- `/locations` is the branch selector. On a small site it can be a home section rather than its own page.
- `/team` waits for real names, roles and permission to publish qualifications. The brand book does not name anyone.

## Recommended page structure

### Home

1. Header with the horizontal lockup. Sage bar, all-gold logo once the file exists. Short height, with the required clear space.
2. Hero. Hilltop, not “a retreat in Manjeri”. Tagline in Fraunces Italic: Rest. Restore. Rise. Descriptor: A Moby Wellness Retreat. One real film or photograph when it exists. Two actions: Explore The Hills, and a visible way to Manjeri.
3. One sentence of the village idea, linked to Our Story. Eyebrow: The heart of The Hills.
4. Who it is for: mother, husband, her mother or mother-in-law. Three cards. No invented quotes.
5. Brand values Nurture, Grace, Trust, Roots — or Rest / Restore / Rise, not both, and not Rest / Heal / Connect / Belong.
6. A short Hills invitation: hill, rest, the next chapter. One image. Link to the retreat page.
7. Keep the emotional statement. Set the second line in Fraunces Italic. Use the promise wording if it replaces “Care for her, so she can care.”
8. Closing band in a colour that is not the same as the footer. Label: Plan your stay. Last line: Held in the hills. Cared for, always.
9. Short footer: horizontal logo, descriptor, location once confirmed, links, promise, copyright.

### Our Story

1. Hero with the story’s first line on the image, not in a separate type block above it.
2. The brand-book narrative in Poppins-free body type (DM Sans). No drop cap. Friends in Malabar. Hub in Manjeri in 2021, unless the year is corrected.
3. Founder names stay out until Moby replaces “[Founders perukal]”.
4. Timeline: 2021 Manjeri, then The Hills. Remove the house photograph captioned as home if it is not the property.
5. Closing in Moby Rose or linen, not Forest Sage, so it does not merge with the footer.

### The Hills / The Retreat

1. Shorter hero on the real hill or a real room. Text on the image. Hilltop positioning and prasavaraksha in one or two sentences. Medical care “quietly close by” only in the brand book’s words, with no invented clinical detail.
2. Gem Collection: four stays, names and confirmed lengths. No prices until approved. Gem icons from design.
3. Climbing the hill: Garden, Grove, Midstream, Sky. Room names only when confirmed. Grand Suite 401 is an identification example, not proof of a full inventory.
4. One supporting photograph, not a stack of stock interiors.
5. A compact Plan your stay band.

### Care / Experiences

Replace the left-right full-height rows with the four departments:

- MoChef
- Atmosphere
- Fresh Fabrics
- The Welcome Team

Use their lines from the brand book. Do not add treatment menus, prices or medical claims. Illustrations are still missing as SVG.

### Gallery

Keep the masonry, filters and lightbox. Replace stock, especially tea-estate images filed as the retreat, and the duplicate newborn-feet frames. Add video only when the cut-down film is in the repo. Do this after the page structure is approved; the last chat asked to leave gallery until later.

### Contact

- Headline can stay: Let’s begin a conversation.
- Branch choice: The Hills or Manjeri, once both can be contacted.
- Name, phone, email, optional expected month (not a precise day), message.
- Submit opens WhatsApp when the number exists. Do not show “the line is still being connected” on a public launch.
- Map only with a confirmed pin. No invented street address.

### Manjeri branch

Not on the site now. Required by the scope, but not by the brand book’s page list. Build it only with supplied hub copy, photos, hours, map and a real phone number. Do not describe doctors, room counts or treatments from guesswork.

## Navigation

Current: Home, Our Story, The Retreat, Experiences, Gallery, Contact, plus Plan Your Stay.

Proposed, after approval:

- The Hills
- Manjeri (only when that page is real)
- Our Story
- Care
- Gallery
- Plan your stay

Care should open one panel, not a nested menu. On a phone, the menu must show a visible close control and the rose-and-gold logo on linen.

## Footer

One short band. Horizontal logo, “A Moby Wellness Retreat”, the promise, location, links, copyright. Phone, email, WhatsApp and Instagram appear only when `src/lib/site.ts` has them. Do not print the word Instagram with no link.
