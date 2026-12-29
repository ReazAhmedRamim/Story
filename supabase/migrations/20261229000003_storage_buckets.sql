insert into storage.buckets (id, name, public)
values
  ('memory-photos', 'memory-photos', true),
  ('timeline-photos', 'timeline-photos', true),
  ('letter-audio', 'letter-audio', true),
  ('background-music', 'background-music', true)
on conflict (id) do nothing;

create policy "public_read_media" on storage.objects
  for select using (
    bucket_id in ('memory-photos', 'timeline-photos', 'letter-audio', 'background-music')
  );

create policy "admin_insert_media" on storage.objects
  for insert with check (
    bucket_id in ('memory-photos', 'timeline-photos', 'letter-audio', 'background-music')
    and public.is_admin()
  );

create policy "admin_update_media" on storage.objects
  for update using (
    bucket_id in ('memory-photos', 'timeline-photos', 'letter-audio', 'background-music')
    and public.is_admin()
  );

create policy "admin_delete_media" on storage.objects
  for delete using (
    bucket_id in ('memory-photos', 'timeline-photos', 'letter-audio', 'background-music')
    and public.is_admin()
  );