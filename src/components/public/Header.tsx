// src/components/public/Header.tsx
import type { MusicSettingsRow } from '@/types/database';
import { MobileNavigation } from './MobileNavigation';
import { MusicPlayer } from './MusicPlayer';

interface HeaderProps {
  subtitle: string;
  musicSettings: MusicSettingsRow | null;
}

export function Header({ subtitle, musicSettings }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-parchment/85 backdrop-blur-md border-b border-borderwarm/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex flex-col leading-tight group">
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-charcoal group-hover:text-terracotta transition-colors">
            Our Story
          </span>
          <span className="font-script text-base sm:text-lg text-terracotta -mt-1">
            {subtitle}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          <a href="#story" className="hover:text-terracotta transition-colors">Our Story</a>
          <a href="#timeline" className="hover:text-terracotta transition-colors">Timeline</a>
          <a href="#open-when" className="hover:text-terracotta transition-colors">Open When...</a>
          <a href="#surprise" className="hover:text-terracotta transition-colors">Surprise</a>
        </nav>

        <div className="flex items-center gap-2">
          <MusicPlayer settings={musicSettings} />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}