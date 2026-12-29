// src/components/public/LetterModal.tsx
'use client';

import { useState } from 'react';
import type { LetterRow } from '@/types/database';
import { getPublicStorageUrl } from '@/lib/storage/media';
import { ModalShell } from './ModalShell';
import { VoiceNotePlayer } from './VoiceNotePlayer';

export function LetterModal({
  letter,
  partnerName,
  senderName,
  onClose,
}: {
  letter: LetterRow | null;
  partnerName: string;
  senderName: string;
  onClose: () => void;
}) {
  const [loved, setLoved] = useState(false);
  const audioUrl = getPublicStorageUrl('letter-audio', letter?.audio_path);

  return (
    <ModalShell open={Boolean(letter)} onClose={onClose} ariaLabel={letter?.letter_title ?? 'Letter'}>
      {letter && (
        <div className="bg-parchment border border-borderwarm rounded-2xl p-5 sm:p-7">
          <p className="text-xs uppercase tracking-widest text-terracotta mb-1">
            {letter.envelope_label} {letter.envelope_title}
          </p>
          <h3 className="font-script text-3xl sm:text-4xl text-charcoal mb-4">
            Dearest {partnerName},
          </h3>
          <p className="font-serif text-base sm:text-lg text-charcoal/90 leading-relaxed italic whitespace-pre-line">
            {letter.letter_body}
          </p>

          <VoiceNotePlayer src={audioUrl} />

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setLoved((v) => !v)}
              className={`text-sm font-medium transition-colors ${
                loved ? 'text-terracotta' : 'text-muted hover:text-terracotta'
              }`}
            >
              {loved ? '♥ Loved' : '♡ Love this'}
            </button>
            <span className="font-script text-2xl text-charcoal">— {senderName}</span>
          </div>
        </div>
      )}
    </ModalShell>
  );
}