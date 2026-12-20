---
name: languages-and-rtl
description: Make the product speak the languages its users read - French, Arabic, English, Darija in Latin letters - with right-to-left layout for Arabic and a language switch that remembers the choice. Use when the brief names more than one language, or the person asks for Arabic or French.
---
# Languages and right-to-left

## Decide (you, from BRIEF.md)
- One language at launch unless the target users really read two. Ask the person only "which language do your users read?", never how to do it.
- Darija is usually written in Latin letters or Arabic letters on phones: follow what the target users write in their messages.

## Build
- Keep every visible text in one dictionary file per language (`src/config/messages/fr.ts`, `ar.ts`...), never hard-coded in screens.
- The language comes from the URL or a saved preference, decided on the server, so the first page already shows the right language.
- Arabic: set `lang="ar"` and `dir="rtl"` on `<html>`. Use logical spacing (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`) instead of left and right, so the layout flips by itself. Flip arrows and back icons; never flip logos, numbers or phone numbers.
- Pick an Arabic font that matches the design preset (for example Cairo or IBM Plex Sans Arabic) and check line height: Arabic needs more.
- Dates, prices and numbers through `Intl` with the right locale. Keep Western digits (0-9) unless the person asks otherwise.

## Translate
- You write the first translation; mark it as draft in MEMORY.md. Ask the person (or one target user) to read the main screens once and correct words that sound wrong.
- Legal pages: translate the meaning, and say they still need a human check (legal-morocco).

## Done when
Screenshots of the main journey on phone in each language, Arabic fully right-to-left with nothing cut or overlapping, the switch remembered after reload.
