'use client';

import { useRef, useState } from 'react';
import { ConfettiEffect, type ConfettiHandle } from './ConfettiEffect';
import { PassphraseForm } from './PassphraseForm';
import { AnniversaryVoucher, type VoucherData } from './AnniversaryVoucher';

export function SurpriseSection({ previewEnabled }: { previewEnabled: boolean }) {
  const confettiRef = useRef<ConfettiHandle | null>(null);
  const [voucher, setVoucher] = useState<VoucherData | null>(null);

  const handleUnlock = async (payload: { passphrase?: string; preview?: boolean }) => {
    const res = await fetch('/api/surprise/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.voucher) {
      return data.error || 'Could not unlock voucher.';
    }
    setVoucher(data.voucher);
    confettiRef.current?.fire();
    return null;
  };

  return (
    <section id="surprise" className="py-16 sm:py-24">
      <ConfettiEffect ref={confettiRef} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-paper border border-borderwarm shadow-soft p-8 sm:p-12 text-center overflow-hidden">
          {voucher ? (
            <AnniversaryVoucher
              voucher={voucher}
              onReplayConfetti={() => confettiRef.current?.fire()}
            />
          ) : (
            <PassphraseForm previewEnabled={previewEnabled} onUnlock={handleUnlock} />
          )}
        </div>
      </div>
    </section>
  );
}