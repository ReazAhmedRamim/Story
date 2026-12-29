// src/components/public/TimelineSection.tsx
'use client';

import { useState } from 'react';
import type { TimelineEventRow } from '@/types/database';
import { TimelineCard } from './TimelineCard';
import { TimelineModal } from './TimelineModal';

export function TimelineSection({ events }: { events: TimelineEventRow[] }) {
  const [selected, setSelected] = useState<TimelineEventRow | null>(null);

  return (
    <section id="timeline" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-script text-2xl text-terracotta">From Hello to Forever</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-1">
            Our Story Timeline
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            Every chapter with you has been my favorite. Tap any milestone card to open the full memory note.
          </p>
        </div>

        {events.length === 0 ? (
          <p className="text-center text-sm text-muted">
            No timeline milestones published yet.
          </p>
        ) : (
          <div className="timeline-scroll flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {events.map((event, idx) => (
              <TimelineCard key={event.id} event={event} index={idx} onSelect={setSelected} />
            ))}
          </div>
        )}
      </div>

      <TimelineModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}