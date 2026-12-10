# Website QA report

Audit date: 9 Dec 2026. No site files were changed.

Checked in the browser at 1440px, 768px, and 390px against the brand book, the scope PDF, the 9 Dec draft review, the colour sheet, the logo files, and the decisions approved in this project. Local preview: `http://localhost:3000`. Canonical host in the build: `https://mobyhub.in`.

## What is in good shape

- Three separate experiences exist. `/` introduces both brands and gives The Hills the large share of the first screen. The Hub is a sage panel beside it on desktop, and below it on a phone.
- The Hills and the Hub do not share a menu. Each has its own header, pages, and footer. A “Moby” link in those footers returns to the parent.
- Place names match the approved decision. Friends are in Malabar. The Hub is in Manjeri. The Hills is a Kerala hilltop wellness retreat. The opening year is not published.
- Type matches the 2026 book on the pages that were measured: Cormorant Garamond 600 for headings, Fraunces Italic for Rest. Restore. Rise. and emotional lines, DM Sans for body and navigation. `lang` is `en-IN`.
- Colours in the theme are the official hexes. Buttons are Forest Sage with Warm Linen. Emotional bands are Moby Rose. The unapproved darkened rose is gone. Photo scrims are Deep Rose-Plum.
- The promise “She is cared for, so she can care.” is in the footers. “Held in the hills. Cared for, always.” stays on The Hills. The parent and the Hub do not use that Hills sign-off as their own.
- Home values are Nurture, Grace, Trust, and Roots. Gem names are Pearl, Rose Quartz, Emerald, and Diamond, with no days and no prices.
- Old Hills addresses still open and continue to the new paths. Checked: `/our-story`, `/the-retreat`, `/contact`. Those compatibility pages are `noindex` and point their canonical URL at the new path.
- The public sitemap lists the parent, six Hills URLs, and six Hub URLs. It does not list the old paths or the second branch.
- At 390px, 768px, and 1440px the measured pages did not overflow sideways. The phone menu button is sage on the linen parent and Hub bars, and linen on the sage Hills bar. After opening the parent menu, the control reads Close and the links are The Hills, Perinatal Hub, and Enter The Hills.
- The enquiry form still validates, asks for an expected month, and, with no WhatsApp number or email in `src/lib/site.ts`, offers the note to copy. It does not pretend to send.

## Critical

1. **Stock photographs are still doing the work of the property.**  
   The parent hero, the Hills hero, Our Story, The Retreat, Experiences, and the Hills gallery use the same royalty-free set. In the gallery, tea-mist frames (`tea-fog.jpg`, `munnar-mist.jpg`) and the tiled house are filed under the category Retreat. The house caption is “The architecture of home.” The 9 Dec review said not to launch on stock, and not to let tea estates be read as the retreat. Alt text describes the pictures honestly. The category and captions do not.

2. **An enquiry still cannot reach Moby.**  
   Phone, email, WhatsApp, and Instagram are empty, which is correct. Submit on both contact pages can only copy the note. The scope and the review require a working WhatsApp or mail path before launch.

## High priority

1. **The Hills logo on Forest Sage is still not the approved all-gold master.**  
   Header, footer, and the small mark use `logo-gold.png`. Its figure is linen, not Soft Gold. The name beside it is set in type, so the brand is readable, including at 390px where the mark is about 34×50px. The horizontal lockup and the square arch-and-figure favicon from the brand book are not in the project. The favicon is the stacked rose file. The unapproved sage logo is no longer in the header or the favicon.

2. **Experiences is not the four departments.**  
   The page is still five abstract themes: motherhood and care, rest, mother and baby, community, and wellness. The brand book’s MoChef, Atmosphere, Fresh Fabrics, and The Welcome Team are absent.

3. **The Retreat does not yet show the hill.**  
   Gem names are present. Floor names from the book are not: The Garden, The Grove, The Midstream, The Sky. There is no prasavaraksha line in the hero beyond the Roots value on the home page. Grand Suite 401 is correctly absent, because it was only a door-plate example.

4. **Hub subpages are public notes about missing content.**  
   Care, Facilities, Care team, and Gallery say that services, rooms, names, and photographs have not been supplied. That avoids invention. It is not language a guest should meet. These routes should stay unpublished, or be rewritten to the known story only, until Moby provides the facts.

5. **The parent hero says the same thing twice.**  
   Under the heading, the line is “A Moby Wellness Retreat. A Kerala hilltop wellness retreat.” Both phrases are approved. Together they read as a repeat.

## Medium priority

1. **The scope’s Manjeri residential-care section has no page.**  
   The approved Hub routes are home, care, facilities, team, gallery, and contact. Residential care is listed only under the unpublished second branch. The scope still asks for stay experience, mother care, baby care, meals, maps, and a branch selector. The parent split covers the selector. Maps, meals, and a residential page do not exist, and should not be invented.

