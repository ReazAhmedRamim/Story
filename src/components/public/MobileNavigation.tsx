// src/components/public/MobileNavigation.tsx
'use client';

import { useState } from 'react';

const NAV_LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#open-when', label: 'Open When...' },
  { href: '#surprise', label: 'Surprise' },
];

export function MobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        className="w-9 h-9 rounded-full bg-paper border border-borderwarm flex items-center justify-center text-charcoal"
      >
        {open ? '✕' : '☰'}
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-16 bg-parchment/95 backdrop-blur-md border-b border-borderwarm px-6 py-4 flex flex-col gap-3 text-sm font-medium text-muted">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}