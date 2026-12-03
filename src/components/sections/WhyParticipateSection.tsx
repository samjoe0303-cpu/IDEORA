import { Award, Compass, Cpu, Lightbulb, Sparkles, Users, type LucideIcon } from 'lucide-react';
import { WHY_PARTICIPATE, type BenefitItem } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

const BENEFIT_ICONS: Record<BenefitItem['iconName'], LucideIcon> = {
  Lightbulb,
  Cpu,
  Users,
  Compass,
  Award,
  Sparkles,
};

export function WhyParticipateSection() {
  return (
    <section
      id="why-participate"
      className="border-t-[1.5px] border-[#1B1325] bg-[#F5EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Why Participate?"
            title="More than a competition—a launchpad for young problem-solvers."
            description="Designed specifically for Class XI and XII students and their school mentors to gain practical confidence before college."
            accentHex="#FF5A4E"
            textOnAccent="#FFFFFF"
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_PARTICIPATE.map((item, idx) => {
            const Icon = BENEFIT_ICONS[item.iconName];
            const darkIconText =
              item.accentHex === '#B7EB34' ||
              item.accentHex === '#FACC15' ||
              item.accentHex === '#FF7A1A';

            return (
              <ScrollReveal key={item.id} delayMs={(idx % 3) * 75}>
                <div className="studio-card flex h-full flex-col p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#1B1325]"
                    style={{
                      backgroundColor: item.accentHex,
                      color: darkIconText ? '#1B1325' : '#FFFFFF',
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[#1B1325]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-normal leading-[1.68] text-[#524663] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
