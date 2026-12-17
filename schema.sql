-- ============================================================
-- Run this ONCE in Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1) Table
create table if not exists public.feta_posts (
  id                 uuid primary key default gen_random_uuid(),
  feta_title         text        not null,
  description_update text,
  media_url          text        not null,                          -- Cloudinary secure_url
  media_type         text        not null check (media_type in ('image','video')),
  created_at         timestamptz not null default now()
);

create index if not exists feta_posts_created_at_idx
  on public.feta_posts (created_at desc);

-- 2) Row Level Security
alter table public.feta_posts enable row level security;

-- Reset (safe to re-run)
drop policy if exists "Public can read posts"       on public.feta_posts;
drop policy if exists "Admins can insert posts"     on public.feta_posts;
drop policy if exists "Admins can update posts"     on public.feta_posts;
drop policy if exists "Admins can delete posts"     on public.feta_posts;

-- Everyone (anon + logged-in) can READ
create policy "Public can read posts"
  on public.feta_posts for select
  to anon, authenticated
  using (true);

-- ONLY logged-in (authenticated) users can write
create policy "Admins can insert posts"
  on public.feta_posts for insert
  to authenticated
  with check (true);

create policy "Admins can update posts"
  on public.feta_posts for update
  to authenticated
  using (true) with check (true);

create policy "Admins can delete posts"
  on public.feta_posts for delete
  to authenticated
  using (true);

-- 3) Make sure anon has no write privileges at the table level either
revoke insert, update, delete on public.feta_posts from anon;
grant  select                  on public.feta_posts to anon;
grant  select, insert, update, delete on public.feta_posts to authenticated;

-- ------------------------------------------------------------
-- OPTIONAL extra lock: only these 2 exact emails may write,
-- even if someone ever got an account by mistake.
-- Replace the emails, uncomment, and run.
-- ------------------------------------------------------------
-- drop policy if exists "Admins can insert posts" on public.feta_posts;
-- drop policy if exists "Admins can update posts" on public.feta_posts;
-- drop policy if exists "Admins can delete posts" on public.feta_posts;
-- create policy "Only 2 admins insert" on public.feta_posts for insert to authenticated
--   with check ((auth.jwt() ->> 'email') in ('owner@example.com','uncle@example.com'));
-- create policy "Only 2 admins update" on public.feta_posts for update to authenticated
--   using ((auth.jwt() ->> 'email') in ('owner@example.com','uncle@example.com'))
--   with check ((auth.jwt() ->> 'email') in ('owner@example.com','uncle@example.com'));
-- create policy "Only 2 admins delete" on public.feta_posts for delete to authenticated
--   using ((auth.jwt() ->> 'email') in ('owner@example.com','uncle@example.com'));
