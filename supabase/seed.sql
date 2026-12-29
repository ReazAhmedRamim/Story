-- supabase/seed.sql
-- Safe to re-run: updates singleton rows and seeds initial content only if empty.

update public.site_settings
set
  partner_name = 'Marziya Mazid ❤️',
  sender_name = 'Reaz Ahmed',
  anniversary_date = '2022-12-30',
  timezone = 'Asia/Dhaka',
  hero_heading = 'Every Day With You',
  hero_message = 'A little corner of the internet made just for you—filled with our favorite memories, handwritten notes, and a small surprise waiting at the end.',
  header_subtitle = '— Happy Anniversary, My Love Marziya Mazid',
  footer_message = 'Made with love — Happy Anniversary',
  updated_at = now()
where singleton_key = true;

update public.music_settings
set
  enabled = true,
  music_mode = 'ambient',
  audio_path = null,
  updated_at = now()
where singleton_key = true;

-- Placeholder hash for local seeding only; rotate to a real scrypt hash via /admin -> Surprise.
update public.surprise_settings
set
  voucher_title = 'A Night Just For Us',
  voucher_message = 'Redeem this for a candlelit dinner at your favorite spot, dessert of your choice, and my undivided attention all night long. Happy Anniversary, my love.',
  validity_text = 'Valid: Forever',
  redemption_message = 'Cost: One Hug',
  preview_enabled = false,
  is_active = true,
  updated_at = now()
where singleton_key = true;

insert into public.memories (title, caption, description, image_path, display_order, is_active)
select * from (
  values
    (
      'Golden Hour With You',
      'Golden hour with you',
      'The sky was painting itself in terracotta and gold, and all I could think about was how lucky I was to be standing right beside you watching it.',
      null,
      0,
      true
    ),
    (
      'Our Favorite Coffee Date',
      'Our favorite coffee date',
      'Two warm cups, zero rush, and hours that felt like minutes. You always make the simplest mornings feel like a holiday.',
      null,
      1,
      true
    ),
    (
      'Late Night Walks & Talks',
      'Late night walks & talks',
      'Talking about everything and nothing at all while the rest of the world was asleep. Still my favorite therapy.',
      null,
      2,
      true
    ),
    (
      'Still My Favorite Person',
      'Still my favorite person',
      'No matter how many seasons pass, choosing you is the easiest and best decision I make every single day.',
      null,
      3,
      true
    )
) as v(title, caption, description, image_path, display_order, is_active)
where not exists (select 1 from public.memories);

insert into public.timeline_events (title, description, event_date, image_path, display_order, is_active)
select * from (
  values
    (
      'Where It All Began',
      'I still remember the exact feeling when we first really talked. Everything felt effortless, warm, and strangely familiar—like I had been waiting to meet you my whole life.',
      date '2022-12-30',
      null,
      0,
      true
    ),
    (
      'First Coffee Date',
      'We sat across from each other over coffee and completely lost track of time. When we finally looked up, hours had vanished—and I knew I wanted a thousand more dates just like that.',
      date '2023-01-08',
      null,
      1,
      true
    ),
    (
      'That Unforgettable Evening',
      'Between the jokes that only we understand and the quiet moments in between, that evening reminded me that home isn''t a place—it''s wherever I''m holding your hand.',
      date '2024-06-20',
      null,
      2,
      true
    ),
    (
      'Where We Are Today',
      'Looking back at everything we''ve built and every little moment we''ve shared makes me so excited for our future. Happy Anniversary to my favorite person.',
      date '2026-12-30',
      null,
      3,
      true
    )
) as v(title, description, event_date, image_path, display_order, is_active)
where not exists (select 1 from public.timeline_events);

insert into public.letters (
  envelope_label,
  envelope_title,
  letter_title,
  letter_body,
  envelope_icon,
  is_special,
  audio_path,
  display_order,
  is_active
)
select * from (
  values
    (
      'Open when...',
      'you miss me',
      'Whenever Distance Feels Heavy',
      'Close your eyes for a second and remember the last time I hugged you tight. Distance and busy schedules are only temporary, my love. Even when I''m not right next to you, you''re the first thought in the morning and the last one before I sleep.',
      '♥',
      false,
      null,
      0,
      true
    ),
    (
      'Open when...',
      'you''re having a stressful day',
      'A Quiet Reminder',
      'Take a deep breath. You do not have to carry everything at once. You are stronger, kinder, and more capable than you give yourself credit for—and I am always in your corner, ready to listen, make you tea, or just sit with you in peace.',
      '✿',
      false,
      null,
      1,
      true
    ),
    (
      'Open when...',
      'you need a good laugh',
      'Our Unhinged Archive',
      'Just reminding you of all our completely unhinged inside jokes that make zero sense to anyone else. Thank you for laughing at my worst jokes and for having the most contagious smile in the entire room.',
      '★',
      false,
      null,
      2,
      true
    ),
    (
      'Open when...',
      'you want to remember our first date',
      'Before We Knew',
      'I still remember how nervous and excited I was right before seeing you. All of that melted away the moment you smiled. I had no idea that one simple date would become the start of my favorite story.',
      '☕',
      false,
      null,
      3,
      true
    ),
    (
      'Open when...',
      'you need to know why I love you',
      'Every Little Detail',
      'I love the way your eyes light up when you talk about things you care about. I love your warmth, your patience, your little habits, and the way you make ordinary days feel golden. You are genuinely my favorite human.',
      '♡',
      false,
      null,
      4,
      true
    ),
    (
      'Open when...',
      'you are ready for your anniversary surprise!',
      'The Ribbon Envelope',
      'You found the special envelope! Scroll right down to the Surprise section below and enter our secret passphrase to claim your anniversary voucher. Happy Anniversary!',
      '🎁',
      true,
      null,
      5,
      true
    )
) as v(
  envelope_label,
  envelope_title,
  letter_title,
  letter_body,
  envelope_icon,
  is_special,
  audio_path,
  display_order,
  is_active
)
where not exists (select 1 from public.letters);