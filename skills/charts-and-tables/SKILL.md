---
name: charts-and-tables
description: Show numbers and lists so people understand them at a glance - dashboards, tables, charts, stat cards - readable on a phone. Use for the admin panel, user dashboards, reports and anything with numbers.
---
# Charts and tables

## Pick the right shape
- One number that matters: a big stat card with its change ("+12 this week").
- Change over time: a line or bar chart.
- Compare a few things: horizontal bars, sorted.
- Parts of a whole with 2 or 3 parts only: a simple bar split; avoid pie charts with many slices.
- Many items to act on: a table (desktop) that becomes cards (phone).

## Rules
- Each chart answers one question, written as its title ("Bookings per day, last 30 days").
- Colours from the theme tokens: one main colour, grey for the rest, accent only for what needs attention. Never colour alone to carry meaning: add labels.
- Label values directly instead of a legend when possible. Units and local number format always.
- Tables: sticky header, search and sort on the columns people use, right-aligned numbers, clear empty state.
- Tables: the starter's `src/components/ui/table.tsx`. Charts: add the shadcn/ui chart component, styled with the theme tokens.
- Load data on the server, paginate long lists.

## Done when
The person can say what each chart means in one sentence, and it reads well on a phone screenshot.
