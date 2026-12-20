---
name: file-uploads
description: Let users upload photos and documents (profile pictures, product photos, receipts, CVs) safely with Supabase Storage - size and type limits, private by default, fast thumbnails. Use when a plan step needs users to send a file.
---
# File uploads

## Decide
- Public files (product photos on a shop page) go in a public bucket. Everything personal (IDs, receipts, CVs, medical) goes in a private bucket, shown with short-lived signed links.
- Default limits: images up to 5 MB (jpg, png, webp), documents up to 10 MB (pdf). Tighten if the plan allows.

## Build
- One bucket per kind of file, created by migration, with storage policies: a user can read and write only files under their own folder (`<user id>/...`).
- Check type and size twice: in the browser for a quick message, and on the server, which is the one that counts.
- Give files a random name; keep the original name in the database row, never in the path.
- Resize and compress images before showing them (Next.js `<Image>`), so pages stay fast on cheap phones.
- Show progress, a clear error ("this file is too big, max 5 MB") and a way to replace or delete the file.

## Privacy
- Personal documents are personal data (keep-it-private, legal-morocco): collect only what the product needs, delete when the user deletes their account.
- Made-up test files until the safety check passes.

## Done when
Upload, view, replace and delete work on phone; a second test account cannot open the first account's private file even with its link (add a test).
