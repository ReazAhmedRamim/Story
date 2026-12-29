// src/components/public/TimelineModal.tsx
'use client';

import Image from 'next/image';
import type { TimelineEventRow } from '@/types/database';
import { getPublicStorageUrl } from '@/lib/storage/media';
import { ModalShell } from './ModalShell';

export function TimelineModal({
  event,
  onClose,
}: {
  event: TimelineEventRow | null;
  onClose: () => void;
}) {
  const imgUrl = getPublicStorageUrl('timeline-photos', event?.image_path);

  return (
    <ModalShell open={Boolean(event)} onClose={onClose} ariaLabel={event?.title ?? 'Milestone'}>
      {event && (
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-cream text-xs uppercase tracking-wider text-terracotta font-medium">
            {event.event_date}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-4">
            {event.title}
          </h3>
          {imgUrl && (
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-cream mt-4 border border-borderwarm">
              <Image src={imgUrl} alt={event.title} fill sizes="520px" className="object-cover" />
            </div>
          )}
          <div className="my-5 h-px bg-borderwarm" />
          <p className="text-base text-muted leading-relaxed whitespace-pre-line">
            {event.description}
          </p>
        </div>
      )}
    </ModalShell>
  );
}