2. **Audiences from the brand book are not on the site.**  
   The mother, the husband, and her mother or mother-in-law are not introduced. Testimonials are correctly absent. No consented quotes were supplied.

3. **Small Warm Linen text on Moby Rose is below comfortable contrast.**  
   Large lines on the rose bands are the approved emotional pairing. Supporting sentences on those bands are smaller. Linen on `#C25E78` is about 3:1. Sage buttons on those bands are the readable control. This matches the decision to refuse a darkened rose. It is still a reading problem for the smaller line.

4. **Tablet width uses the phone menu.**  
   At 768px the desktop links are hidden and the Menu control is shown, because the full bar starts at 1024px. Nothing overflowed. A portrait tablet does not see The Hills and the Hub as a visible pair until the menu opens.

5. **Compatibility routes are not HTTP redirects.**  
   `/our-story`, `/the-retreat`, `/experiences`, `/gallery`, and `/contact` refresh to the Hills paths and are marked `noindex`. A static GitHub Pages export cannot send a 301. The preview at `/mobi` still resolves these paths. When `mobyhub.in` can redirect, these should become permanent redirects.

6. **Structured data is one parent record on every page.**  
   It names Moby, The Hills, and the Hub, with Kerala as the area, and no street, phone, or geo. That is the right limit. Hills pages do not yet have their own description in the graph beyond that shared record.

7. **“Heal” is still in guest-facing Hills lines.**  
   The home band still says “Your space to heal.” The story still says a mother could “rest, heal and be looked after.” The approved tagline is Rest. Restore. Rise.

8. **Gayathri is loaded and unused.**  
   There is no Malayalam line to set in it. Inventing one would be wrong. The book still expects Malayalam once copy is given.

## Minor improvements

1. The theme colour is Forest Sage on every page, including the linen parent header.
2. The Hills descriptor under the logo is hidden below 640px, so a phone sees the name and not “A Moby Wellness Retreat” in the bar.
3. Soft Gold remains a hairline and a gem-card border. It is not used for body text. That matches the book.
4. The parent footer and the Hub footer correctly omit the Hills logo. They are type only.
5. The second branch is unpublished. `/second-branch` shows the not-found page. Its routes, including residential care, are recorded in `src/lib/site.ts` and in `WEBSITE-SITEMAP.md`, and they are absent from `sitemap.xml`.
6. Gallery lightbox, skip link, and the month field on the form still behave.

## Page readiness

Ready for a client to review structure and approved wording. Not ready to launch while the photographs are stock.

| Page | Review the structure | Still needs development before approval as finished |
| --- | --- | --- |
| `/` Parent | Yes. Hills leads, Hub is the second door. | Replace the hero photograph. Shorten the repeated retreat line. |
| `/the-hills` | Yes. Values, tagline, promise, and place names are in place. | Real photography. The “heal” line. |
| `/the-hills/our-story` | Yes. Malabar, then Manjeri, no year, no invented names. | Real photography. |
| `/the-hills/the-retreat` | Gem names are ready to review. | Floors, the hilltop and prasavaraksha line in full, real rooms. No durations until confirmed. |
| `/the-hills/experiences` | No. | Replace the five themes with the four departments when their lines are confirmed for the page. |
| `/the-hills/gallery` | No. | Remove stock filed as the retreat. Wait for the property shoot. |
| `/the-hills/contact` | The form is ready to review. | A confirmed WhatsApp number or email, and a map only after a pin exists. |
| `/perinatal-hub` | Yes, as a short true account of Manjeri. | Photographs and any service facts Moby supplies. |
| `/perinatal-hub/services` | No. | Do not show the “not published” paragraph to guests. Add only supplied care. |
| `/perinatal-hub/facilities` | No. | Same. No invented rooms. |
| `/perinatal-hub/team` | The Malabar origin is safe. The “names are not published” line is not. | Real people only with permission. |
| `/perinatal-hub/gallery` | No. | An empty statement is honest and not a gallery yet. |
| `/perinatal-hub/contact` | The form and the Manjeri line are safe. | A real Hub number, address, and map. |
| Second branch | Correctly absent. | Entirely, after a name and content exist. |
| Old Hills URLs | They work. | Replace the refresh with a 301 on the production host. |

## Documents still ahead of the site

These are not mistakes in the routing. They are content the documents ask for and the build does not yet have.

- All-gold logo, horizontal lockup, square favicon.
- Property photographs, the “Hills by Moby with BGM” film, and uniform pictures. None of these files are in `DOCS`.
- Floor names, four departments, three audiences, and a Malayalam line.
- Stay lengths and any public price, after the client picks the brand book or the unseen price poster.
- Opening year, founder names, team qualifications, testimonials, street addresses, and hours.
- The scope’s second branch, maps, and residential-care detail.

No further changes were made. Implementation waits on approval.
