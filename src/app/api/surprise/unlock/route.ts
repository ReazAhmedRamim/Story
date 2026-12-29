import { NextRequest, NextResponse } from 'next/server';
import { createClient as createServiceClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { verifyPassphrase } from '@/lib/security/passphrase';

const unlockSchema = z.object({
  passphrase: z.string().max(120).optional(),
  preview: z.boolean().optional(),
});

const attempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 8) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many attempts. Please wait a minute.' },
      { status: 429 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: 'Server surprise configuration is incomplete.' },
      { status: 500 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = unlockSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const adminClient = createServiceClient(supabaseUrl, serviceRoleKey);

  const { data, error } = await adminClient
    .from('surprise_settings')
    .select(
      'voucher_title, voucher_message, validity_text, redemption_message, passphrase_hash, preview_enabled, is_active'
    )
    .eq('singleton_key', true)
    .single();

  if (error || !data || !data.is_active) {
    return NextResponse.json({ error: 'Surprise is currently unavailable.' }, { status: 404 });
  }

  const isPreviewAllowed = Boolean(parsed.data.preview && data.preview_enabled);
  const isPassphraseValid =
    typeof parsed.data.passphrase === 'string' &&
    parsed.data.passphrase.length > 0 &&
    verifyPassphrase(parsed.data.passphrase, data.passphrase_hash);

  if (!isPreviewAllowed && !isPassphraseValid) {
    return NextResponse.json({ error: 'That passphrase did not match.' }, { status: 401 });
  }

  const { data: signed, error: signedError } = await adminClient.storage
    .from('surprise-media')
    .createSignedUrl('anniversary-card.jpeg', 60 * 15);

  if (signedError) {
    return NextResponse.json(
      { error: 'Voucher unlocked, but the anniversary card could not be loaded.' },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      voucher: {
        title: data.voucher_title,
        message: data.voucher_message,
        validity: data.validity_text,
        redemption: data.redemption_message,
        isPreview: isPreviewAllowed && !isPassphraseValid,
        cardUrl: signed?.signedUrl ?? null,
      },
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}