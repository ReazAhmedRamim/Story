// src/components/public/HeroSection.tsx
import type { MemoryRow, SiteSettingsRow } from '@/types/database';
import { RelationshipCounter } from './RelationshipCounter';
import { PolaroidGallery } from './PolaroidGallery';

export function HeroSection({
  settings,
  memories,
}: {
  settings: SiteSettingsRow;
  memories: MemoryRow[];
}) {
  const formattedDate = new Date(`${settings.anniversary_date}T00:00:00Z`).toLocaleDateString(
    'en-US',
    { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
  );

  return (
    <section id="story" className="relative overflow-hidden py-12 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream border border-borderwarm text-xs font-medium tracking-wider uppercase text-terracotta">
              <span>♡</span>
              <span>Since {formattedDate}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] tracking-tight text-charcoal">
              {settings.hero_heading}
            </h1>

            <p className="text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {settings.hero_message}
            </p>

            <div className="pt-2">
              <RelationshipCounter
                startDate={settings.anniversary_date}
                timezone={settings.timezone}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#timeline"
                className="px-6 py-3 rounded-full bg-terracotta text-paper text-sm font-medium shadow-sm hover:bg-[#733B31] transition-colors"
              >
                Explore Our Timeline
              </a>
              <a
                href="#open-when"
                className="px-6 py-3 rounded-full bg-paper border border-borderwarm text-charcoal text-sm font-medium hover:border-blush transition-colors"
              >
                Open Your Letters
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <PolaroidGallery memories={memories} senderName={settings.sender_name} />
          </div>
        </div>
      </div>
    </section>
  );
}