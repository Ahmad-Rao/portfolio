import { useMemo, useState } from 'react'
import SectionHeading from '@/components/common/SectionHeading'
import Reveal from '@/components/common/Reveal'
import { skillCategories, skills, type SkillFilter } from '@/data/skills'
import { cn } from '@/lib/utils'

export default function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('All')
  const [selected, setSelected] = useState<string>(skills[0]?.name ?? '')

  const filtered = useMemo(
    () => (filter === 'All' ? skills : skills.filter((skill) => skill.category === filter)),
    [filter],
  )

  const activeSkill = filtered.find((skill) => skill.name === selected) ?? filtered[0]

  return (
    <section id="skills" className="section-pad relative overflow-hidden bg-charcoal/30">
      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            index="02"
            label="Skills"
            japanese="術"
            title={
              <>
                Sage <span className="italic text-sage-gold/90">Mastery</span>
              </>
            }
            description="The tools and crafts that shape the work. Hover or focus a node to read what it means to me - every entry is editable in src/data/skills.ts."
          />
        </Reveal>

        <div className="mt-14 grid items-center gap-14 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Energy orbit - decorative map of the same skill data */}
          <Reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div
              className="absolute inset-[8%] rounded-full border border-ivory/10"
              aria-hidden="true"
            />
            <div
              className="absolute inset-[20%] rounded-full border border-sage-gold/15 animate-spin-slow"
              aria-hidden="true"
            />
            <div
              className="absolute inset-[32%] rounded-full border border-crimson/20 animate-spin-slower"
              aria-hidden="true"
            />
            <div
              className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#F0B85A_0%,rgba(215,168,76,0.35)_40%,transparent_70%)] blur-md animate-pulse-soft"
              aria-hidden="true"
            />
            <div
              className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-energy shadow-[0_0_40px_12px_rgba(240,184,90,0.35)]"
              aria-hidden="true"
            />

            {filtered.map((skill, index) => {
              const angle = (index / filtered.length) * Math.PI * 2 - Math.PI / 2
              const radius = index % 2 === 0 ? 44 : 34
              const x = 50 + Math.cos(angle) * radius
              const y = 50 + Math.sin(angle) * radius
              const isActive = activeSkill?.name === skill.name

              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelected(skill.name)}
                  onMouseEnter={() => setSelected(skill.name)}
                  onFocus={() => setSelected(skill.name)}
                  aria-pressed={isActive}
                  aria-label={`${skill.name}, ${skill.category}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <span
                    className={cn(
                      'block h-2.5 w-2.5 rounded-full border transition-all duration-300',
                      isActive
                        ? 'scale-150 border-energy bg-energy shadow-[0_0_18px_4px_rgba(240,184,90,0.35)]'
                        : 'border-sage-gold/40 bg-obsidian group-hover:bg-sage-gold/60',
                    )}
                  />
                  <span
                    className={cn(
                      'absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.18em] transition-colors',
                      isActive ? 'text-sage-gold' : 'text-ivory/40',
                    )}
                  >
                    {skill.name}
                  </span>
                </button>
              )
            })}
          </Reveal>

          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
              {skillCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={cn(
                    'rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors',
                    filter === category
                      ? 'border-sage-gold bg-sage-gold text-obsidian'
                      : 'border-ivory/15 text-ivory/50 hover:border-ivory/30 hover:text-ivory',
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <ul className="mt-8 divide-y divide-ivory/10 border-y border-ivory/10">
              {filtered.map((skill) => (
                <li key={skill.name}>
                  <button
                    type="button"
                    onClick={() => setSelected(skill.name)}
                    onMouseEnter={() => setSelected(skill.name)}
                    onFocus={() => setSelected(skill.name)}
                    className={cn(
                      'group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors',
                      activeSkill?.name === skill.name
                        ? 'text-sage-gold'
                        : 'text-ivory/70 hover:text-ivory',
                    )}
                  >
                    <span className="flex items-center gap-4">
                      <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
                      <span className="font-display text-xl md:text-2xl">{skill.name}</span>
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/30">
                      {skill.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div
              aria-live="polite"
              className="mt-6 min-h-[84px] rounded-xl border border-ivory/10 bg-charcoal/40 p-5"
            >
              {activeSkill ? (
                <>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-sage-gold/70">
                    {activeSkill.category}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                    {activeSkill.description}
                  </p>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
