# Media requirements

## What is in the project now

`public/images` holds royalty-free photographs. The code in `src/lib/media.ts` says they are stand-ins and must be replaced. They are not photographs of The Hills or of Moby’s team.

Problems already identified:

- `tea-fog.jpg` and `munnar-mist.jpg` read as tea-estate landscapes and are easy to mistake for the property.
- Several interiors (veranda, canopy bed, city-hotel bedrooms) do not document this building.
- Most mother-and-baby frames do not look like the Malabar families the brand is speaking to.
- `hero-mother.jpg` and `mother-embrace.jpg` are both a newborn’s feet in a white wrap.
- `tea-sunset.jpg` is unused.
- `home-green.jpg` is a tiled Kerala house. It was removed from Our Story after it was described as a temple. It should not return as “the architecture of home” unless it is actually the property.
- Logos in `public/logos` and `DOCS` are three stacked PNGs. There is no all-gold master, no horizontal lockup, and no square favicon.
- No video file is in the repository or in `DOCS`.

About 21 JPEGs ship at roughly 1,400–2,000 px. The review estimated 7.6 MB. The image loader adds `?w=` and GitHub Pages ignores it, so visitors download the full files.

## What the documents say must exist before launch

From the 9 Dec review and the brand book:

- A one-day shoot at the property, before launch: rooms by floor, the hill view, MoChef kitchen, spa room, care team in uniform, and a mother and baby only with consent.
- Until that shoot, show fewer pictures rather than stock presented as the retreat.
- The “Hills by Moby with BGM” film is said to exist and could be the home hero after it is cut down. It is not in `DOCS` or `public`. Someone must add the file.
- Staff uniform images are said to exist. They are not in `DOCS`.
- Department illustrations and gem icons as SVG, from the designers named in the review (Shadil, Jaseem).
- Logo exports from the vector master:
  - All-gold stacked and horizontal lockups for Forest Sage.
  - Rose figure with gold arch and wordmark for Warm Linen.
  - Light line version for use on Moby Rose.
  - Square arch-and-figure favicon, no wordmark.
- Do not redraw or recolour these in code.

Photography the scope also expects, only when Moby provides it:

- Manjeri branch gallery.
- Second-branch (Hills) gallery.
- Facilities: rooms, dining, care areas, common spaces.
- Team portraits with permission.
- A video gallery item.

## What not to publish

- Stock frames captioned as the retreat, the rooms, or the founders.
- Awards, “Kerala’s first”, “1000+ mothers”, or any statistic from the old colour sheet.
- Testimonials. The scope lists a testimonials section. No consented quotes were supplied. Leave the section out.
- Founder portraits with invented names. The brand book still says “[Founders perukal]”.

## Technical handling once real files arrive

- Keep paths in `src/lib/media.ts` so pages do not hard-code filenames.
- Export WebP (and AVIF if the host can serve it) at roughly 800, 1400 and 2000 px wide. Static export on GitHub Pages will not resize on request.
- Hero and any background video: muted, short, with a still image underneath for reduced motion and slow connections. Provide captions if anyone speaks.
- Alt text describes the real photograph. It must not claim a stock frame is The Hills.
- Malayalam in images should also exist as HTML text so it can be read aloud.
