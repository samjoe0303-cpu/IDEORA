import { lazy, Suspense } from 'react';
import { ArrowDownRight, Calendar, Users } from 'lucide-react';
import { EVENT_META, HERO_HIGHLIGHTS } from '../../data/eventData';
import { RegisterButton } from '../ui/RegisterButton';

const HeroCanvas3D = lazy(() =>
  import('./HeroCanvas3D').then((mod) => ({ default: mod.HeroCanvas3D }))
);

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1B1325] text-[#FFFBF5] bg-dot-pattern-dark"
    >
      {/* Warm creative-tech atmospheric glows (violet, coral, orange — zero navy/cyan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#6D28D9]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#FF5A4E]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#FF7A1A]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Left: Official Co-Branding, Monumental Display Title & Action */}
        <div className="lg:col-span-7">
          {/* Official Institutional & Event Co-Branding Lockup */}
          <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/branding/ssmiet-logo.jpg"
                alt="SSM Institute of Engineering and Technology (SSMIET) official logo"
                width={421}
                height={406}
                className="h-10 w-auto rounded-lg object-contain ring-1 ring-white/25 sm:h-11"
              />
              <span className="text-xs font-semibold text-[#D4CADF]/45" aria-hidden="true">
                ×
              </span>
              <img
                src="/assets/branding/ideora-logo.jpg"
                alt="IDEORA 2027 official event logo"
                width={229}
                height={336}
                className="h-10 w-auto rounded-lg object-contain ring-1 ring-white/25 sm:h-11"
              />
            </div>

            <div className="hidden h-7 w-px bg-white/15 sm:block" aria-hidden="true" />

            <div className="leading-tight">
              <span className="font-mono-label block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B7EB34]">
                Hosted by {EVENT_META.hostShort}
              </span>
              <span className="font-display text-xs font-semibold tracking-[-0.01em] text-[#FFFBF5] sm:text-[13px]">
                {EVENT_META.hostInstitution}
              </span>
            </div>
          </div>

          {/* Monumental Display Headline */}
          <h1 className="mt-7 font-display">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[3.35rem] font-bold leading-[0.92] tracking-[-0.045em] text-[#FFFBF5] drop-shadow-[0_8px_30px_rgba(109,40,217,0.45)] sm:text-[4.65rem] lg:text-[5.25rem] xl:text-[5.85rem]">
                IDEORA
              </span>
              <span className="inline-flex items-center rounded-2xl border-2 border-[#1B1325] bg-[#B7EB34] px-4 py-1 text-[2.2rem] font-bold leading-none tracking-[-0.04em] text-[#1B1325] shadow-[4px_4px_0px_#FF5A4E] sm:px-5 sm:py-1.5 sm:text-[3rem] lg:text-[3.4rem]">
                2027
              </span>
            </span>

            <span className="mt-4 block text-[1.45rem] font-semibold leading-[1.22] tracking-[-0.025em] text-[#F5EFE6] sm:text-[1.95rem] lg:text-[2.2rem]">
              <strong className="font-bold text-[#FFFBF5]">Innovation Challenge</strong> for{' '}
              <span className="font-bold text-[#FFFBF5] underline decoration-[#FF5A4E] decoration-[3.5px] underline-offset-[6px]">
                Class XI &amp; XII
              </span>{' '}
              Students
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] font-normal leading-[1.72] text-[#D4CADF] sm:text-[1.0625rem]">
            Got an idea that solves a real challenge in your school, town, or community? Form a
            3-student team with a teacher mentor, pitch your vision across 6 innovation tracks, and
            demonstrate your prototype at SSMIET, Dindigul.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <RegisterButton label="Register Now" variant="coral" size="lg" />
            <a
              href="#tracks"
              className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#FFFBF5]/35 bg-white/5 px-6 py-3.5 font-display text-base font-bold text-[#FFFBF5] transition-all hover:border-[#B7EB34] hover:bg-white/10"
            >
              <span>Explore 6 Tracks</span>
              <ArrowDownRight className="h-4 w-4 text-[#B7EB34]" aria-hidden="true" />
            </a>
          </div>

          {/* Quick-Fact Strip */}
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm"
              >
                <span
                  className="font-mono-label inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
                  style={{
                    backgroundColor: item.accent,
                    color: item.darkText ? '#1B1325' : '#FFFFFF',
                  }}
                >
                  {item.label}
                </span>
                <p className="mt-2.5 font-display text-sm font-semibold leading-snug tracking-[-0.015em] text-[#FFFBF5] sm:text-[15px]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Single Selective 3D Innovation Centerpiece */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#2B1D3D] via-[#1B1325] to-[#2B172B] shadow-2xl">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center text-sm text-[#D4CADF]">
                    Loading 3D Innovation Core…
                  </div>
                }
              >
                <HeroCanvas3D />
              </Suspense>

              {/* Corner Context Badges framing the 3D scene */}
              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-xl border border-white/20 bg-[#1B1325]/80 px-3 py-2 backdrop-blur-md">
                <Calendar className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                <div className="leading-tight">
                  <span className="font-mono-label block text-[10px] font-medium uppercase tracking-[0.08em] text-[#D4CADF]">
                    Stage 1 Deadline
                  </span>
                  <span className="font-display text-xs font-semibold tracking-[-0.01em] text-[#FFFBF5]">
                    {EVENT_META.deadlineDisplay}
                  </span>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-white/20 bg-[#1B1325]/80 px-3 py-2 backdrop-blur-md">
                <Users className="h-4 w-4 text-[#B7EB34]" aria-hidden="true" />
                <div className="leading-tight">
                  <span className="font-mono-label block text-[10px] font-medium uppercase tracking-[0.08em] text-[#D4CADF]">
                    Grand Finale · SSMIET
                  </span>
                  <span className="font-display text-xs font-semibold tracking-[-0.01em] text-[#FFFBF5]">
                    17 April 2027 (Sat)
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-2.5 text-center font-mono-label text-[11px] tracking-[0.03em] text-[#D4CADF]/75">
              Interactive 3D Innovation Core · 6 Tracks · 3 Challenge Stages
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
