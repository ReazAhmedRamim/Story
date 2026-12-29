// src/components/public/EnvelopeCard.tsx
'use client';

import type { LetterRow } from '@/types/database';

export function EnvelopeCard({
  letter,
  opening,
  onOpen,
}: {
  letter: LetterRow;
  opening: boolean;
  onOpen: (letter: LetterRow) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(letter)}
      className={`envelope-card ${letter.is_special ? 'special' : ''} ${
        opening ? 'opening' : ''
      } h-56 sm:h-60 w-full text-center cursor-pointer flex flex-col justify-end p-5`}
    >
      {letter.is_special && (
        <>
          <div className="ribbon-v" />
          <div className="ribbon-h" />
        </>
      )}
      <div className="flap" />
      <div className="wax-seal text-paper text-lg">{letter.envelope_icon}</div>
      <div className="relative z-10 mt-auto pt-12">
        <span className="block text-xs uppercase tracking-widest text-muted">
          {letter.envelope_label}
        </span>
        <span className="block font-serif text-lg sm:text-xl font-medium text-charcoal mt-1 leading-snug">
          {letter.envelope_title}
        </span>
      </div>
    </button>
  );
}