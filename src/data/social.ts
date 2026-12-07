import type { SocialLink } from '@/types'

/**
 * Social links.
 *
 * TODO(Mohd): add your real URLs. Empty links are hidden in the UI - never fake links.
 */
export const socialLinks: SocialLink[] = [
  { label: 'GitHub', url: '', icon: 'github' },
  { label: 'LinkedIn', url: '', icon: 'linkedin' },
  { label: 'X / Twitter', url: '', icon: 'twitter' },
]

export const navSections = [
  { id: 'home', label: 'Home', jp: '家' },
  { id: 'about', label: 'About', jp: '忍' },
  { id: 'skills', label: 'Skills', jp: '術' },
  { id: 'projects', label: 'Projects', jp: '任' },
  { id: 'journey', label: 'Journey', jp: '道' },
  { id: 'contact', label: 'Contact', jp: '縁' },
] as const
