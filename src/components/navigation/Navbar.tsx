import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navSections } from '@/data/social'
import { profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/utils'
import Seal from '@/components/common/Seal'

const SECTION_IDS = navSections.map((section) => section.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-ivory/10 bg-obsidian/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Primary" className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" aria-label="Mohd Ahmad - home">
          <Seal className="transition-transform duration-500 group-hover:rotate-12" />
          <span className="font-display text-lg tracking-wide text-ivory">Mohd Ahmad</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? 'true' : undefined}
                className={cn(
                  'relative text-[10px] uppercase tracking-[0.28em] transition-colors',
                  active === section.id ? 'text-sage-gold' : 'text-ivory/50 hover:text-ivory',
                )}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-2 left-0 h-px bg-sage-gold transition-all duration-300',
                    active === section.id ? 'w-full' : 'w-0',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-sage-gold/30 px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] text-sage-gold transition-colors hover:bg-sage-gold hover:text-obsidian md:inline-flex"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-sage-gold/50 hover:text-sage-gold md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-obsidian md:hidden"
          >
            <div className="section-shell flex h-20 items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/40">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-sage-gold/50 hover:text-sage-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="flex flex-1 flex-col justify-center gap-6 px-8">
              {navSections.map((section, index) => (
                <motion.li
                  key={section.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.05 }}
                >
                  <a
                    href={`#${section.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4"
                  >
                    <span className="text-[10px] tracking-[0.3em] text-sage-gold/50">
                      0{index + 1}
                    </span>
                    <span className="font-display text-4xl text-ivory transition-colors group-hover:text-sage-gold">
                      {section.label}
                    </span>
                    <span className="font-display text-sm text-ivory/25" aria-hidden="true">
                      {section.jp}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="section-shell border-t border-ivory/10 py-6 text-[10px] uppercase tracking-[0.25em] text-ivory/35">
              {profile.tagline}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
