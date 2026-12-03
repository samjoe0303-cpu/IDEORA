import { Cpu, FlaskConical, HeartPulse, ShieldCheck, Sprout, Sun, type LucideIcon } from 'lucide-react';
import { INNOVATION_TRACKS, type InnovationTrack } from '../../data/eventData';
import { ScrollReveal } from '../ui/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';

const TRACK_ICONS: Record<InnovationTrack['iconName'], LucideIcon> = {
  Sprout,
  Sun,
  HeartPulse,
  Cpu,
  ShieldCheck,
  FlaskConical,
};

export function TracksSection() {
  return (
    <section
      id="tracks"
      className="border-t-[1.5px] border-[#1B1325] bg-[#F5EFE6] bg-dot-pattern py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Six Innovation Tracks"
            title="Pick a domain where your idea can create tangible change."
            description="Teams choose one of six curated tracks when submitting their Stage 1 idea. Each track welcomes practical, student-driven thinking from every academic stream."
            accentHex="#FF7A1A"
            textOnAccent="#1B1325"
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INNOVATION_TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.iconName];
            return (
              <ScrollReveal key={track.id} delayMs={(idx % 3) * 80}>
                <article className="studio-card flex h-full flex-col overflow-hidden">
                  {/* Top Vibrant Track Strip */}
                  <div
                    className="flex items-center justify-between border-b-[1.5px] border-[#1B1325] px-6 py-3.5"
                    style={{ backgroundColor: track.accentHex, color: track.textOnAccent }}
                  >
                    <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em]">
                      Track {track.number}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[#1B1325] bg-[#FFFBF5] text-[#1B1325]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Track Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#1B1325]">
                      {track.title}
                    </h3>
                    <p className="mt-1 font-mono-label text-[11px] font-medium tracking-[0.02em] text-[#6E6180]">
                      {track.tagline}
                    </p>
                    <p className="mt-3.5 flex-1 text-sm font-normal leading-[1.68] text-[#524663] sm:text-[15px]">
                      {track.description}
                    </p>

                    <div
                      className="mt-5 rounded-xl border border-[#1B1325]/15 p-3.5"
                      style={{ backgroundColor: track.bgTint }}
                    >
                      <span className="font-mono-label block text-[10px] font-semibold uppercase tracking-[0.09em] text-[#1B1325]/70">
                        Focus Areas
                      </span>
                      <ul className="mt-2 space-y-1.5">
                        {track.examples.map((example) => (
                          <li
                            key={example}
                            className="flex items-center gap-2 text-xs font-semibold leading-snug text-[#1B1325]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full border border-[#1B1325]"
                              style={{ backgroundColor: track.accentHex }}
                              aria-hidden="true"
                            />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
