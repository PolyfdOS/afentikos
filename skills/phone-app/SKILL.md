---
name: phone-app
description: Make the web app feel like a phone app - installable on the home screen with its own icon, full screen, fast, usable with one thumb - without building a separate store app. Use when the person says "I want an app on the phone" or most users are on mobile.
---
# Phone app (installable web app)

## Say it simply
Tell the person: "Your users will add it to their home screen from the browser, with your icon, and it opens like an app. No store, no waiting for review." A real store app comes later, only if users ask for it.

## Build
- `src/app/manifest.ts` with the product name, short name, colours from the design preset, `display: "standalone"`, and icons 192 and 512 px (maskable too).
- Apple touch icon (180 px) and theme colour in the layout metadata.
- An "Add to home screen" tip shown once after sign-up, with the right steps for iPhone (Share, then Add to Home Screen) and Android (the install button or menu).
- Thumb-first layout: main actions at the bottom on phone, buttons at least 44 px, no hover-only features.
- Works on slow networks: loading states everywhere, nothing big on the first screen (performance-and-seo).
- Offline support only if the plan needs it; otherwise a friendly "no connection" message.

## Done when
Installed on the person's phone from the online version, opens full screen with the right icon and name, main journey done with one thumb, screenshots taken.
