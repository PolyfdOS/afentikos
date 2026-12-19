-- Example table showing the owner-only pattern. Copy it for every new table, then rename.
create table public.items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  amount_centimes bigint not null default 0 check (amount_centimes between 0 and 100000000),
  created_at timestamptz not null default now()
);

create index items_owner_created_idx on public.items (owner_id, created_at desc);

alter table public.items enable row level security;

create policy "items: owner can read" on public.items
  for select to authenticated using ((select auth.uid()) = owner_id);
create policy "items: owner can insert" on public.items
  for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "items: owner can update" on public.items
  for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "items: owner can delete" on public.items
  for delete to authenticated using ((select auth.uid()) = owner_id);
