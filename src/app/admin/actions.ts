//action.ts

'use server';

import { revalidatePath } from 'next/cache';
import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireAdminUser } from '@/lib/auth/admin';
import { hashPassphrase } from '@/lib/security/passphrase';
import type { Database } from '@/types/database';

type ActionResult = { error?: string };
type AdminDb = SupabaseClient<Database>;

const siteSchema = z.object({
  partner_name: z.string().trim().min(1).max(80),
  sender_name: z.string().trim().min(1).max(80),
  anniversary_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timezone: z.string().trim().min(1).max(60),
  hero_heading: z.string().trim().min(1).max(140),
  hero_message: z.string().trim().min(1).max(800),
  header_subtitle: z.string().trim().min(1).max(140),
  footer_message: z.string().trim().min(1).max(140),
});

const musicSchema = z.object({
  enabled: z.boolean(),
  music_mode: z.enum(['ambient', 'uploaded']),
  audio_path: z.string().trim().max(300).nullable().optional(),
});

const memorySchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(120),
  caption: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(1500),
  image_path: z.string().trim().max(300).nullable().optional(),
  display_order: z.number().int().min(0).max(999),
  is_active: z.boolean(),
});

const timelineSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(2000),
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  image_path: z.string().trim().max(300).nullable().optional(),
  display_order: z.number().int().min(0).max(999),
  is_active: z.boolean(),
});

const letterSchema = z.object({
  id: z.string().uuid().optional(),
  envelope_label: z.string().trim().min(1).max(40),
  envelope_title: z.string().trim().min(1).max(120),
  letter_title: z.string().trim().min(1).max(160),
  letter_body: z.string().trim().min(1).max(6000),
  envelope_icon: z.string().trim().min(1).max(16),
  is_special: z.boolean(),
  audio_path: z.string().trim().max(300).nullable().optional(),
  display_order: z.number().int().min(0).max(999),
  is_active: z.boolean(),
});

const surpriseSchema = z.object({
  voucher_title: z.string().trim().min(1).max(140),
  voucher_message: z.string().trim().min(1).max(1200),
  validity_text: z.string().trim().min(1).max(100),
  redemption_message: z.string().trim().min(1).max(100),
  preview_enabled: z.boolean(),
  is_active: z.boolean(),
  new_passphrase: z.string().max(120).optional(),
});

function revalidateAll() {
  revalidatePath('/');
  revalidatePath('/admin');
}

async function getAuthedDb(): Promise<{ ok: true; db: AdminDb } | { ok: false }> {
  const auth = await requireAdminUser();
  if (!auth.ok) return { ok: false };
  return { ok: true, db: auth.supabase as unknown as AdminDb };
}

async function removeStorageObject(bucket: string, path: string | null | undefined) {
  if (!path) return;
  const auth = await getAuthedDb();
  if (!auth.ok) return;
  await auth.db.storage.from(bucket).remove([path]);
}

export async function saveSiteSettings(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = siteSchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid site settings input.' };

  const updatePayload: Database['public']['Tables']['site_settings']['Update'] = {
    ...parsed.data,
    updated_at: new Date().toISOString(),
  };

  const { error } = await auth.db
    .from('site_settings')
    .update(updatePayload)
    .eq('singleton_key', true);

  if (error) return { error: error.message };
  revalidateAll();
  return {};
}

export async function saveMusicSettings(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = musicSchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid music settings input.' };

  const nextAudioPath = parsed.data.audio_path || null;

  const { data: existing } = await auth.db
    .from('music_settings')
    .select('audio_path')
    .eq('singleton_key', true)
    .maybeSingle();

  if (existing?.audio_path && existing.audio_path !== nextAudioPath) {
    await removeStorageObject('background-music', existing.audio_path);
  }

  const updatePayload: Database['public']['Tables']['music_settings']['Update'] = {
    enabled: parsed.data.enabled,
    music_mode: parsed.data.music_mode,
    audio_path: nextAudioPath,
    updated_at: new Date().toISOString(),
  };

  const { error } = await auth.db
    .from('music_settings')
    .update(updatePayload)
    .eq('singleton_key', true);

  if (error) return { error: error.message };
  revalidateAll();
  return {};
}

export async function upsertMemory(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = memorySchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid memory input.' };

  const { id, ...rest } = parsed.data;
  const normalizedImagePath = rest.image_path || null;

  if (id) {
    const { data: prev } = await auth.db
      .from('memories')
      .select('image_path')
      .eq('id', id)
      .maybeSingle();

    if (prev?.image_path && prev.image_path !== normalizedImagePath) {
      await removeStorageObject('memory-photos', prev.image_path);
    }

    const updatePayload: Database['public']['Tables']['memories']['Update'] = {
      ...rest,
      image_path: normalizedImagePath,
      updated_at: new Date().toISOString(),
    };

    const { error } = await auth.db.from('memories').update(updatePayload).eq('id', id);
    if (error) return { error: error.message };
  } else {
    const insertPayload: Database['public']['Tables']['memories']['Insert'] = {
      ...rest,
      image_path: normalizedImagePath,
    };

    const { error } = await auth.db.from('memories').insert(insertPayload);
    if (error) return { error: error.message };
  }

  revalidateAll();
  return {};
}

