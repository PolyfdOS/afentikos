---
name: performance-and-seo
description: Make the app fast on cheap phones and slow networks, and findable on Google - images, fonts, bundle size, metadata, sitemap. Use before launch and when the person says it is slow or nobody finds it.
---
# Performance and SEO

## Fast
- Server components by default; client JavaScript only where needed.
- next/image with sizes; next/font; no huge libraries for small jobs.
- Database: select only needed columns, index columns used in filters, paginate lists.
- Check with Lighthouse (mobile) or the browser performance panel; aim for a fast first view on a mid-range phone.

## Findable
- Unique title and description per public page; Open Graph image; canonical URL.
- `sitemap.ts` and `robots.ts` for public pages; app pages not indexed.
- Clear headings (one h1), descriptive link text, alt text on images.
- Language attribute matches the content.
Tell the person results in plain words ("loads in under 2 seconds on a phone").
