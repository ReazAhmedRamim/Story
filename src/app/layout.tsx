// src/app/layout.tsx
import type { Metadata } from 'next';
import { Caveat, Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
});

export const metadata: Metadata = {
  title: 'Our Story — Happy Anniversary',
  description: 'A handcrafted interactive anniversary scrapbook, timeline, letters, and surprise.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfair.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased overflow-x-hidden selection:bg-blush/30 selection:text-charcoal">
        {children}
      </body>
    </html>
  );
}