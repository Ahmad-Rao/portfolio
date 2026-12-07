import { MapPin, Sparkles } from 'lucide-react'
import SectionHeading from '@/components/common/SectionHeading'
import Reveal from '@/components/common/Reveal'
import { profile } from '@/data/profile'

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(118,42,43,0.12),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              <div
                className="absolute -inset-3 rounded-[2rem] border border-ivory/10"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[1.6rem] border border-ivory/10 bg-charcoal">
                <img
                  src="/assets/profile/portrait-placeholder.svg"
                  alt="Original illustrated portrait placeholder of Mohd Ahmad in a desert landscape"
                  className="h-full w-full object-cover"
                  width={800}
                  height={1000}
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 rounded-xl border border-sage-gold/20 bg-obsidian/95 px-5 py-3 backdrop-blur md:-right-5">
                <p className="font-display text-2xl text-sage-gold" aria-hidden="true">
                  砂
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-ivory/40">
                  Sand &amp; Sage
                </p>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeading
                index="01"
                label="About"
                japanese="忍"
                title={
                  <>
                    The <span className="italic text-sage-gold/90">Shinobi</span>
                  </>
                }
                description={profile.shortIntro}
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 md:mt-10">
                {profile.about.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl text-sm leading-relaxed text-ivory/55 md:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <blockquote className="mt-10 border-l border-sage-gold/40 pl-5 md:pl-6">
                <p className="max-w-xl font-display text-xl italic leading-snug text-ivory/75 md:text-2xl">
                  &ldquo;{profile.philosophy}&rdquo;
                </p>
                <footer className="mt-3 text-[10px] uppercase tracking-[0.25em] text-ivory/35">
                  Personal philosophy
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-ivory/10 bg-charcoal/40 px-4 py-4"
                  >
                    <p className="text-[9px] uppercase tracking-[0.25em] text-ivory/35">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg text-ivory/85">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] uppercase tracking-[0.22em] text-ivory/40">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-sage-gold/70" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-sage-gold/70" />
                  {profile.availability}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
