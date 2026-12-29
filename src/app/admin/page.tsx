import { redirect } from 'next/navigation';
import { requireAdminUser } from '@/lib/auth/admin';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import type {
  LetterRow,
  MemoryRow,
  MusicSettingsRow,
  SiteSettingsRow,
  SurpriseSettingsRow,
  TimelineEventRow,
} from '@/types/database';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const auth = await requireAdminUser();
  if (!auth.ok) {
    redirect('/admin/login');
  }

  const { supabase } = auth;

  const [siteRes, musicRes, memoriesRes, timelineRes, lettersRes, surpriseRes] =
    await Promise.all([
      supabase.from('site_settings').select('*').eq('singleton_key', true).maybeSingle(),
      supabase.from('music_settings').select('*').eq('singleton_key', true).maybeSingle(),
      supabase.from('memories').select('*').order('display_order', { ascending: true }),
      supabase.from('timeline_events').select('*').order('display_order', { ascending: true }),
      supabase.from('letters').select('*').order('display_order', { ascending: true }),
      supabase.from('surprise_settings').select('*').eq('singleton_key', true).maybeSingle(),
    ]);

  const site: SiteSettingsRow = siteRes.data ?? {
    singleton_key: true,
    partner_name: 'Marziya Mazid ❤️',
    sender_name: 'Reaz Ahmed',
    anniversary_date: '2022-12-30',
    timezone: 'Asia/Dhaka',
    hero_heading: 'Four Years of Calling You Home',
    hero_message: '',
    header_subtitle: '— Happy 4th Anniversary, My Heart',
    footer_message: 'Still falling for you, every single day — Forever Yours, Reaz',
    updated_at: new Date(0).toISOString(),
  };

  const music: MusicSettingsRow = musicRes.data ?? {
    singleton_key: true,
    enabled: true,
    music_mode: 'ambient',
    audio_path: null,
    updated_at: new Date(0).toISOString(),
  };

  const surprise: SurpriseSettingsRow = surpriseRes.data ?? {
    singleton_key: true,
    voucher_title: 'An Evening Where Time Stops For Us',
    voucher_message: '',
    validity_text: 'Valid: For Every Lifetime',
    redemption_message: 'Cost: Just Your Hand in Mine',
    passphrase_hash: '',
    preview_enabled: false,
    is_active: true,
    updated_at: new Date(0).toISOString(),
  };

  return (
    <AdminDashboardClient
      site={site}
      music={music}
      memories={(memoriesRes.data ?? []) as MemoryRow[]}
      timeline={(timelineRes.data ?? []) as TimelineEventRow[]}
      letters={(lettersRes.data ?? []) as LetterRow[]}
      surprise={surprise}
    />
  );
}