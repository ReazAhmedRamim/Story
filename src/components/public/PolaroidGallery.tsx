// src/components/public/PolaroidGallery.tsx
'use client';

import { useState } from 'react';
import type { MemoryRow } from '@/types/database';
import { PolaroidCard } from './PolaroidCard';
import { MemoryModal } from './MemoryModal';

export function PolaroidGallery({
  memories,
  senderName,
}: {
  memories: MemoryRow[];
  senderName: string;
}) {
  const [selected, setSelected] = useState<MemoryRow | null>(null);

  if (memories.length === 0) {
    return (
      <div className="rounded-2xl bg-paper border border-borderwarm p-8 text-center text-sm text-muted">
        Add your first Polaroid memories inside <span className="font-medium text-charcoal">/admin</span>.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-lg mx-auto">
        {memories.slice(0, 4).map((memory, i) => (
          <PolaroidCard key={memory.id} memory={memory} index={i} onSelect={setSelected} />
        ))}
      </div>
      <p className="text-center text-xs text-muted mt-8 sm:mt-10 italic">
        Tip: Click any Polaroid to read the memory behind it
      </p>
      <MemoryModal memory={selected} senderName={senderName} onClose={() => setSelected(null)} />
    </>
  );
}