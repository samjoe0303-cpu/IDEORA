import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CHALLENGE_STAGES } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function StagesSection() {
  return (
    <section
      id="process"
      className="border-t-[1.5px] border-[#1B1325] bg-[#F5EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Three-Stage Challenge Process"
            title="From an online idea to a live prototype showcase at SSMIET."
            description="Every team progresses through three structured stages designed to help school students refine their ideas before building and demonstrating a prototype."
            accentHex="#DB2777"
            textOnAccent="#FFFFFF"
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CHALLENGE_STAGES.map((stage, idx) => (
            <ScrollReveal key={stage.stageNumber} delayMs={idx * 90}>
              <article className="studio-card relative flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="studio-pill font-mono-label rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-white"
                      style={{ backgroundColor: stage.accentHex }}
                    >
                      {stage.stageNumber}
                    </span>
                    <span className="font-mono-label rounded-lg border border-[#1B1325]/20 bg-[#FFFBF5] px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-[#1B1325]">
                      {stage.mode}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#1B1325] sm:text-[1.4rem]">
                    {stage.title}
                  </h3>

                  <p
                    className="mt-2.5 inline-block rounded-lg px-2.5 py-1 font-mono-label text-xs font-semibold tracking-[-0.01em] text-[#1B1325]"
                    style={{ backgroundColor: stage.accentSoft }}
                  >
                    {stage.dateLabel}
                  </p>

                  <p className="mt-4 text-sm font-normal leading-[1.68] text-[#524663] sm:text-[15px]">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1B1325]/15 pt-4">
                  <ul className="space-y-2.5">
                    {stage.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#1B1325]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: stage.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {idx < CHALLENGE_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="mt-5 hidden items-center justify-end text-xs font-bold text-[#6E6180] lg:flex"
                    >
                      <span className="font-mono-label mr-1.5">Next Stage</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
