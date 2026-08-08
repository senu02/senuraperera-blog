-- ============================================================
-- Run this whole file in Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- 1. POSTS TABLE
create table if not exists posts (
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

-- 2. CONTACT MESSAGES TABLE
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- 3. Auto-update "updated_at" on every edit
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_posts_updated_at on posts;
create trigger trg_posts_updated_at
before update on posts
for each row execute function set_updated_at();

-- 4. ROW LEVEL SECURITY
alter table posts enable row level security;
alter table messages enable row level security;

-- Anyone (including logged-out visitors) can read published posts
create policy "Public can read published posts"
on posts for select
using (published = true);

-- Only a logged-in user (you, the admin) can read ALL posts, incl. drafts
create policy "Authenticated can read all posts"
on posts for select
to authenticated
using (true);

-- Only a logged-in user can create, edit, or delete posts
create policy "Authenticated can insert posts"
on posts for insert
to authenticated
with check (true);

create policy "Authenticated can update posts"
on posts for update
to authenticated
using (true);

create policy "Authenticated can delete posts"
on posts for delete
to authenticated
using (true);

-- Anyone can submit a contact message, only the admin can read them
create policy "Public can insert messages"
on messages for insert
to anon, authenticated
with check (true);

create policy "Authenticated can read messages"
on messages for select
to authenticated
using (true);

create policy "Authenticated can delete messages"
on messages for delete
to authenticated
using (true);

-- 5. STORAGE BUCKET for cover images
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

create policy "Public can view blog images"
on storage.objects for select
using (bucket_id = 'blog-images');

create policy "Authenticated can upload blog images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'blog-images');

create policy "Authenticated can delete blog images"
on storage.objects for delete
to authenticated
using (bucket_id = 'blog-images');

-- 6. Sample posts so the site isn't empty on first run (optional — delete anytime from the admin panel)
insert into posts (title, slug, excerpt, content, category, published)
values
  ('Tracking Elephants Across the Savannah', 'tracking-elephants-savannah', 'A field diary from three weeks following a herd through the dry season.', 'Full story goes here. Write in the admin panel using the content editor — plain paragraphs, one per line.', 'Wildlife', true),
  ('Getting Started with Next.js App Router', 'getting-started-nextjs-app-router', 'The core concepts you need before your first App Router project.', 'Full story goes here. Write in the admin panel using the content editor — plain paragraphs, one per line.', 'Web Development', true),
  ('Why Reading Aloud Still Matters in Classrooms', 'reading-aloud-classrooms', 'A look at the research behind one of teaching''s oldest habits.', 'Full story goes here. Write in the admin panel using the content editor — plain paragraphs, one per line.', 'Education', true)
on conflict (slug) do nothing;
