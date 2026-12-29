// src/components/public/PassphraseForm.tsx
'use client';

import { useState } from 'react';

export function PassphraseForm({
  previewEnabled,
  onUnlock,
}: {
  previewEnabled: boolean;
  onUnlock: (payload: { passphrase?: string; preview?: boolean }) => Promise<string | null>;
}) {
  const [passphrase, setPassphrase] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const err = await onUnlock({ passphrase });
    setLoading(false);
    if (err) setError(err);
  };

  const triggerPreview = async () => {
    setLoading(true);
    setError(null);
    const err = await onUnlock({ preview: true });
    setLoading(false);
    if (err) setError(err);
  };

  return (
    <div className="space-y-6">
      <div className="w-16 h-16 mx-auto rounded-full bg-cream border border-borderwarm flex items-center justify-center text-terracotta shadow-sm">
        🔒
      </div>
      <div>
        <span className="font-script text-2xl text-blush">One Last Thing...</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-1">
          Unlock Tonight&apos;s Surprise
        </h2>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-md mx-auto">
          Enter our secret passphrase to reveal your anniversary voucher.
        </p>
      </div>

      <form onSubmit={submit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2">
        <input
          type="password"
          value={passphrase}
          onChange={(e) => setPassphrase(e.target.value)}
          placeholder="Secret passphrase"
          required
          className="w-full px-4 py-3 rounded-full bg-parchment border border-borderwarm text-sm text-charcoal focus:outline-none focus:border-terracotta"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto px-6 py-3 rounded-full bg-terracotta text-paper text-sm font-medium hover:bg-[#733B31] disabled:opacity-60 transition-colors shrink-0"
        >
          {loading ? 'Checking...' : 'Unlock'}
        </button>
      </form>

      {error && <p className="text-xs text-terracotta font-medium">{error}</p>}

      {previewEnabled && (
        <p className="text-xs text-muted">
          <button
            type="button"
            disabled={loading}
            onClick={triggerPreview}
            className="underline text-terracotta hover:text-charcoal"
          >
            Unlock Preview
          </button>
        </p>
      )}
    </div>
  );
}