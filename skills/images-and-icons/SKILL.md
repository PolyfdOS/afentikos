---
name: images-and-icons
description: Choose and prepare the pictures of the product - photos, illustrations, icons, screenshots - that look consistent, load fast and are legal to use. Use for the landing page, empty screens, product photos and anytime a screen looks bare.
---
# Images and icons

## Where images come from (in this order)
1. The person's own photos (product, place, team). Guide them: daylight, clean background, phone held still, several angles.
2. Screenshots of the product itself (the best image for a landing page).
3. Free-to-use photo or illustration sites whose licence allows commercial use; note the source in MEMORY.md.
4. AI-generated images only if the person agrees, never showing real people who did not consent, never imitating a brand or artist.
Never take images from Google results, competitors or social media.

## Make them consistent
- One style for the whole product: all photos, or all flat illustrations, same colour treatment and corner radius.
- Icons from lucide only, same size and stroke everywhere, always with a text label or an accessible name.
- Faces and products well framed; crop to the same ratio in a grid.

## Make them fast
Next.js `<Image>`, WebP or AVIF, the right size for phone, lazy loading below the fold, meaningful `alt` text (empty for decoration).

## Done when
No broken or stretched image, all from allowed sources, the landing page loads fast on a phone (performance-and-seo).
