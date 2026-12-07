import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'
import { socialLinks } from '@/data/social'
import Seal from '@/components/common/Seal'

export default function Footer() {
  const year = new Date().getFullYear()
  const configuredSocials = socialLinks.filter((link) => link.url)

  return (
    <footer className="relative border-t border-ivory/10 bg-obsidian">
      <div className="section-shell flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Seal />
          <div>
            <p className="font-display text-lg text-ivory">{profile.name}</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-ivory/40">
              The Sand &amp; Sage Experience
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {configuredSocials.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[10px] uppercase tracking-[0.22em] text-ivory/50 transition-colors hover:text-sage-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ivory/50 transition-colors hover:text-sage-gold"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="section-shell flex flex-col gap-2 border-t border-ivory/5 py-6 text-[10px] uppercase tracking-[0.2em] text-ivory/30 md:flex-row md:items-center md:justify-between">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Built with React · Three.js · GSAP</p>
      </div>
    </footer>
  )
}
