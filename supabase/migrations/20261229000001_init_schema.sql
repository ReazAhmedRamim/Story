create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  partner_name text not null default 'My Love',
  sender_name text not null default 'Yours Always',
  anniversary_date date not null default '2023-10-14',
  timezone text not null default 'UTC',
  hero_heading text not null default 'Every Day With You',
  hero_message text not null default 'A little corner of the internet made just for you.',
  header_subtitle text not null default '— Happy Anniversary, My Love',
  footer_message text not null default 'Made with love — Happy Anniversary',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.music_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  enabled boolean not null default true,
  music_mode text not null default 'ambient' check (music_mode in ('ambient', 'uploaded')),
  audio_path text,
  updated_at timestamptz not null default now()
);

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  description text not null,
  image_path text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_memories_order on public.memories (is_active, display_order);

create table if not exists public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  event_date date not null,
  image_path text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_timeline_order on public.timeline_events (is_active, event_date, display_order);

create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  envelope_title text not null,
  envelope_label text not null default 'Open when...',
  letter_title text not null,
  letter_body text not null,
  envelope_icon text not null default '♡',
  is_special boolean not null default false,
  audio_path text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_letters_order on public.letters (is_active, display_order);

create table if not exists public.surprise_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  voucher_title text not null default 'A Night Just For Us',
  voucher_message text not null default 'Redeem this for a candlelit dinner at your favorite spot.',
  validity_text text not null default 'Valid: Forever',
  redemption_message text not null default 'Cost: One Hug',
  passphrase_hash text not null,
  preview_enabled boolean not null default false,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- Seed singleton rows (replace passphrase_hash via admin dashboard after setup)
insert into public.site_settings (id) values (gen_random_uuid()) on conflict do nothing;
insert into public.music_settings (id) values (gen_random_uuid()) on conflict do nothing;
insert into public.surprise_settings (passphrase_hash)
values ('initial_salt:0000000000000000')
on conflict do nothing;