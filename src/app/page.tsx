//page.tsx

import { createClient } from '@/lib/supabase/server';
import { Header } from '@/components/public/Header';
import { HeroSection } from '@/components/public/HeroSection';
import { TimelineSection } from '@/components/public/TimelineSection';
import { LettersSection } from '@/components/public/LettersSection';
import { SurpriseSection } from '@/components/public/SurpriseSection';
import { Footer } from '@/components/public/Footer';
import type {
  LetterRow,
  MemoryRow,
  MusicSettingsRow,
  SiteSettingsRow,
  TimelineEventRow,
} from '@/types/database';

export const dynamic = 'force-dynamic';

const fallbackSite: SiteSettingsRow = {
  singleton_key: true,
  partner_name: 'Marziya Mazid ❤️',
  sender_name: 'Reaz Ahmed',
  anniversary_date: '2022-12-30',
  timezone: 'Asia/Dhaka',
  hero_heading: 'Four Years of Calling You Home',
  hero_message:
    'I carved out this quiet little corner of the world just for you, Marziya—to hold the memories I never want to fade, the words I sometimes leave unsaid, and the endless gratitude I carry for walking through life with you.',
  header_subtitle: '— Happy 4th Anniversary, My Heart',
  footer_message: 'Still falling for you, every single day — Forever Yours, Reaz',
  updated_at: new Date(0).toISOString(),
};

export default async function HomePage() {
  const supabase = await createClient();

  const [siteRes, musicRes, memoriesRes, timelineRes, lettersRes, surpriseRes] =
    await Promise.all([
      supabase.from('site_settings').select('*').eq('singleton_key', true).maybeSingle(),
      supabase.from('music_settings').select('*').eq('singleton_key', true).maybeSingle(),
      supabase
        .from('memories')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('timeline_events')
        .select('*')
        .eq('is_active', true)
        .order('event_date', { ascending: true })
        .order('display_order', { ascending: true }),
      supabase
        .from('letters')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('surprise_settings')
        .select('preview_enabled, is_active')
        .eq('singleton_key', true)
        .maybeSingle(),
    ]);

  const site = (siteRes.data as SiteSettingsRow | null) ?? fallbackSite;
  const music = (musicRes.data as MusicSettingsRow | null) ?? null;
  const memories = (memoriesRes.data as MemoryRow[] | null) ?? [];
  const timeline = (timelineRes.data as TimelineEventRow[] | null) ?? [];
  const letters = (lettersRes.data as LetterRow[] | null) ?? [];
  const surprise = surpriseRes.data as {
    preview_enabled?: boolean;
    is_active?: boolean;
  } | null;

  const previewEnabled = Boolean(surprise?.is_active && surprise?.preview_enabled);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-parchment text-charcoal">
      <Header subtitle={site.header_subtitle} musicSettings={music} />
      <main className="flex-1">
        <HeroSection settings={site} memories={memories} />
        <TimelineSection events={timeline} />
        <LettersSection
          letters={letters}
          partnerName={site.partner_name}
          senderName={site.sender_name}
        />
        <SurpriseSection previewEnabled={previewEnabled} />
      </main>
      <Footer settings={site} />
    </div>
  );
}