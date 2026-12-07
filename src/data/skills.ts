import type { Skill } from '@/types'

/**
 * Skills data. Add, remove or edit freely.
 * Proficiency levels are intentionally omitted - only claim numbers you can back up.
 */
export const skills: Skill[] = [
  {
    name: 'TypeScript',
    category: 'Languages',
    description: 'Typed JavaScript for interfaces, APIs and everything in between.',
  },
  {
    name: 'React',
    category: 'Frontend',
    description: 'Component architecture, hooks, state and accessible UI patterns.',
  },
  {
    name: 'Three.js',
    category: 'Frontend',
    description: 'WebGL scenes, shaders, particle systems and interactive 3D.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    description: 'Design tokens and responsive layouts without fighting CSS.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    description: 'APIs, tooling and server-side JavaScript.',
  },
  {
    name: 'Python',
    category: 'Languages',
    description: 'Scripting, automation and data work.',
  },
  {
    name: 'UI / UX Design',
    category: 'Design',
    description: 'Wireframes, visual systems and interfaces that respect the user.',
  },
  {
    name: 'Motion Design',
    category: 'Design',
    description: 'GSAP, Framer Motion and choreography that serves the content.',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools',
    description: 'Version control, branches and collaborative review.',
  },
  {
    name: 'Vite',
    category: 'Tools',
    description: 'Fast builds, code splitting and a tight dev loop.',
  },
  {
    name: 'SQL',
    category: 'Backend',
    description: 'Relational modelling and queries.',
  },
  {
    name: 'Figma',
    category: 'Design',
    description: 'Layouts, components and design handoff.',
  },
]

export const skillCategories = ['All', 'Frontend', 'Backend', 'Design', 'Tools', 'Languages'] as const
export type SkillFilter = (typeof skillCategories)[number]
