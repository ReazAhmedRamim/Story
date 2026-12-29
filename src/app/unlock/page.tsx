'use client';

import { FormEvent, Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function UnlockForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/';

  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/site-gate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not unlock.');
        setLoading(false);
        return;
      }
      const safeNext = nextPath.startsWith('/') ? nextPath : '/';
      router.replace(safeNext);
      router.refresh();
    } catch {
      setError('Network error. Try again.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-parchment px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-3xl bg-paper border border-borderwarm shadow-soft p-8 space-y-5 text-center"
      >
        <p className="text-xs uppercase tracking-widest text-terracotta">Private Space</p>
        <h1 className="font-serif text-3xl text-charcoal">Our Story</h1>
        <p className="text-sm text-muted">Enter the site password to continue.</p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Site password"
          required
          autoFocus
          className="w-full rounded-xl border border-borderwarm bg-parchment px-4 py-3 text-sm text-charcoal outline-none focus:border-blush"
        />

        {error && <p className="text-xs text-terracotta">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-terracotta text-paper py-3 text-sm font-medium hover:opacity-95 disabled:opacity-60"
        >
          {loading ? 'Checking...' : 'Enter'}
        </button>
      </form>
    </main>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={null}>
      <UnlockForm />
    </Suspense>
  );
}