create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.themes (
  id text primary key,
  name text not null,
  description text,
  accent_color text not null default '#fb6f92',
  created_at timestamptz not null default now()
);

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  slug text unique not null,
  couple_names text not null,
  relationship_title text not null,
  short_description text not null default '',
  love_quote text not null default '',
  long_letter text not null default '',
  anniversary_date date not null,
  music_url text,
  theme text not null default 'kawaii-cat' references public.themes(id),
  cover_image_url text not null,
  animations_enabled boolean not null default true,
  is_favorite boolean not null default false,
  view_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  url text not null,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.timeline_items (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  date date not null,
  title text not null,
  description text not null default '',
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  url text not null,
  png_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.scans (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  device_type text,
  country text,
  user_agent text,
  created_at timestamptz not null default now()
);

create table if not exists public.guestbook_messages (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  name text,
  message text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists memories_slug_idx on public.memories(slug);
create index if not exists photos_memory_id_idx on public.photos(memory_id);
create index if not exists timeline_memory_id_idx on public.timeline_items(memory_id);
create index if not exists scans_memory_id_created_at_idx on public.scans(memory_id, created_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists memories_touch_updated_at on public.memories;
create trigger memories_touch_updated_at
before update on public.memories
for each row
execute function public.touch_updated_at();

create or replace function public.increment_memory_view_count(memory_uuid uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.memories
  set view_count = view_count + 1
  where id = memory_uuid;
$$;

insert into public.themes (id, name, description, accent_color)
values
  ('kawaii-cat', 'Kawaii Cat Theme', 'Soft cat mascot, hearts, paws, and pastel scrapbook details.', '#fb6f92'),
  ('sakura', 'Sakura Theme', 'Falling petals and spring romance.', '#f472b6'),
  ('starry-night', 'Starry Night Theme', 'Moon, stars, and dreamy night tones.', '#a78bfa'),
  ('teddy-bear', 'Teddy Bear Theme', 'Warm plush teddy details.', '#f59e0b'),
  ('minimal-romantic', 'Minimal Romantic Theme', 'Clean premium romance.', '#e11d48')
on conflict (id) do update
set name = excluded.name,
    description = excluded.description,
    accent_color = excluded.accent_color;

alter table public.users enable row level security;
alter table public.memories enable row level security;
alter table public.photos enable row level security;
alter table public.timeline_items enable row level security;
alter table public.themes enable row level security;
alter table public.scans enable row level security;
alter table public.qr_codes enable row level security;
alter table public.guestbook_messages enable row level security;

create policy "Themes are public" on public.themes for select using (true);
create policy "Published memories are public" on public.memories for select using (true);
create policy "Public photos are readable" on public.photos for select using (true);
create policy "Public timeline is readable" on public.timeline_items for select using (true);
create policy "Guestbook is readable" on public.guestbook_messages for select using (is_approved = true);
create policy "Guests can add guestbook notes" on public.guestbook_messages for insert with check (true);

create policy "Owners manage memories" on public.memories
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Owners manage photos" on public.photos
  for all using (
    exists (select 1 from public.memories where memories.id = photos.memory_id and memories.owner_id = auth.uid())
  )
  with check (
    exists (select 1 from public.memories where memories.id = photos.memory_id and memories.owner_id = auth.uid())
  );

create policy "Owners manage timeline" on public.timeline_items
  for all using (
    exists (select 1 from public.memories where memories.id = timeline_items.memory_id and memories.owner_id = auth.uid())
  )
  with check (
    exists (select 1 from public.memories where memories.id = timeline_items.memory_id and memories.owner_id = auth.uid())
  );

create policy "Owners read scans" on public.scans
  for select using (
    exists (select 1 from public.memories where memories.id = scans.memory_id and memories.owner_id = auth.uid())
  );

insert into storage.buckets (id, name, public)
values
  ('memory-covers', 'memory-covers', true),
  ('memory-photos', 'memory-photos', true),
  ('memory-music', 'memory-music', true),
  ('qr-codes', 'qr-codes', true)
on conflict (id) do nothing;
