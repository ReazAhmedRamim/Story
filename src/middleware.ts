import { NextRequest, NextResponse } from 'next/server';
import { getSiteGateCookieName, verifyGateToken } from '@/lib/security/site-gate';

const PUBLIC_PATHS = ['/unlock', '/api/site-gate'];

export async function middleware(req: NextRequest) {
  const secret = process.env.SITE_COOKIE_SECRET;
  const password = process.env.SITE_ACCESS_PASSWORD;

  // If env vars are not set locally, do not block dev.
  if (!secret || !password) {
    return NextResponse.next();
  }

  const { pathname } = req.nextUrl;
  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  const token = req.cookies.get(getSiteGateCookieName())?.value;
  const valid = await verifyGateToken(token, secret);
  if (valid) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const unlockUrl = req.nextUrl.clone();
  unlockUrl.pathname = '/unlock';
  unlockUrl.searchParams.set('next', pathname);
  return NextResponse.redirect(unlockUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};