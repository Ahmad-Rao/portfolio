export type SkillCategory = 'Frontend' | 'Backend' | 'Design' | 'Tools' | 'Languages'

export interface Skill {
  name: string
  category: SkillCategory
  description: string
}

export type ProjectStatus = 'placeholder' | 'in-progress' | 'shipped'

export interface Project {
  id: string
  title: string
  description: string
  details?: string
  image?: string
  tech: string[]
  repo?: string
  live?: string
  status: ProjectStatus
}

export type TimelineType = 'education' | 'work' | 'milestone' | 'certification' | 'goal'

export interface TimelineEntry {
  id: string
  year: string
  title: string
  org?: string
  description: string
  type: TimelineType
}

export interface SocialLink {
  label: string
  url: string
  icon: 'github' | 'linkedin' | 'mail' | 'twitter'
}
