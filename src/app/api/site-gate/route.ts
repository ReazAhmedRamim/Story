import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createGateToken, getSiteGateCookieName } from '@/lib/security/site-gate';

const schema = z.object({
  password: z.string().min(1).max(200),
});

export async function POST(req: NextRequest) {
  const expectedPassword = process.env.SITE_ACCESS_PASSWORD;
  const secret = process.env.SITE_COOKIE_SECRET;

  if (!expectedPassword || !secret) {
    return NextResponse.json(
      { error: 'Site access gate is not configured.' },
      { status: 500 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success || parsed.data.password !== expectedPassword) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  const token = await createGateToken(secret);
  const res = NextResponse.json({ ok: true });

  res.cookies.set(getSiteGateCookieName(), token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}