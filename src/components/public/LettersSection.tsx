// src/components/public/LettersSection.tsx
'use client';

import { useState } from 'react';
import type { LetterRow } from '@/types/database';
import { EnvelopeCard } from './EnvelopeCard';
import { LetterModal } from './LetterModal';

export function LettersSection({
  letters,
  partnerName,
  senderName,
}: {
  letters: LetterRow[];
  partnerName: string;
  senderName: string;
}) {
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<LetterRow | null>(null);

  const handleOpen = (letter: LetterRow) => {
    setOpeningId(letter.id);
    window.setTimeout(() => {
      setActiveLetter(letter);
      setOpeningId(null);
    }, 260);
  };

  return (
    <section id="open-when" className="py-16 sm:py-24 bg-cream/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="font-script text-2xl text-terracotta">Sealed With Love</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-1">
            The &ldquo;Open When...&rdquo; Letters
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            Virtual envelopes for whenever you need a reminder of how deeply loved you are. Click any seal to break it open.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {letters.map((letter) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              opening={openingId === letter.id}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </div>

      <LetterModal
        letter={activeLetter}
        partnerName={partnerName}
        senderName={senderName}
        onClose={() => setActiveLetter(null)}
      />
    </section>
  );
}