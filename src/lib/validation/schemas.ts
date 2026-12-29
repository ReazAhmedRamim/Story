// src/lib/validation/schemas.ts
import { z } from 'zod';

export const siteSettingsSchema = z.object({
  partner_name: z.string().trim().min(1).max(80),
  sender_name: z.string().trim().min(1).max(80),
  anniversary_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timezone: z.string().trim().min(1).max(64).default('Asia/Dhaka'),
  hero_heading: z.string().trim().min(1).max(120),
  hero_message: z.string().trim().min(1).max(500),
  header_subtitle: z.string().trim().min(1).max(120),
  footer_message: z.string().trim().min(1).max(200),
});

export const memorySchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(120),
  caption: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(1000),
  image_path: z.string().trim().nullable().optional(),
  display_order: z.coerce.number().int().min(0).max(999),
  is_active: z.boolean().default(true),
});

export const timelineSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(1500),
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  image_path: z.string().trim().nullable().optional(),
  display_order: z.coerce.number().int().min(0).max(999),
  is_active: z.boolean().default(true),
});

export const letterSchema = z.object({
  id: z.string().uuid().optional(),
  envelope_title: z.string().trim().min(1).max(120),
  envelope_label: z.string().trim().min(1).max(60).default('Open when...'),
  letter_title: z.string().trim().min(1).max(140),
  letter_body: z.string().trim().min(1).max(4000),
  envelope_icon: z.string().trim().min(1).max(12).default('♡'),
  is_special: z.boolean().default(false),
  audio_path: z.string().trim().nullable().optional(),
  display_order: z.coerce.number().int().min(0).max(999),
  is_active: z.boolean().default(true),
});

export const musicSettingsSchema = z.object({
  enabled: z.boolean(),
  music_mode: z.enum(['ambient', 'uploaded']),
  audio_path: z.string().trim().nullable().optional(),
});

export const surpriseSettingsSchema = z.object({
  voucher_title: z.string().trim().min(1).max(140),
  voucher_message: z.string().trim().min(1).max(1000),
  validity_text: z.string().trim().min(1).max(120),
  redemption_message: z.string().trim().min(1).max(120),
  preview_enabled: z.boolean(),
  is_active: z.boolean(),
  new_passphrase: z.string().trim().max(120).optional(),
});