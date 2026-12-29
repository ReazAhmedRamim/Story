// src/components/public/RelationshipCounter.tsx
'use client';

import { useEffect, useState } from 'react';

interface RelationshipCounterProps {
  startDate: string; // YYYY-MM-DD
  timezone: string;
}

interface Elapsed {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getElapsed(startDate: string, timezone: string): Elapsed {
  const [y, m, d] = startDate.split('-').map(Number);
  const startUtc = Date.UTC(y || 2023, (m || 10) - 1, d || 14, 0, 0, 0);

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone || 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const nowTzUtc = Date.UTC(
    pick('year'),
    pick('month') - 1,
    pick('day'),
    pick('hour'),
    pick('minute'),
    pick('second')
  );

  const diff = Math.max(0, nowTzUtc - startUtc);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  };
}

export function RelationshipCounter({ startDate, timezone }: RelationshipCounterProps) {
  const [elapsed, setElapsed] = useState<Elapsed | null>(null);

  useEffect(() => {
    const update = () => setElapsed(getElapsed(startDate, timezone));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [startDate, timezone]);

  return (
    <div className="inline-grid grid-cols-4 gap-2 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-paper border border-borderwarm shadow-soft">
      <div className="flex flex-col items-center px-1 sm:px-3">
        <span suppressHydrationWarning className="font-serif text-2xl sm:text-4xl font-semibold text-terracotta tabular-nums">
          {elapsed ? elapsed.days.toLocaleString() : '—'}
        </span>
        <span className="text-[11px] sm:text-xs uppercase tracking-widest text-muted mt-1">Days</span>
      </div>
      <div className="flex flex-col items-center px-1 sm:px-3 border-l border-borderwarm">
        <span suppressHydrationWarning className="font-serif text-2xl sm:text-4xl font-semibold text-charcoal tabular-nums">
          {elapsed ? String(elapsed.hours).padStart(2, '0') : '--'}
        </span>
        <span className="text-[11px] sm:text-xs uppercase tracking-widest text-muted mt-1">Hours</span>
      </div>
      <div className="flex flex-col items-center px-1 sm:px-3 border-l border-borderwarm">
        <span suppressHydrationWarning className="font-serif text-2xl sm:text-4xl font-semibold text-charcoal tabular-nums">
          {elapsed ? String(elapsed.minutes).padStart(2, '0') : '--'}
        </span>
        <span className="text-[11px] sm:text-xs uppercase tracking-widest text-muted mt-1">Mins</span>
      </div>
      <div className="flex flex-col items-center px-1 sm:px-3 border-l border-borderwarm">
        <span suppressHydrationWarning className="font-serif text-2xl sm:text-4xl font-semibold text-blush tabular-nums">
          {elapsed ? String(elapsed.seconds).padStart(2, '0') : '--'}
        </span>
        <span className="text-[11px] sm:text-xs uppercase tracking-widest text-muted mt-1">Secs</span>
      </div>
    </div>
  );
}