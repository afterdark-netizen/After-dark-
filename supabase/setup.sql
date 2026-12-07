-- Run this in the Supabase SQL Editor.
-- Creates a PRIVATE bucket and limits uploads to each signed-in user's own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('creator-media', 'creator-media', false, 262144000, array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set
  public = false,
  file_size_limit = 262144000,
  allowed_mime_types = array['video/mp4','video/webm','video/quicktime'];

create policy "Creators upload only into their own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'creator-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Creators read only their own private uploads"
on storage.objects for select to authenticated
using (
  bucket_id = 'creator-media'
  and (storage.foldername(name))[1] = auth.uid()::text
);


-- Public creator cards. Private account data stays in Supabase Auth.
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text unique not null check (handle ~ '^[a-zA-Z0-9_]{3,24}$'),
  display_name text not null check (char_length(display_name) between 2 and 40),
  bio text not null default '' check (char_length(bio) <= 400),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "Creator profiles are publicly readable"
on public.profiles for select to anon, authenticated using (true);
create policy "Creators can create their own profile"
on public.profiles for insert to authenticated with check (auth.uid() = user_id);
create policy "Creators can update their own profile"
on public.profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
