import type { Project } from '@/types'

/**
 * Missions (projects).
 *
 * TODO(Mohd): replace these placeholders with your real projects.
 * Leave `repo` / `live` empty until they actually exist - the UI hides absent links.
 */
export const projects: Project[] = [
  {
    id: 'mission-01',
    title: 'Your First Mission',
    description:
      'Replace this with a real project: what it does, who it is for, and the one problem it solves.',
    details:
      'Add the story behind it - the stack you chose, the hardest bug, and what you would do differently.',
    tech: ['React', 'TypeScript'],
    status: 'placeholder',
  },
  {
    id: 'mission-02',
    title: 'Your Second Mission',
    description:
      'A second project card. Delete this entry or fill it with your own work in src/data/projects.ts.',
    details: 'Screenshots go in public/assets/projects/ - see ASSET-MANIFEST.md.',
    tech: ['Node.js', 'SQL'],
    status: 'placeholder',
  },
  {
    id: 'mission-03',
    title: 'Your Third Mission',
    description:
      'Use this slot for an experiment, a case study or a client build that you are proud of.',
    tech: ['Three.js', 'GSAP'],
    status: 'placeholder',
  },
]
