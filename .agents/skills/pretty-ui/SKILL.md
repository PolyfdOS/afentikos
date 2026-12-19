---
name: pretty-ui
description: Make every screen look like a product people pay for, using a screenshot-and-fix loop and a polish checklist. Use after building any screen, and whenever the person says it looks ugly, cheap, empty, messy or old.
---
# Pretty UI

## Loop (before showing the person any screen)
1. Screenshot at 390 px (phone) and 1440 px (desktop). Use Playwright (`npm run shots`) or your browser tool.
2. Look at the screenshots yourself and score each item below.
3. Fix every miss, screenshot again. Then show the person the phone screenshot first.

## Polish checklist
- Clear hierarchy: one obvious headline and one primary button per screen.
- Alignment: everything on the same grid; edges line up; nothing 1 to 3 px off.
- Spacing: consistent, generous; related things close, groups apart.
- Typography: max 2 font sizes per card; no walls of text; no orphan words in headlines where avoidable.
- Colour: primary used only for the main action and key highlights; no more than one accent.
- Real-looking content: realistic names, prices in MAD, believable numbers; no "Lorem ipsum", no "Item 1".
- States: hover, focus, pressed, disabled, loading, empty, error all designed (ux-states).
- Phone: no sideways scroll, thumb-reachable main button, tap targets 44 px, readable without zoom.
- Details: favicon and title, consistent icons, smooth image loading, nothing broken or overflowing.
- Delight: one small touch per screen (a subtle animation, a friendly empty-state line, a success moment).

## When the person says "make it prettier"
Do not ask what they mean in design terms. Run the loop, make it clearly better, show before/after screenshots, ask "better?".
