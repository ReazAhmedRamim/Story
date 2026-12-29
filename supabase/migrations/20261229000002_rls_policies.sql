alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.music_settings enable row level security;
alter table public.memories enable row level security;
alter table public.timeline_events enable row level security;
alter table public.letters enable row level security;
alter table public.surprise_settings enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where id = auth.uid());
$$;

-- admin_users: admins can read their own row
create policy "admin_self_read" on public.admin_users
  for select using (auth.uid() = id);

-- Public read on active/singleton non-secret tables
create policy "public_read_site_settings" on public.site_settings
  for select using (true);
create policy "admin_write_site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_music_settings" on public.music_settings
  for select using (true);
create policy "admin_write_music_settings" on public.music_settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_memories" on public.memories
  for select using (is_active = true or public.is_admin());
create policy "admin_write_memories" on public.memories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_timeline" on public.timeline_events
  for select using (is_active = true or public.is_admin());
create policy "admin_write_timeline" on public.timeline_events
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public_read_letters" on public.letters
  for select using (is_active = true or public.is_admin());
create policy "admin_write_letters" on public.letters
  for all using (public.is_admin()) with check (public.is_admin());

-- surprise_settings: NEVER expose passphrase_hash directly to anon SELECT
create policy "admin_only_surprise_settings" on public.surprise_settings
  for all using (public.is_admin()) with check (public.is_admin());