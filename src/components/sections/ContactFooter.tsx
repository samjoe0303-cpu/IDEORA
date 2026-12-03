import { MapPin, Phone } from 'lucide-react';
import { COORDINATORS, EVENT_META } from '../../data/eventData';
import { BrandLockup } from '../ui/BrandMarks';
import { RegisterButton } from '../ui/RegisterButton';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

const FOOTER_LINKS = [
  { label: 'About IDEORA', href: '#about' },
  { label: 'Six Tracks', href: '#tracks' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Challenge Process', href: '#process' },
  { label: 'Important Dates', href: '#timeline' },
  { label: 'Awards', href: '#awards' },
  { label: 'FAQ', href: '#faq' },
];

export function ContactFooter() {
  return (
    <>
      {/* Section 11: Contact Information */}
      <section
        id="contact"
        className="border-t-[1.5px] border-[#1B1325] bg-[#FFFBF5] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <ScrollReveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Contact Information"
                title="Questions from your school or team? Reach out to our faculty coordinators."
                description="For team registration guidance, Stage 1 submissions, or school coordination, contact the faculty coordinators directly."
                accentHex="#FF7A1A"
                textOnAccent="#1B1325"
              />

              <div className="mt-6 flex items-start gap-3 rounded-2xl border-[1.5px] border-[#1B1325] bg-[#F5EFE6] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-bold text-[#1B1325]">
                    {EVENT_META.hostInstitution}
                  </p>
                  <p className="text-sm text-[#524663]">
                    {EVENT_META.location} · Stage 3 Open Day Venue (17 April 2027)
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {COORDINATORS.map((coord, idx) => (
                <ScrollReveal key={coord.id} delayMs={idx * 90}>
                  <div className="studio-card flex h-full flex-col justify-between p-6">
                    <div>
                      <span
                        className="font-mono-label inline-block rounded-full border border-[#1B1325] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-white"
                        style={{ backgroundColor: coord.accentHex }}
                      >
                        Faculty Coordinator
                      </span>
                      <h3 className="mt-4 font-display text-[1.4rem] font-bold tracking-[-0.025em] text-[#1B1325]">
                        {coord.name}
                      </h3>
                      <p className="mt-1 text-sm font-normal text-[#524663]">{coord.role}</p>
                    </div>

                    <a
                      href={coord.phoneHref}
                      className="mt-6 inline-flex items-center gap-3 rounded-xl border-[1.5px] border-[#1B1325] bg-[#F5EFE6] px-4 py-3 font-mono-label text-base font-semibold tracking-[0.02em] text-[#1B1325] transition-colors hover:bg-[#B7EB34]"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{coord.phoneDisplay}</span>
                    </a>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="border-t-2 border-[#1B1325] bg-[#1B1325] text-[#FFFBF5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <BrandLockup theme="dark" />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D4CADF]">
                <strong className="text-[#FFFBF5]">{EVENT_META.fullTitle}</strong> —{' '}
                {EVENT_META.subtitle}. Hosted by {EVENT_META.hostInstitution} (
                {EVENT_META.hostShort}).
              </p>
            </div>

            <div className="md:col-span-6 md:flex md:flex-col md:items-end">
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-[#D4CADF] transition-colors hover:text-[#B7EB34]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5">
                <RegisterButton label="Register Now" variant="coral" size="sm" />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#D4CADF]/80 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026–2027 IDEORA · {EVENT_META.hostInstitution}, Dindigul.
            </p>
            <p className="font-mono-label text-[11px] tracking-[0.02em]">
              Registration Deadline: {EVENT_META.deadlineDisplay} · Finale: 17 April 2027
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
