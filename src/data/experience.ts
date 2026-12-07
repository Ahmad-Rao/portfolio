import type { TimelineEntry } from '@/types'

/**
 * Journey timeline.
 *
 * TODO(Mohd): replace with your real education, work and milestones.
 */
export const timeline: TimelineEntry[] = [
  {
    id: 'education',
    year: '20XX',
    title: 'Your Degree or Learning Path',
    org: 'Institution name',
    description:
      'What you studied, what you built and what shifted in how you think. [Edit this entry.]',
    type: 'education',
  },
  {
    id: 'milestone',
    year: '20XX',
    title: 'A Milestone You Are Proud Of',
    org: 'Project or organisation',
    description:
      'A first launch, an award, a hard problem solved. [Edit this entry with a real milestone.]',
    type: 'milestone',
  },
  {
    id: 'work',
    year: '20XX - now',
    title: 'Your Role',
    org: 'Company name',
    description:
      'What you own, what you shipped and how you grew. [Edit this entry.]',
    type: 'work',
  },
  {
    id: 'certification',
    year: '20XX',
    title: 'A Certification',
    org: 'Issuer',
    description: 'Only list certifications you have actually earned. [Edit or remove.]',
    type: 'certification',
  },
  {
    id: 'goal',
    year: 'Next',
    title: 'Where This Desert Leads',
    description:
      'A goal you are working toward - a product, a craft level, a team you want to build. [Edit this entry.]',
    type: 'goal',
  },
]
