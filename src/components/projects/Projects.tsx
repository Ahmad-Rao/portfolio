import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink, Github } from 'lucide-react'
import SectionHeading from '@/components/common/SectionHeading'
import Reveal from '@/components/common/Reveal'
import { projects } from '@/data/projects'
import type { Project, ProjectStatus } from '@/types'
import { cn } from '@/lib/utils'

const statusLabels: Record<ProjectStatus, string> = {
  placeholder: 'Placeholder',
  'in-progress': 'In progress',
  shipped: 'Shipped',
}

const statusStyles: Record<ProjectStatus, string> = {
  placeholder: 'border-ivory/15 text-ivory/40',
  'in-progress': 'border-sage-gold/40 text-sage-gold',
  shipped: 'border-desert-red/50 text-desert-red',
}

function ProjectArtwork({ index, title }: { index: number; title: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-charcoal">
      <svg
        viewBox="0 0 640 400"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`project-sky-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#211C18" />
            <stop offset="58%" stopColor="#403022" />
            <stop offset="100%" stopColor="#762A2B" />
          </linearGradient>
          <radialGradient id={`project-sun-${index}`} cx="72%" cy="32%" r="42%">
            <stop offset="0%" stopColor="#F0B85A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D7A84C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#project-sky-${index})`} />
        <rect width="640" height="400" fill={`url(#project-sun-${index})`} />
        <path d="M0 296 Q 160 236 320 296 T 640 286 V400 H0 Z" fill="#762A2B" opacity="0.75" />
        <path d="M0 338 Q 200 278 380 338 T 640 328 V400 H0 Z" fill="#403022" />
        <path d="M0 368 Q 220 328 420 368 T 640 358 V400 H0 Z" fill="#171513" />
      </svg>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-7xl text-ivory/15">{String(index + 1).padStart(2, '0')}</p>
        <p className="mt-1 max-w-[80%] text-[9px] uppercase tracking-[0.3em] text-ivory/30">
          {title}
        </p>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const hasLinks = Boolean(project.repo || project.live)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal/40 transition-colors duration-500 hover:border-sage-gold/30">
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`Preview of ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <ProjectArtwork index={index} title={project.title} />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {Array.from({ length: 6 }).map((_, dot) => (
            <span
              key={dot}
              className="absolute h-1 w-1 rounded-full bg-sage-gold/50 opacity-0 transition-all duration-700 group-hover:-translate-y-2 group-hover:opacity-100"
              style={{
                left: `${14 + dot * 14}%`,
                top: `${22 + (dot % 3) * 22}%`,
                transitionDelay: `${dot * 50}ms`,
              }}
            />
          ))}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              'rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.2em]',
              statusStyles[project.status],
            )}
          >
            {statusLabels[project.status]}
          </span>
          <span className="font-display text-sm text-sage-gold/50">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl text-ivory transition-colors group-hover:text-sage-gold">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory/55">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ivory/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-ivory/40"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-5 text-[10px] uppercase tracking-[0.2em]">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-sage-gold"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            ) : null}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-ivory/60 transition-colors hover:text-sage-gold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live demo
              </a>
            ) : null}
            {!hasLinks ? (
              <span className="text-ivory/25">Links coming soon</span>
            ) : null}
          </div>

          {project.details ? (
            <>
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                aria-controls={`details-${project.id}`}
                className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-sage-gold/80 transition-colors hover:text-sage-gold"
              >
                Mission details
                <ChevronDown
                  className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    id={`details-${project.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-sm leading-relaxed text-ivory/50">
                      {project.details}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            index="03"
            label="Projects"
            japanese="任"
            title={
              <>
                Sand <span className="italic text-sage-gold/90">Missions</span>
              </>
            }
            description="Every project is a mission: a problem scouted, a build executed, a lesson carried forward. These cards read from src/data/projects.ts - replace the placeholders with your real work."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
