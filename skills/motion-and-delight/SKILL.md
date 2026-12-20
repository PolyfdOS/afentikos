---
name: motion-and-delight
description: Add small motion and friendly moments that make the product feel alive and finished - feedback on press, smooth appear, a celebration on success - without slowing it down or distracting. Use when screens work but feel flat, before a demo or launch.
---
# Motion and delight

## Where motion helps
- Feedback: buttons react on press, a spinner or progress while waiting, a check when saved.
- Continuity: items appear and disappear smoothly, dialogs and menus slide in from where they came from.
- One moment of delight at the user's main win (first booking, first sale): a short celebration, a friendly sentence.

## Rules
- 150 to 250 ms, ease-out, small distances. Nothing loops forever, nothing blocks a click.
- Use CSS transitions and the Tailwind animate classes first; a motion library only for something CSS cannot do.
- Respect "reduce motion" settings: turn movement into a simple fade.
- Never animate on every scroll or every page; never delay content to show an animation.
- Check on a cheap phone that it stays smooth.

## Done when
Every action gives visible feedback within a moment, the main win has its small celebration, and reduced motion is respected.
