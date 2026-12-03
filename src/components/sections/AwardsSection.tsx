import { Award, FileCheck2, Sparkles, Trophy } from 'lucide-react';
import { AWARD_EXTRAS, MAIN_AWARDS, SPECIAL_AWARDS } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AwardsSection() {
  return (
    <section
      id="awards"
      className="border-t-[1.5px] border-[#1B1325] bg-[#1B1325] py-16 text-[#FFFBF5] bg-dot-pattern-dark sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Awards & Special Recognitions"
            title="Celebrating student innovators and the teachers who champion them."
            description="Top teams, standout categories, and every participant earn official recognition alongside complimentary emerging-technology learning."
            accentHex="#FACC15"
            textOnAccent="#1B1325"
            theme="dark"
          />
        </ScrollReveal>

        {/* Main Awards */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
            <h3 className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FACC15]">
              Main Challenge Awards
            </h3>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MAIN_AWARDS.map((award, idx) => (
              <ScrollReveal key={award.id} delayMs={idx * 70}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/20 bg-white/[0.06] p-6 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:border-white/40">
                  <div>
                    <span
                      className="font-mono-label inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.09em]"
                      style={{
                        backgroundColor: award.accentHex,
                        color:
                          award.accentHex === '#FACC15' || award.accentHex === '#FF7A1A'
                            ? '#1B1325'
                            : '#FFFFFF',
                      }}
                    >
                      {award.badgeText}
                    </span>
                    <h4 className="mt-4 font-display text-2xl font-bold tracking-[-0.025em] text-[#FFFBF5]">
                      {award.title}
                    </h4>
                    <p className="mt-2 text-sm font-normal leading-[1.68] text-[#D4CADF]">
                      {award.subtitle}
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-6 h-1 w-12 rounded-full"
                    style={{ backgroundColor: award.accentHex }}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Special Awards */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#B7EB34]" aria-hidden="true" />
            <h3 className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B7EB34]">
              Special Awards
            </h3>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {SPECIAL_AWARDS.map((award, idx) => (
              <ScrollReveal key={award.id} delayMs={idx * 80}>
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-[#271C36] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#B7EB34]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-label rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.09em]"
                        style={{
                          backgroundColor: award.accentHex,
                          color: award.accentHex === '#B7EB34' ? '#1B1325' : '#FFFFFF',
                        }}
                      >
                        {award.badgeText}
                      </span>
                      <Award
                        className="h-5 w-5"
                        style={{ color: award.accentHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#FFFBF5]">
                      {award.title}
                    </h4>
                    <p className="mt-2 text-sm font-normal leading-[1.68] text-[#D4CADF]">
                      {award.subtitle}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Certificates & Free Boot Camps */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {AWARD_EXTRAS.map((extra, idx) => (
            <ScrollReveal key={extra.title} delayMs={idx * 80}>
              <div className="flex items-start gap-4 rounded-2xl border-[1.5px] border-[#1B1325] bg-[#FFFBF5] p-6 text-[#1B1325] shadow-[4px_4px_0px_#FF5A4E]">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#1B1325]"
                  style={{ backgroundColor: extra.accent }}
                >
                  <FileCheck2 className="h-5 w-5 text-[#1B1325]" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold tracking-[-0.02em] text-[#1B1325]">
                    {extra.title}
                  </h4>
                  <p className="mt-1 text-sm font-normal leading-[1.68] text-[#524663]">
                    {extra.detail}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
