import { Award, Briefcase, GraduationCap, Target, TrendingUp } from 'lucide-react'
import SectionHeading from '@/components/common/SectionHeading'
import Reveal from '@/components/common/Reveal'
import { timeline } from '@/data/experience'
import type { TimelineType } from '@/types'

const typeMeta: Record<
  TimelineType,
  { icon: typeof Award; label: string }
> = {
  education: { icon: GraduationCap, label: 'Education' },
  work: { icon: Briefcase, label: 'Experience' },
  milestone: { icon: TrendingUp, label: 'Milestone' },
  certification: { icon: Award, label: 'Certification' },
  goal: { icon: Target, label: 'Next' },
}

export default function Experience() {
  return (
    <section id="journey" className="section-pad relative overflow-hidden bg-charcoal/30">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(215,168,76,0.08),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            index="04"
            label="Journey"
            japanese="道"
            title={
              <>
                The <span className="italic text-sage-gold/90">Journey</span>
              </>
            }
            description="Education, work and the milestones between them. All entries live in src/data/experience.ts and are meant to be replaced with your real path."
          />
        </Reveal>

        <ol className="relative mt-14 border-l border-ivory/10 pl-6 md:mt-20 md:ml-24 md:pl-10">
          {timeline.map((entry, index) => {
            const meta = typeMeta[entry.type]
            const Icon = meta.icon

            return (
              <li key={entry.id}>
                <Reveal delay={index * 0.04}>
                  <div className="group relative pb-10 last:pb-0">
                    <span
                      className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border border-sage-gold/60 bg-obsidian transition-colors group-hover:bg-sage-gold md:-left-[calc(2.5rem+5px)]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-ivory/35">
                      <span className="text-sage-gold/80">{entry.year}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {meta.label}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl text-ivory md:text-3xl">
                      {entry.title}
                    </h3>
                    {entry.org ? (
                      <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-ivory/40">
                        {entry.org}
                      </p>
                    ) : null}
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory/55">
                      {entry.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
