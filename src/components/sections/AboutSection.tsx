import { Compass, GraduationCap, Layers } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

const PILLAR_ICONS = [GraduationCap, Layers, Compass];

export function AboutSection() {
  return (
    <section id="about" className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative */}
          <ScrollReveal className="lg:col-span-6">
            <SectionHeader
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.headline}
              accentHex="#6D28D9"
              textOnAccent="#FFFFFF"
            />
            <p className="mt-6 text-base font-medium leading-[1.72] text-[#1B1325] sm:text-[1.125rem]">
              {ABOUT_CONTENT.lead}
            </p>
            <p className="mt-4 text-[15px] font-normal leading-[1.75] text-[#524663] sm:text-base">
              {ABOUT_CONTENT.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="studio-pill font-mono-label rounded-full bg-[#B7EB34] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1B1325]">
                Inter-School Innovation Challenge
              </span>
              <span className="studio-pill font-mono-label rounded-full bg-[#FEF9DB] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1B1325]">
                Hosted at SSMIET, Dindigul
              </span>
            </div>
          </ScrollReveal>

          {/* Three Core Pillars */}
          <div className="space-y-4 lg:col-span-6">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <ScrollReveal key={pillar.title} delayMs={idx * 90}>
                  <div className="studio-card relative overflow-hidden p-6 sm:p-7">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-2"
                      style={{ backgroundColor: pillar.accent }}
                    />
                    <div className="flex items-start gap-4 pl-2">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#1B1325] text-white"
                        style={{ backgroundColor: pillar.accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#1B1325] sm:text-xl">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-normal leading-[1.68] text-[#524663] sm:text-[15px]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
