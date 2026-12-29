// src/components/public/MemoryModal.tsx
'use client';

import Image from 'next/image';
import type { MemoryRow } from '@/types/database';
import { getPublicStorageUrl } from '@/lib/storage/media';
import { ModalShell } from './ModalShell';

export function MemoryModal({
  memory,
  senderName,
  onClose,
}: {
  memory: MemoryRow | null;
  senderName: string;
  onClose: () => void;
}) {
  const imgUrl = getPublicStorageUrl(
  'memory-photos',
  memory?.image_path,
  memory?.updated_at
);
  
  return (
    <ModalShell open={Boolean(memory)} onClose={onClose} ariaLabel={memory?.title ?? 'Memory'}>
      {memory && (
        <div>
          <span className="font-script text-2xl text-terracotta">{memory.caption}</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
            {memory.title}
          </h3>
          {imgUrl && (
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-cream mt-4 border border-borderwarm">
              <Image src={imgUrl} alt={memory.title} fill sizes="520px" className="object-cover" />
            </div>
          )}
          <div className="my-5 h-px bg-borderwarm" />
          <p className="text-base text-muted leading-relaxed">{memory.description}</p>
          <p className="font-script text-2xl text-charcoal mt-6 text-right">
            — Always yours, {senderName}
          </p>
        </div>
      )}
    </ModalShell>
  );
}