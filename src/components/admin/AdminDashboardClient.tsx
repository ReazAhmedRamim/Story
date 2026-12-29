// src/components/admin/AdminDashboardClient.tsx
'use client';


import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  deleteLetter,
  deleteMemory,
  deleteTimelineEvent,
  saveMusicSettings,
  saveSiteSettings,
  saveSurpriseSettings,
  upsertLetter,
  upsertMemory,
  upsertTimelineEvent,
} from '@/app/admin/actions';
import { MediaUploader } from './MediaUploader';
import type {
  LetterRow,
  MemoryRow,
  MusicSettingsRow,
  SiteSettingsRow,
  SurpriseSettingsRow,
  TimelineEventRow,
} from '@/types/database';

type Tab = 'settings' | 'memories' | 'timeline' | 'letters' | 'surprise';

export function AdminDashboardClient({
  site,
  music,
  memories,
  timeline,
  letters,
  surprise,
}: {
  site: SiteSettingsRow;
  music: MusicSettingsRow;
  memories: MemoryRow[];
  timeline: TimelineEventRow[];
  letters: LetterRow[];
  surprise: SurpriseSettingsRow;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('settings');
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const [siteForm, setSiteForm] = useState(site);
  const [musicForm, setMusicForm] = useState(music);
  const [surpriseForm, setSurpriseForm] = useState({
    voucher_title: surprise.voucher_title,
    voucher_message: surprise.voucher_message,
    validity_text: surprise.validity_text,
    redemption_message: surprise.redemption_message,
    preview_enabled: surprise.preview_enabled,
    is_active: surprise.is_active,
    new_passphrase: '',
  });

  const [memForm, setMemForm] = useState({
    title: '',
    caption: '',
    description: '',
    image_path: '' as string | null,
    display_order: memories.length,
    is_active: true,
  });

  const [timeForm, setTimeForm] = useState({
    title: '',
    description: '',
    event_date: new Date().toISOString().slice(0, 10),
    image_path: '' as string | null,
    display_order: timeline.length,
    is_active: true,
  });

  const [letterForm, setLetterForm] = useState({
    envelope_label: 'Open when...',
    envelope_title: '',
    letter_title: '',
    letter_body: '',
    envelope_icon: '♡',
    is_special: false,
    audio_path: '' as string | null,
    display_order: letters.length,
    is_active: true,
  });

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  return (
    <div className="min-h-screen px-4 sm:px-8 py-8 max-w-6xl mx-auto space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-paper border border-borderwarm p-5">
        <div>
          <span className="font-script text-2xl text-terracotta">Our Story</span>
          <h1 className="font-serif text-2xl font-semibold text-charcoal">Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
  href="/"
  className="px-4 py-2 rounded-full bg-cream text-xs font-medium text-charcoal"
>
  View Site
</Link>
          <button
            type="button"
            onClick={signOut}
            className="px-4 py-2 rounded-full bg-terracotta text-paper text-xs font-medium"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {(['settings', 'memories', 'timeline', 'letters', 'surprise'] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTab(t);
              setStatus(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-medium capitalize border ${
              tab === t
                ? 'bg-terracotta text-paper border-terracotta'
                : 'bg-paper text-charcoal border-borderwarm'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {status && (
        <div className="rounded-xl bg-cream border border-borderwarm px-4 py-3 text-sm text-terracotta">
          {status}
        </div>
      )}

      {tab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startTransition(async () => {
                const res = await saveSiteSettings(siteForm);
                setStatus(res.error ?? 'Site settings saved.');
              });
            }}
            className="rounded-2xl bg-paper border border-borderwarm p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-semibold">Site & Hero Personalization</h2>
            <input
              value={siteForm.partner_name}
              onChange={(e) => setSiteForm({ ...siteForm, partner_name: e.target.value })}
              placeholder="Partner name"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={siteForm.sender_name}
              onChange={(e) => setSiteForm({ ...siteForm, sender_name: e.target.value })}
              placeholder="Sender name"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              type="date"
              value={siteForm.anniversary_date}
              onChange={(e) => setSiteForm({ ...siteForm, anniversary_date: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={siteForm.timezone}
              onChange={(e) => setSiteForm({ ...siteForm, timezone: e.target.value })}
              placeholder="Timezone (e.g. Asia/Dhaka)"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={siteForm.header_subtitle}
              onChange={(e) => setSiteForm({ ...siteForm, header_subtitle: e.target.value })}
              placeholder="Header subtitle"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={siteForm.hero_heading}
              onChange={(e) => setSiteForm({ ...siteForm, hero_heading: e.target.value })}
              placeholder="Hero heading"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <textarea
              rows={3}
              value={siteForm.hero_message}
              onChange={(e) => setSiteForm({ ...siteForm, hero_message: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={siteForm.footer_message}
              onChange={(e) => setSiteForm({ ...siteForm, footer_message: e.target.value })}
              placeholder="Footer message"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
              Save Settings
            </button>
          </form>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              startTransition(async () => {
                const res = await saveMusicSettings(musicForm);
                setStatus(res.error ?? 'Music settings saved.');
              });
            }}
            className="rounded-2xl bg-paper border border-borderwarm p-6 space-y-3 h-fit"
          >
            <h2 className="font-serif text-xl font-semibold">Background Music</h2>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={musicForm.enabled}
                onChange={(e) => setMusicForm({ ...musicForm, enabled: e.target.checked })}
              />
              Enable music toggle
            </label>
            <select
              value={musicForm.music_mode}
              onChange={(e) =>
                setMusicForm({
                  ...musicForm,
                  music_mode: e.target.value as 'ambient' | 'uploaded',
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            >
              <option value="ambient">Synthesized Ambient Chords</option>
              <option value="uploaded">Uploaded Track</option>
            </select>
            <MediaUploader
              bucket="background-music"
              accept="audio/mpeg,audio/mp4,audio/wav,audio/ogg"
              maxBytes={10 * 1024 * 1024}
              currentPath={musicForm.audio_path}
              onUploaded={(path) => setMusicForm({ ...musicForm, audio_path: path })}
            />
            <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
              Save Music
            </button>
          </form>
        </div>
      )}

      {tab === 'memories' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startTransition(async () => {
                const res = await upsertMemory(memForm);
                setStatus(res.error ?? 'Memory added.');
                if (!res.error) {
                  setMemForm({
                    title: '',
                    caption: '',
                    description: '',
                    image_path: '',
                    display_order: memories.length + 1,
                    is_active: true,
                  });
                }
              });
            }}
            className="rounded-2xl bg-paper border border-borderwarm p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-semibold">Add Polaroid Memory</h2>
            <input
              required
              value={memForm.title}
              onChange={(e) => setMemForm({ ...memForm, title: e.target.value })}
              placeholder="Title"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              required
              value={memForm.caption}
              onChange={(e) => setMemForm({ ...memForm, caption: e.target.value })}
              placeholder="Handwritten caption"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <textarea
              required
              rows={3}
              value={memForm.description}
              onChange={(e) => setMemForm({ ...memForm, description: e.target.value })}
              placeholder="Memory description"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <MediaUploader
              bucket="memory-photos"
              accept="image/jpeg,image/png,image/webp"
              maxBytes={5 * 1024 * 1024}
              currentPath={memForm.image_path}
              onUploaded={(path) => setMemForm({ ...memForm, image_path: path })}
            />
            <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
              Save Memory
            </button>
          </form>

          <div className="space-y-3">
            {memories.map((m) => (
              <div key={m.id} className="rounded-2xl bg-paper border border-borderwarm p-4 flex justify-between gap-4">
                <div>
                  <p className="font-serif font-semibold">{m.title}</p>
                  <p className="text-xs text-muted">{m.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    startTransition(async () => {
                      const res = await deleteMemory(m.id);
                      setStatus(res.error ?? 'Memory deleted.');
                    })
                  }
                  className="text-xs text-terracotta underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'timeline' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startTransition(async () => {
                const res = await upsertTimelineEvent(timeForm);
                setStatus(res.error ?? 'Milestone added.');
              });
            }}
            className="rounded-2xl bg-paper border border-borderwarm p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-semibold">Add Timeline Milestone</h2>
            <input
              required
              value={timeForm.title}
              onChange={(e) => setTimeForm({ ...timeForm, title: e.target.value })}
              placeholder="Milestone title"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              type="date"
              required
              value={timeForm.event_date}
              onChange={(e) => setTimeForm({ ...timeForm, event_date: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <textarea
              required
              rows={3}
              value={timeForm.description}
              onChange={(e) => setTimeForm({ ...timeForm, description: e.target.value })}
              placeholder="Story note"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <MediaUploader
              bucket="timeline-photos"
              accept="image/jpeg,image/png,image/webp"
              maxBytes={5 * 1024 * 1024}
              currentPath={timeForm.image_path}
              onUploaded={(path) => setTimeForm({ ...timeForm, image_path: path })}
            />
            <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
              Save Milestone
            </button>
          </form>

          <div className="space-y-3">
            {timeline.map((ev) => (
              <div key={ev.id} className="rounded-2xl bg-paper border border-borderwarm p-4 flex justify-between gap-4">
                <div>
                  <p className="font-serif font-semibold">{ev.title}</p>
                  <p className="text-xs text-muted">{ev.event_date}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    startTransition(async () => {
                      const res = await deleteTimelineEvent(ev.id);
                      setStatus(res.error ?? 'Milestone deleted.');
                    })
                  }
                  className="text-xs text-terracotta underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'letters' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startTransition(async () => {
                const res = await upsertLetter(letterForm);
                setStatus(res.error ?? 'Letter saved.');
              });
            }}
            className="rounded-2xl bg-paper border border-borderwarm p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-semibold">Add &ldquo;Open When...&rdquo; Letter</h2>
            <input
              required
              value={letterForm.envelope_title}
              onChange={(e) => setLetterForm({ ...letterForm, envelope_title: e.target.value })}
              placeholder="Envelope title (e.g. you miss me)"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              required
              value={letterForm.letter_title}
              onChange={(e) => setLetterForm({ ...letterForm, letter_title: e.target.value })}
              placeholder="Letter heading"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <input
              value={letterForm.envelope_icon}
              onChange={(e) => setLetterForm({ ...letterForm, envelope_icon: e.target.value })}
              placeholder="Wax seal icon (e.g. ♥)"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={letterForm.is_special}
                onChange={(e) => setLetterForm({ ...letterForm, is_special: e.target.checked })}
              />
              Special red-ribbon envelope
            </label>
            <textarea
              required
              rows={4}
              value={letterForm.letter_body}
              onChange={(e) => setLetterForm({ ...letterForm, letter_body: e.target.value })}
              placeholder="Letter body"
              className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
            />
            <MediaUploader
              bucket="letter-audio"
              accept="audio/mpeg,audio/mp4,audio/wav,audio/ogg"
              maxBytes={15 * 1024 * 1024}
              currentPath={letterForm.audio_path}
              onUploaded={(path) => setLetterForm({ ...letterForm, audio_path: path })}
            />
            <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
              Save Letter
            </button>
          </form>

          <div className="space-y-3">
            {letters.map((l) => (
              <div key={l.id} className="rounded-2xl bg-paper border border-borderwarm p-4 flex justify-between gap-4">
                <div>
                  <p className="font-serif font-semibold">
                    {l.envelope_label} {l.envelope_title}
                  </p>
                  <p className="text-xs text-muted">{l.audio_path ? 'Voice note attached' : 'Text only'}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    startTransition(async () => {
                      const res = await deleteLetter(l.id);
                      setStatus(res.error ?? 'Letter deleted.');
                    })
                  }
                  className="text-xs text-terracotta underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'surprise' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            startTransition(async () => {
              const res = await saveSurpriseSettings(surpriseForm);
              setStatus(res.error ?? 'Surprise voucher saved.');
              setSurpriseForm((prev) => ({ ...prev, new_passphrase: '' }));
            });
          }}
          className="max-w-xl rounded-2xl bg-paper border border-borderwarm p-6 space-y-3"
        >
          <h2 className="font-serif text-xl font-semibold">Surprise Voucher & Passphrase</h2>
          <input
            value={surpriseForm.voucher_title}
            onChange={(e) => setSurpriseForm({ ...surpriseForm, voucher_title: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
          />
          <textarea
            rows={3}
            value={surpriseForm.voucher_message}
            onChange={(e) => setSurpriseForm({ ...surpriseForm, voucher_message: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
          />
          <input
            value={surpriseForm.validity_text}
            onChange={(e) => setSurpriseForm({ ...surpriseForm, validity_text: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
          />
          <input
            value={surpriseForm.redemption_message}
            onChange={(e) => setSurpriseForm({ ...surpriseForm, redemption_message: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
          />
          <input
            type="password"
            value={surpriseForm.new_passphrase}
            onChange={(e) => setSurpriseForm({ ...surpriseForm, new_passphrase: e.target.value })}
            placeholder="Set/rotate passphrase (leave blank to keep)"
            className="w-full px-3 py-2 rounded-xl bg-parchment border border-borderwarm text-sm"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={surpriseForm.preview_enabled}
              onChange={(e) => setSurpriseForm({ ...surpriseForm, preview_enabled: e.target.checked })}
            />
            Allow public preview unlock button
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={surpriseForm.is_active}
              onChange={(e) => setSurpriseForm({ ...surpriseForm, is_active: e.target.checked })}
            />
            Voucher active
          </label>
          <button disabled={isPending} className="px-5 py-2 rounded-full bg-terracotta text-paper text-sm">
            Save Surprise
          </button>
        </form>
      )}
    </div>
  );
}