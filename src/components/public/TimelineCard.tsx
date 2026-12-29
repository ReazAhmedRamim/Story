// src/components/public/TimelineCard.tsx
'use client';

import type { TimelineEventRow } from '@/types/database';

export function TimelineCard({
  event,
  index,
  onSelect,
}: {
  event: TimelineEventRow;
  index: number;
  onSelect: (event: TimelineEventRow) => void;
}) {
  const formatted = new Date(`${event.event_date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className="snap-start shrink-0 w-[82vw] sm:w-[300px] md:w-auto text-left p-6 rounded-2xl bg-paper border border-borderwarm shadow-soft hover:border-blush hover:-translate-y-1 transition-all flex flex-col justify-between group"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 rounded-full bg-cream text-[11px] uppercase tracking-wider font-medium text-terracotta">
            {formatted}
          </span>
          <span className="font-serif text-lg italic text-blush/80">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-terracotta transition-colors">
          {event.title}
        </h3>
        <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-3">
          {event.description}
        </p>
      </div>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-terracotta mt-5">
        Read memory note <span>→</span>
      </span>
    </button>
  );
}