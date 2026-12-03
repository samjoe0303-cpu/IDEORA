import { BadgeCheck, BookOpenCheck, UsersRound, Wallet } from 'lucide-react';
import { ELIGIBILITY_CARDS } from '../../data/eventData';
import { RegisterButton } from '../ui/RegisterButton';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

const CARD_ICONS = [BookOpenCheck, UsersRound, BadgeCheck, Wallet];

export function EligibilitySection() {
  return (
    <section
      id="eligibility"
      className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Eligibility & Team Structure"
              title="Built for school teams of three, guided by one teacher mentor."
              description="Clear, inclusive rules so every Class XI and XII student across streams and boards can participate with confidence."
              accentHex="#B7EB34"
              textOnAccent="#1B1325"
            />
            <div className="shrink-0">
              <RegisterButton label="Register Now" variant="violet" size="md" />
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ELIGIBILITY_CARDS.map((card, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <ScrollReveal key={card.id} delayMs={idx * 75}>
                <div className="studio-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.09em] text-[#6E6180]">
                        {card.eyebrow}
                      </span>
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-[#1B1325]"
                        style={{ backgroundColor: card.accentHex, color: card.textOnAccent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-[#1B1325] sm:text-[1.7rem]">
                      {card.value}
                    </p>
                    <p className="mt-2.5 text-sm font-normal leading-[1.68] text-[#524663]">
                      {card.detail}
                    </p>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-6 h-1.5 w-14 rounded-full border border-[#1B1325]"
                    style={{ backgroundColor: card.accentHex }}
                  />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
