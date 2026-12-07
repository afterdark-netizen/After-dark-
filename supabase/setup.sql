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
