'use client';

export interface VoucherData {
  title: string;
  message: string;
  validity: string;
  redemption: string;
  isPreview?: boolean;
  cardUrl?: string | null;
}

export function AnniversaryVoucher({
  voucher,
  onReplayConfetti,
}: {
  voucher: VoucherData;
  onReplayConfetti: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush/15 text-terracotta text-xs font-medium uppercase tracking-widest">
        <span>✨</span>
        {voucher.isPreview ? 'Preview Mode' : 'Anniversary Voucher Unlocked'}
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
        {voucher.title}
      </h2>

      <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-2xl bg-parchment border-2 border-dashed border-blush/60 space-y-3">
        <p className="font-script text-2xl sm:text-3xl text-terracotta leading-snug">
          {voucher.message}
        </p>
        <div className="pt-3 flex items-center justify-center gap-4 text-xs uppercase tracking-widest text-muted">
          <span>{voucher.validity}</span>
          <span>•</span>
          <span>{voucher.redemption}</span>
        </div>
      </div>

      {voucher.cardUrl && (
        <div className="max-w-md mx-auto pt-2">
          <div className="rounded-2xl overflow-hidden border border-borderwarm shadow-soft bg-paper p-2">
            <img
              src={voucher.cardUrl}
              alt="Happy Four Year Anniversary card"
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onReplayConfetti}
        className="px-5 py-2.5 rounded-full bg-paper border border-borderwarm text-xs font-medium text-charcoal hover:border-blush transition-colors"
      >
        Replay Confetti 🎉
      </button>
    </div>
  );
}