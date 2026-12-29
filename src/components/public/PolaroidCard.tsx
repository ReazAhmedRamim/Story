// src/components/public/PolaroidCard.tsx
'use client';

import Image from 'next/image';
import type { MemoryRow } from '@/types/database';
import { getPublicStorageUrl } from '@/lib/storage/media';

const CARD_STYLES = [
  { rot: '-rotate-3', tape: '-rotate-3', shift: '' },
  { rot: 'rotate-3', tape: 'rotate-3', shift: 'translate-y-4 sm:translate-y-6' },
  { rot: 'rotate-2', tape: '-rotate-6', shift: '' },
  { rot: '-rotate-2', tape: 'rotate-2', shift: 'translate-y-2 sm:translate-y-4' },
];

export function PolaroidCard({
  memory,
  index,
  onSelect,
}: {
  memory: MemoryRow;
  index: number;
  onSelect: (memory: MemoryRow) => void;
}) {
  const style = CARD_STYLES[index % CARD_STYLES.length];
  const imgUrl = getPublicStorageUrl(
  'memory-photos',
  memory.image_path,
  memory.updated_at
);

  return (
    <button
      type="button"
      onClick={() => onSelect(memory)}
      className={`polaroid shadow-polaroid relative text-left cursor-pointer ${style.rot} ${style.shift}`}
    >
      <div className={`masking-tape -translate-x-1/2 ${style.tape}`} />
      <div className="aspect-square rounded-[4px] overflow-hidden bg-cream relative">
        {imgUrl ? (
          <Image
            src={imgUrl}
            alt={memory.title}
            fill
            loading="eager"
            sizes="(max-width: 640px) 45vw, 240px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F6D5C0] via-[#E5A28B] to-[#8B4A3E]/40 text-paper font-script text-2xl p-4 text-center">
            {memory.title}
          </div>
        )}
      </div>
      <p className="font-script text-xl text-charcoal mt-3 text-center leading-none">
        {memory.caption}
      </p>
    </button>
  );
}