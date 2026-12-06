-- ============================================================
-- NOVELS — run this file once in Supabase Dashboard -> SQL Editor -> New query
-- (schema.sql must already have been run: it creates set_updated_at()
--  and the "blog-images" storage bucket, which novels reuse for covers)
-- ============================================================

create table if not exists novels (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  category text not null default 'General',
  cover_image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_novels_updated_at on novels;
create trigger trg_novels_updated_at
before update on novels
for each row execute function set_updated_at();

alter table novels enable row level security;

drop policy if exists "Public can read published novels" on novels;
create policy "Public can read published novels"
on novels for select
using (published = true);

drop policy if exists "Authenticated can read all novels" on novels;
create policy "Authenticated can read all novels"
on novels for select
to authenticated
using (true);

drop policy if exists "Authenticated can insert novels" on novels;
create policy "Authenticated can insert novels"
on novels for insert
to authenticated
with check (true);

drop policy if exists "Authenticated can update novels" on novels;
create policy "Authenticated can update novels"
on novels for update
to authenticated
using (true);

drop policy if exists "Authenticated can delete novels" on novels;
create policy "Authenticated can delete novels"
on novels for delete
to authenticated
using (true);

-- Make the API see the new table immediately
notify pgrst, 'reload schema';
