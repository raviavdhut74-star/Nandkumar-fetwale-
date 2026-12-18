-- ============================================================
-- Run this ONCE in Supabase -> SQL Editor (after the first schema.sql)
-- Adds PRICE support. Only logged-in admins can change prices.
-- ============================================================

-- 1) Price for newly uploaded posts
alter table public.feta_posts add column if not exists price numeric not null default 0;

-- 2) Price overrides for the 31 old (products.json) fetas
create table if not exists public.feta_prices (
  product_id text primary key,
  price      numeric not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.feta_prices enable row level security;

drop policy if exists "Public can read prices"   on public.feta_prices;
drop policy if exists "Admins can insert prices" on public.feta_prices;
drop policy if exists "Admins can update prices" on public.feta_prices;
drop policy if exists "Admins can delete prices" on public.feta_prices;

create policy "Public can read prices"   on public.feta_prices for select to anon, authenticated using (true);
create policy "Admins can insert prices" on public.feta_prices for insert to authenticated with check (true);
create policy "Admins can update prices" on public.feta_prices for update to authenticated using (true) with check (true);
create policy "Admins can delete prices" on public.feta_prices for delete to authenticated using (true);

revoke insert, update, delete on public.feta_prices from anon;
grant  select on public.feta_prices to anon;
grant  select, insert, update, delete on public.feta_prices to authenticated;
