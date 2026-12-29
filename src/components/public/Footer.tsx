'use client';

import { useSyncExternalStore } from 'react';
import type { SiteSettingsRow } from '@/types/database';

const emptySubscribe = () => () => {};

function getDaysSince(anniversaryDate: string): number | null {
  const startUtc = Date.parse(`${anniversaryDate}T00:00:00Z`);
  if (Number.isNaN(startUtc)) return null;
  return Math.max(0, Math.floor((Date.now() - startUtc) / 86_400_000));
}

export function Footer({ settings }: { settings: SiteSettingsRow }) {
  const days = useSyncExternalStore(
    emptySubscribe,
    () => getDaysSince(settings.anniversary_date),
    () => null
  );

  return (
    <footer className="bg-paper border-t border-borderwarm py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <p className="font-script text-3xl text-terracotta">
          {settings.partner_name}
        </p>
        <p className="text-sm text-charcoal/80">{settings.footer_message}</p>
        <p className="text-xs text-muted" suppressHydrationWarning>
          {days !== null
            ? `${days.toLocaleString()} days since ${settings.anniversary_date} • Crafted by ${settings.sender_name}`
            : `Since ${settings.anniversary_date} • Crafted by ${settings.sender_name}`}
        </p>
        <div className="pt-2">
          <a
            href="#top"
            className="text-xs uppercase tracking-widest text-terracotta hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}