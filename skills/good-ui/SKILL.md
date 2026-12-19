---
name: good-ui
description: Rules for a clean, trustworthy, phone-friendly interface people will pay for. Use before building pages, and whenever the person says it looks bad, messy, empty or cheap.
---
# Good UI

## Five rules
1. One main action per screen, big and obvious. Other actions are smaller.
2. Instant feedback: every click shows a result (toast, counter, button state "Saving..." then "Saved").
3. Plain words. Errors say how to fix: "Phone: 10 digits starting with 05, 06 or 07", not "Invalid input".
4. Phone first: one column on small screens, tap targets at least 44 px, no sideways scrolling, text at least 16 px.
5. Trust: consistent colours (2 or 3), real-looking content, clear empty states ("No customers yet. Add your first one"), loading states, and visible links to terms, privacy and contact.

## Style
- Use BRIEF.md's 3 words and colours; if missing, offer 3 named styles and let the person pick.
- Tailwind + shadcn/ui components; set the colours once in the theme, never one-off.
- One font for text (optionally one for titles). Spacing in steps of 4 or 8 px. Same corner radius everywhere.
- Images and icons: lucide icons (bundled with shadcn) or images the person owns or that are free to use.

## Pages every paid product needs
Landing (problem, benefits, price, call to action), sign up / log in, the app itself, pricing, settings/account, terms, privacy, contact.

## Access
Every input has a label. Contrast at least 4.5 to 1. Works with the keyboard.

## Check
Look at 375 px wide and desktop. Take screenshots if your tool can, otherwise ask the person to open the preview link on their phone.
