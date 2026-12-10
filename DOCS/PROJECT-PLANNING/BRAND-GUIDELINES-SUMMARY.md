# Brand guidelines summary

Source: `DOCS/THE HILLS BY MOBY _ BRAND BOOK.pdf` (2026, 65 pages), the colour sheet `WhatsApp Image 2026-12-03 at 8.33.21 PM.jpeg`, the three logo PNGs, and the 9 Dec 2026 draft review. Hex values below are printed in the brand book or on the colour sheet.

## Name

- Primary name: The Hills by Moby.
- Descriptor, set smaller with the name: A Moby Wellness Retreat.
- Parent: Moby. Department marks add “by Moby” and must not look like separate companies.
- Tagline: Rest. Restore. Rise.
- Promise: She is cared for, so she can care.
- Sign-off: Held in the hills. Cared for, always.

The colour sheet also shows older lines from the perinatal-hub palette (“Cared for, so you can care.”, “Kerala’s first postnatal wellness retreat”, “1000+ mothers”). The brand book’s don’t-list forbids invented claims, and the review says to avoid “first” claims. Do not put “Kerala’s first” or “1000+ mothers” on the site. The sheet’s story line that “the rose is Moby’s heart, carried over from four years and 1000+ mothers” is a claim and stays off the site until Moby confirms it.

## Colour

| Role | Name | Hex | Use |
| --- | --- | --- | --- |
| Primary | Moby Rose | `#C25E78` | Heart of the brand. Mother line, emotional communication, mother-and-baby moments. |
| Primary | Forest Sage | `#46604C` | The hills. Dark backgrounds, signage, reassurance. Ivory or Warm Linen text on sage. |
| Secondary | Warm Linen | `#E8DACB` | Paper, walls, light backgrounds. About half the design. |
| Secondary | Soft Gold | `#C6A46A` | Foil, fine lines, premium detail. Not for essential information on its own. |
| Text | Deep Rose-Plum | `#4A3540` | Everyday text on Warm Linen. |

Distribution printed on the colour sheet and in the brand book: Linen 50%, Forest Sage 25%, Moby Rose 15%, Soft Gold 10%.

Approved pairings:

- Forest Sage + Warm Linen — primary hospitality combination.
- Forest Sage + Soft Gold — premium signage and detail.
- Warm Linen + Deep Rose-Plum — body copy and stationery.
- Warm Linen + Moby Rose — emotional, mother-and-baby moments.
- Moby Rose + Ivory — named in the book. The book does not print an Ivory hex in the extracted text. The review suggests `#FAF6F1`. Do not code that hex until design confirms it.

The colour sheet’s previous hub palette (hot pink `#E51770`, lime `#9CCC3F`) is retired. Do not use it.

Colours in the current site that are **not** in the brand book:

- `#9C4058` and hover `#8E384E` — darkened rose used for buttons because linen on `#C25E78` is about 2.97:1 and fails small-text contrast.
- `#6A5360` plum-soft.
- `#DDD0C0` linen-deep.
- `#354838` sage-deep, used as a hover.
- `#2A2420` photo scrim.

The review accepts sage-deep as a hover tint only, and linen-deep only if designers approve it. It asks for a decision: Forest Sage buttons, or a new “Deep Moby Rose” added to the brand book. Do not invent that shade.

The review also notes the mother-and-baby line in the artwork may be `#CB6779`, not `#C25E78`. That needs a designer check of the vector master. Do not recolour the supplied PNGs.

## Logo

The mark is an arch (the hill), a mother-and-baby line drawing, and the words THE HILLS BY / MOBY.

Approved colourways seen on brand-book pages 18 and 21:

- On Warm Linen: gold arch and wordmark, rose figure. This matches `Moby logo 1.png` / `logo-rose.png`.
- On Forest Sage: the whole logo in Soft Gold, including the figure. The supplied `logo-gold.png` does **not** match this. Its figure is linen/beige, so on sage it looks hollow compared with the book.
- On Moby Rose: whole logo in a light ivory/gold line.
- One-colour black on white, and one-colour white on black.

Not approved: the sage arch with a linen figure (`Moby logo 3.png` / `logo-sage.png`). On linen the figure disappears. The review says not to use it for the header, footer, loading state or favicon.

Logo family (page 20), all required, none of them to be redrawn in CSS:

- Stacked lockup: arch above the wordmark.
- Horizontal lockup: arch on the left, THE HILLS BY / MOBY on the right. This is the one the review wants in the header and footer, because the stacked wordmark becomes unreadable at header height.
- Wordmark only.
- Arch and figure only, for a square favicon. Not supplied as a separate file.

Rules: do not stretch, recolour, add shadow, outline, gradient, or change the type size inside the logo. Clear space on all sides equals the height of the arch’s lower opening. Do not place the logo on a busy photograph. The review’s screenshot of the open mobile menu shows the close icon missing against linen and the figure gone. That bug is still a launch blocker to retest.

Files in `DOCS` and `public/logos` are stacked PNGs only. Missing exports, which the review assigns to design: all-gold SVG for sage, horizontal lockup SVG, square arch-and-figure favicon.

## Typography

| Role | Face | Size in the book |
| --- | --- | --- |
| H1 | Cormorant Garamond SemiBold | 44–54 pt, leading 100–110% |
| H2 | Cormorant Garamond SemiBold | 25–30 pt, leading 115% |
| Tagline, emotional lines, selected quotes | Fraunces Italic | 28–36 pt, leading 120% |
| Body, navigation, labels | DM Sans Regular / Medium | Body 15–18 pt, leading 145–155%. Labels 10–12 pt, leading 130%. |
| Malayalam | Gayathri | Comfortable reading size. Fallback: Noto Sans Malayalam. |

Rules: serif headlines, simple body, expressive type only for emotional moments. No negative tracking on the serif. Document fallback is Georgia / Arial. Email fallback is Georgia / Arial.

The current site uses Poppins for every heading (wired through the CSS variable `--font-serif`) and DM Sans for body and navigation. DM Sans matches the book. Poppins does not. Fraunces and Gayathri are not loaded. The statement line uses a Poppins italic, not Fraunces.

The 8 Dec chat asked for Poppins. The brand book and the 9 Dec review reject it. Recommendation: follow the brand book after approval, and raise headline sizes about 10–15% because Cormorant looks smaller than Poppins at the same pixel size.

## Voice

Warm, clear, quiet confidence. Welcome rather than instruct. Reassure rather than alarm.

Examples from the book:

- Not “Our staff will perform the procedure.” Use “Our care team will guide you through the ritual.”
- Not “Book your postnatal package now.” Use “Plan your stay at The Hills.”
- Not “Patient admission begins at 10 AM.” Use “We look forward to welcoming you from 10 AM.”

Layout: generous white space, short warm messages, the arch used consistently, approved assets only. Do not overdecorate. Do not mix extra fonts or colours.

## Gem collection, floors, departments

See `CLIENT-REQUIREMENTS.md` for the stay table, floor names, and the four departments. Illustrations exist in the book as line icons inside the arch (pearl, rose quartz, emerald, diamond; bowl and steam; two circles; thread hanger; arch, smile and heart). They are not supplied as separate SVG files.

Uniforms are one wrap-tunic. Managers wear Forest Sage with a Soft Gold arch pin. Leads wear Warm Linen. The crossing line colour identifies the department. Uniform photography is not in `DOCS`.
