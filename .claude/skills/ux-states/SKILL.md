---
name: ux-states
description: Design the moments around the main screens - empty, loading, error, success, forms, onboarding, notifications - so the app feels finished and trustworthy. Use for every screen with data or forms.
---
# UX states

- Empty: friendly line + illustration or icon + the one button to start ("No bookings yet. Share your link to get your first one").
- Loading: skeletons shaped like the content, not spinners on blank pages. Buttons show "Saving..." and are disabled while working.
- Error: plain words, what happened, what to do, a retry button. Never raw error text. Log the detail on the server.
- Success: a short toast or an inline confirmation; for big moments (first booking, first payment) a small celebration.
- Forms: labels above fields, helpful placeholders, validation on blur and on submit, messages that say how to fix, keep typed values after an error, correct mobile keyboards (tel, email, numeric), autofill attributes.
- Onboarding: after sign-up, at most 3 short steps to the first useful result; a progress hint; skip possible.
- Destructive actions: confirmation dialog naming exactly what is deleted; undo when possible.
- Offline or slow network: a gentle message, nothing lost.
