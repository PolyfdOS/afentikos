---
name: design-system
description: Give the product a premium, consistent look from one of the starter's style presets - colours, fonts, spacing, radius, shadows, motion - tuned to the person's brand words. Use at setup, when choosing the look, and whenever something looks off-brand or inconsistent.
---
# Design system

## Choose the style with the person (visual, not technical)
Show 2 or 3 presets from `app/src/app/globals.css` (or starter/) that fit their 3 words, as screenshots of their own landing page in each preset. Presets: `premium` (dark, gold accent, serif titles), `calm` (white, soft blue, airy), `souk` (warm cream, terracotta, saffron, zellige touches), `playful` (bright, rounded, friendly), `corporate` (navy, crisp, trustworthy), `minimal` (black and white, big type). Set `theme` in `src/config/site.ts`. Adjust the accent to their brand colour if they have one.

## Rules
- All colours come from theme tokens (CSS variables: background, foreground, primary, accent, muted, border, ring...). No hex values in components.
- Type scale: one body font, optionally one display font (next/font). Sizes from the scale only. Body 16 px minimum; line length 60 to 75 characters.
- Spacing on a 4 px grid; generous white space; sections breathe (py-16 to py-24 on desktop).
- One corner radius family; soft, layered shadows only on raised elements.
- Motion: 150 to 250 ms ease-out on hover/press/appear; respect prefers-reduced-motion. No gratuitous animation.
- Icons: lucide only, one stroke width. Imagery: their own photos, or free-to-use; consistent treatment.
- Contrast 4.5:1 for text; focus rings visible.
- Dark mode only if the preset or the person wants it; then test both.
Write the chosen preset and any brand tweaks in MEMORY.md.
