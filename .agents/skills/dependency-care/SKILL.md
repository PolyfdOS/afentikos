---
name: dependency-care
description: Keep packages updated and safe without breaking the app - audits, minor updates, careful major updates. Use monthly, before launch, and when warnings appear.
---
# Dependency care

1. `npm audit`: fix high and critical issues (`npm audit fix`, or update the package). Explain any left in LOG.md.
2. `npm outdated`: apply patch and minor updates together, then self-review.
3. Major updates (Next.js, React, Supabase, Tailwind): one at a time, read the official upgrade guide, run codemods if provided, full self-review including e2e, commit separately.
4. Never add a package when a few lines of code or an existing package would do. Prefer well-maintained, widely used packages.
Tell the person only the outcome ("updated and checked, all good") unless a decision is needed.