export async function deleteMemory(id: string): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const { data: prev } = await auth.db
    .from('memories')
    .select('image_path')
    .eq('id', id)
    .maybeSingle();

  const { error } = await auth.db.from('memories').delete().eq('id', id);
  if (error) return { error: error.message };

  await removeStorageObject('memory-photos', prev?.image_path);
  revalidateAll();
  return {};
}

export async function upsertTimelineEvent(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = timelineSchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid timeline event input.' };

  const { id, ...rest } = parsed.data;
  const normalizedImagePath = rest.image_path || null;

  if (id) {
    const { data: prev } = await auth.db
      .from('timeline_events')
      .select('image_path')
      .eq('id', id)
      .maybeSingle();

    if (prev?.image_path && prev.image_path !== normalizedImagePath) {
      await removeStorageObject('timeline-photos', prev.image_path);
    }

    const updatePayload: Database['public']['Tables']['timeline_events']['Update'] = {
      ...rest,
      image_path: normalizedImagePath,
      updated_at: new Date().toISOString(),
    };

    const { error } = await auth.db
      .from('timeline_events')
      .update(updatePayload)
      .eq('id', id);
    if (error) return { error: error.message };
  } else {
    const insertPayload: Database['public']['Tables']['timeline_events']['Insert'] = {
      ...rest,
      image_path: normalizedImagePath,
    };

    const { error } = await auth.db.from('timeline_events').insert(insertPayload);
    if (error) return { error: error.message };
  }

  revalidateAll();
  return {};
}

export async function deleteTimelineEvent(id: string): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const { data: prev } = await auth.db
    .from('timeline_events')
    .select('image_path')
    .eq('id', id)
    .maybeSingle();

  const { error } = await auth.db.from('timeline_events').delete().eq('id', id);
  if (error) return { error: error.message };

  await removeStorageObject('timeline-photos', prev?.image_path);
  revalidateAll();
  return {};
}

export async function upsertLetter(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = letterSchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid letter input.' };

  const { id, ...rest } = parsed.data;
  const normalizedAudioPath = rest.audio_path || null;

  if (id) {
    const { data: prev } = await auth.db
      .from('letters')
      .select('audio_path')
      .eq('id', id)
      .maybeSingle();

    if (prev?.audio_path && prev.audio_path !== normalizedAudioPath) {
      await removeStorageObject('letter-audio', prev.audio_path);
    }

    const updatePayload: Database['public']['Tables']['letters']['Update'] = {
      ...rest,
      audio_path: normalizedAudioPath,
      updated_at: new Date().toISOString(),
    };

    const { error } = await auth.db.from('letters').update(updatePayload).eq('id', id);
    if (error) return { error: error.message };
  } else {
    const insertPayload: Database['public']['Tables']['letters']['Insert'] = {
      ...rest,
      audio_path: normalizedAudioPath,
    };

    const { error } = await auth.db.from('letters').insert(insertPayload);
    if (error) return { error: error.message };
  }

  revalidateAll();
  return {};
}

export async function deleteLetter(id: string): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const { data: prev } = await auth.db
    .from('letters')
    .select('audio_path')
    .eq('id', id)
    .maybeSingle();

  const { error } = await auth.db.from('letters').delete().eq('id', id);
  if (error) return { error: error.message };

  await removeStorageObject('letter-audio', prev?.audio_path);
  revalidateAll();
  return {};
}

export async function saveSurpriseSettings(input: unknown): Promise<ActionResult> {
  const auth = await getAuthedDb();
  if (!auth.ok) return { error: 'Unauthorized' };

  const parsed = surpriseSchema.safeParse(input);
  if (!parsed.success) return { error: 'Invalid surprise settings input.' };

  const updatePayload: Database['public']['Tables']['surprise_settings']['Update'] = {
    voucher_title: parsed.data.voucher_title,
    voucher_message: parsed.data.voucher_message,
    validity_text: parsed.data.validity_text,
    redemption_message: parsed.data.redemption_message,
    preview_enabled: parsed.data.preview_enabled,
    is_active: parsed.data.is_active,
    updated_at: new Date().toISOString(),
  };

  if (parsed.data.new_passphrase && parsed.data.new_passphrase.trim().length > 0) {
    updatePayload.passphrase_hash = hashPassphrase(parsed.data.new_passphrase.trim());
  }

  const { error } = await auth.db
    .from('surprise_settings')
    .update(updatePayload)
    .eq('singleton_key', true);

  if (error) return { error: error.message };
  revalidateAll();
  return {};
}