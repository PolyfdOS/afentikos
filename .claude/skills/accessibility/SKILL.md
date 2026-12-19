---
name: accessibility
description: Make the product usable by everyone - keyboard, screen readers, contrast, text size, motion - as part of done. Use when building any screen and before launch.
---
# Accessibility

- Every input has a visible label; errors are linked to their field.
- All actions work with the keyboard; focus is visible; logical tab order; dialogs trap and return focus (shadcn does this, keep it).
- Text contrast 4.5:1 (3:1 for large text and icons); never colour alone to show meaning.
- Images have alt text (empty alt for decoration). Icons-only buttons have an aria-label.
- Text can grow to 200% without breaking; tap targets 44 px.
- Respect prefers-reduced-motion.
- Right-to-left layout works if the product offers Arabic.
Check with an automated audit (Lighthouse accessibility or axe in Playwright) and by tabbing through the main journey.
