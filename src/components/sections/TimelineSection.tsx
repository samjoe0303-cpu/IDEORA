import { CalendarClock } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Important Dates & Timeline"
            title="Mark these five official milestones on your school calendar."
            description="Keep track of key submission, announcement, presentation, and Open Day dates from December 2026 through April 2027."
            accentHex="#FACC15"
            textOnAccent="#1B1325"
          />
        </ScrollReveal>

        <div className="relative mt-12">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-[2px] bg-[#1B1325]/20 sm:left-7"
          />

          <ol className="space-y-6">
            {TIMELINE_MILESTONES.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 70}>
                <li className="relative pl-14 sm:pl-20">
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-2 top-6 flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[#1B1325] shadow-[2px_2px_0px_#1B1325] sm:left-3.5 sm:h-8 sm:w-8"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    <CalendarClock className="h-3.5 w-3.5 text-[#1B1325]" />
                  </span>

                  <div
                    className={`studio-card p-5 sm:p-6 ${
                      item.isHighlight ? 'bg-[#FFFDF8]' : 'bg-white'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <time className="font-mono-label text-base font-semibold tracking-[-0.015em] text-[#1B1325] sm:text-lg">
                          {item.date}
                        </time>
                        {item.dayNote && (
                          <span className="font-mono-label rounded-md border border-[#1B1325] bg-[#B7EB34] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#1B1325]">
                            {item.dayNote}
                          </span>
                        )}
                      </div>

                      <span
                        className="studio-pill font-mono-label inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]"
                        style={{
                          backgroundColor: item.accentHex,
                          color:
                            item.accentHex === '#B7EB34' || item.accentHex === '#FACC15'
                              ? '#1B1325'
                              : '#FFFFFF',
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-[#1B1325] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-normal leading-[1.68] text-[#524663] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
