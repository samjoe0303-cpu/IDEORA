import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title="Everything students and teacher mentors need to know."
            description="Quick answers on eligibility, team structure, submission stages, and on-campus prototype day."
            accentHex="#6D28D9"
            textOnAccent="#FFFFFF"
            align="center"
          />
        </ScrollReveal>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <ScrollReveal key={item.id} delayMs={idx * 45}>
                <div
                  className={`rounded-2xl border-[1.5px] border-[#1B1325] transition-shadow duration-200 ${
                    isOpen
                      ? 'bg-[#F2EBFF]/55 shadow-[4px_4px_0px_#1B1325]'
                      : 'bg-white shadow-[2px_2px_0px_#1B1325] hover:shadow-[4px_4px_0px_#1B1325]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="font-display text-base font-semibold leading-snug tracking-[-0.015em] text-[#1B1325] sm:text-[1.125rem]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[#1B1325] transition-colors ${
                          isOpen ? 'bg-[#6D28D9] text-white' : 'bg-[#F5EFE6] text-[#1B1325]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-[#1B1325]/15 px-5 pb-5 pt-3.5 text-sm font-normal leading-[1.72] text-[#524663] sm:px-6 sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
