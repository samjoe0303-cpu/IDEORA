import { Calendar, Check, Users } from 'lucide-react';
import { EVENT_META } from '../../data/eventData';
import { RegisterButton } from '../ui/RegisterButton';
import { ScrollReveal } from '../ui/ScrollReveal';

export function RegistrationBanner() {
  return (
    <section
      id="register"
      className="border-t-[1.5px] border-[#1B1325] bg-[#F5EFE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#1B1325] bg-[#6D28D9] p-8 text-[#FFFBF5] shadow-[8px_8px_0px_#1B1325] sm:p-12 lg:p-14">
            {/* Warm decorative shapes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FF5A4E]/35 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-1/4 h-56 w-56 rounded-full bg-[#B7EB34]/25 blur-2xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="studio-pill font-mono-label inline-block rounded-full bg-[#B7EB34] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#1B1325]">
                  Registration Open · Zero Fee
                </span>
                <h2 className="mt-4 font-display text-[1.875rem] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.4rem] lg:text-[2.85rem]">
                  Ready to submit your school team&apos;s idea for IDEORA 2027?
                </h2>
                <p className="mt-3.5 max-w-2xl text-[15px] font-normal leading-[1.7] text-[#EDE9FE] sm:text-[1.0625rem]">
                  Complete Stage 1 online registration and idea submission through the official
                  Google Form before <strong className="font-semibold text-[#FACC15]">{EVENT_META.deadlineDisplay}</strong>.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-[#FFFBF5]">
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#B7EB34]" aria-hidden="true" />
                    Class XI &amp; XII (All Streams &amp; Boards)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                    3 Students + 1 Teacher Mentor
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#FF9B93]" aria-hidden="true" />
                    Free Emerging-Tech Boot Camps Included
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <RegisterButton label="Register Here" variant="lime" size="lg" className="w-full sm:w-auto" />
                <p className="font-mono-label text-[11px] tracking-[0.02em] text-[#EDE9FE]/85 lg:text-right">
                  Opens official Google Form in a new tab
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
